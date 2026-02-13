import { useState, useEffect, useMemo, useCallback } from "react";
import { Lead, LeadFilters, DashboardStats, LeadStatus } from "@/types/lead";
import { mockLeads } from "@/data/mockLeads";
import {
  subscribeToLeads,
  createLead,
  updateLead as updateLeadInFirestore,
  deleteLead as deleteLeadFromFirestore,
} from "@/services/firestoreService";
import { analyzeLeadWithAI } from "@/services/aiService";

const STORAGE_KEY = "ai-lead-gen-leads";
const USE_FIREBASE = import.meta.env.VITE_USE_FIREBASE === "true";

// Helper to determine temperature from score
const getTemperature = (score: number): 'Hot' | 'Warm' | 'Cold' => {
  if (score >= 80) return 'Hot';
  if (score >= 40) return 'Warm';
  return 'Cold';
};

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isScoring, setIsScoring] = useState(false);

  const [filters, setFilters] = useState<LeadFilters>({
    search: "",
    status: "all",
    scoreRange: [0, 100],
    source: "all",
  });

  // Load leads
  useEffect(() => {
    if (USE_FIREBASE) {
      const unsubscribe = subscribeToLeads(
        (firebaseLeads) => {
          setLeads(firebaseLeads);
          setIsLoading(false);
          setError(null);
        },
        (err) => {
          console.error("Firebase error, falling back to localStorage:", err);
          setError("Could not connect to Firebase. Using local data.");
          loadFromLocalStorage();
        },
      );
      return () => unsubscribe();
    } else {
      loadFromLocalStorage();
    }
  }, []);

  const loadFromLocalStorage = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setLeads(JSON.parse(stored));
      } catch {
        setLeads([]);
      }
    } else {
      // First time: start with mock data (if any) for demo, or empty
      setLeads(mockLeads.map(l => ({ ...l, temperature: getTemperature(l.score) })));
    }
    setIsLoading(false);
  };

  // Save changes to localStorage
  useEffect(() => {
    if (!USE_FIREBASE && !isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    }
  }, [leads, isLoading]);

  // Filtered leads
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        filters.search === "" ||
        lead.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        lead.email.toLowerCase().includes(filters.search.toLowerCase()) ||
        lead.company?.toLowerCase().includes(filters.search.toLowerCase());

      const matchesStatus =
        filters.status === "all" || lead.status === filters.status;

      const isTemperatureFilter = ['Hot', 'Warm', 'Cold'].includes(filters.status);
      const matchesTemperature = isTemperatureFilter
        ? lead.temperature === filters.status
        : true;

      const realStatusMatch = isTemperatureFilter ? true : matchesStatus;

      const matchesScore =
        lead.score >= filters.scoreRange[0] &&
        lead.score <= filters.scoreRange[1];

      const matchesSource =
        filters.source === "all" || lead.source === filters.source;

      return matchesSearch && realStatusMatch && matchesTemperature && matchesScore && matchesSource;
    });
  }, [leads, filters]);

  // Dashboard stats
  const stats: DashboardStats = useMemo(() => {
    const total = leads.length;
    const hotLeads = leads.filter((l) => l.temperature === 'Hot').length;
    const warmLeads = leads.filter((l) => l.temperature === 'Warm').length;
    const coldLeads = leads.filter((l) => l.temperature === 'Cold').length;
    const highPotential = hotLeads;
    const converted = leads.filter((l) => l.status === "converted").length;
    const scored = leads.filter((l) => l.scoredAt).length;
    const today = new Date().toDateString();
    const newToday = leads.filter(
      (l) => new Date(l.createdAt).toDateString() === today,
    ).length;
    const avgScore =
      total > 0
        ? Math.round(leads.reduce((acc, l) => acc + l.score, 0) / total)
        : 0;

    return {
      totalLeads: total,
      highPotential,
      hotLeads,
      warmLeads,
      coldLeads,
      averageScore: avgScore,
      conversionRate: total > 0 ? Math.round((converted / total) * 100) : 0,
      newLeadsToday: newToday,
      scoredLeads: scored,
    } as any;
  }, [leads]);

  // ────────── CRUD Operations ──────────

  const addLead = useCallback(
    async (lead: Omit<Lead, "id" | "createdAt" | "updatedAt" | "temperature" | "score"> & { score?: number }) => {
      const score = lead.score || 0;
      const newLead: Lead = {
        ...lead,
        score,
        temperature: getTemperature(score),
        id: `lead-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      if (USE_FIREBASE) {
        try {
          const id = await createLead(newLead);
          return { ...newLead, id };
        } catch (err) {
          throw err;
        }
      } else {
        setLeads((prev) => [newLead, ...prev]);
        return newLead;
      }
    },
    [],
  );

  const updateLead = useCallback(async (id: string, updates: Partial<Lead>) => {
    let finalUpdates = { ...updates };
    if (updates.score !== undefined) {
      finalUpdates.temperature = getTemperature(updates.score);
    }

    if (USE_FIREBASE) {
      await updateLeadInFirestore(id, finalUpdates);
    } else {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === id
            ? { ...lead, ...finalUpdates, updatedAt: new Date().toISOString() }
            : lead,
        ),
      );
    }
  }, []);

  const deleteLead = useCallback(async (id: string) => {
    if (USE_FIREBASE) {
      await deleteLeadFromFirestore(id);
    } else {
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
    }
  }, []);

  const updateStatus = useCallback(
    async (id: string, status: LeadStatus) => {
      await updateLead(id, { status });
    },
    [updateLead],
  );

  // ────────── AI SCORING ──────────

  const scoreLead = useCallback(
    async (id: string): Promise<void> => {
      console.log("scoreLead called for id:", id);

      // Use functional state access to avoid stale closure
      let targetLead: Lead | undefined;
      setLeads((currentLeads) => {
        targetLead = currentLeads.find((l) => l.id === id);
        return currentLeads; // no mutation, just reading
      });

      // Wait a tick for the setState to flush
      await new Promise(r => setTimeout(r, 0));

      if (!targetLead) {
        console.error("scoreLead: Lead not found with id:", id);
        return;
      }

      console.log("scoreLead: Found lead:", targetLead.name);
      setIsScoring(true);

      try {
        console.log("scoreLead: Calling AI service...");
        const aiResult = await analyzeLeadWithAI(targetLead);
        console.log("scoreLead: AI result:", aiResult);

        const temperature = getTemperature(aiResult.score);
        const newInsights = [
          `AI Persona: ${aiResult.persona}`,
          ...aiResult.reasoning
        ];

        // Use setLeads directly to guarantee update
        setLeads((prev) =>
          prev.map((lead) =>
            lead.id === id
              ? {
                ...lead,
                score: aiResult.score,
                temperature,
                insights: newInsights,
                scoredAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              }
              : lead,
          ),
        );

        console.log("scoreLead: Lead updated with score:", aiResult.score, "temperature:", temperature);
      } catch (error) {
        console.error("AI Scoring Failed:", error);
        throw error; // Re-throw so callers can catch
      } finally {
        setIsScoring(false);
      }
    },
    [], // No dependencies needed — we read leads via setLeads functional form
  );

  const scoreAllLeads = useCallback(async () => {
    console.log("scoreAllLeads called");
    // Get current leads via functional access
    let currentLeads: Lead[] = [];
    setLeads((prev) => {
      currentLeads = [...prev];
      return prev;
    });
    await new Promise(r => setTimeout(r, 0));

    console.log("scoreAllLeads: scoring", currentLeads.length, "leads");
    for (const lead of currentLeads) {
      await scoreLead(lead.id);
    }
    console.log("scoreAllLeads: complete");
  }, [scoreLead]);

  const importLeads = useCallback(
    (newLeads: Omit<Lead, "id" | "createdAt" | "updatedAt" | "temperature" | "score">[]) => {
      const leadsWithIds = newLeads.map((lead, index) => {
        const initialScore = Math.floor(Math.random() * 60) + 10;
        const temperature = getTemperature(initialScore);

        return {
          ...lead,
          score: initialScore,
          temperature,
          id: `lead-${Date.now()}-${index}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          scoredAt: new Date().toISOString(),
        } as Lead;
      });

      setLeads((prev) => {
        const updatedLeads = [...leadsWithIds, ...prev];
        if (!USE_FIREBASE) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLeads));
        }
        return updatedLeads;
      });

      return leadsWithIds.length;
    },
    [],
  );

  // Calculate trend data based on real leads
  const trendData = useMemo(() => {
    const data = [];
    const today = new Date();

    for (let i = 30; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toDateString();

      const leadsOnDay = leads.filter(l => new Date(l.createdAt).toDateString() === dateString);
      const conversionsOnDay = leadsOnDay.filter(l => l.status === 'converted').length;
      const avgScoreOnDay = leadsOnDay.length > 0
        ? Math.floor(leadsOnDay.reduce((acc, l) => acc + l.score, 0) / leadsOnDay.length)
        : 0;

      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        leads: leadsOnDay.length,
        conversions: conversionsOnDay,
        avgScore: avgScoreOnDay,
      });
    }
    return data;
  }, [leads]);

  // Calculate score distribution
  const scoreDistribution = useMemo(() => {
    const ranges = [
      { name: '0-20', min: 0, max: 20, color: '#3b82f6' },
      { name: '21-40', min: 21, max: 40, color: '#3b82f6' },
      { name: '41-60', min: 41, max: 60, color: '#f97316' },
      { name: '61-80', min: 61, max: 80, color: '#f97316' },
      { name: '81-100', min: 81, max: 100, color: '#ef4444' },
    ];

    return ranges.map(range => ({
      range: range.name,
      count: leads.filter(l => l.score >= range.min && l.score <= range.max).length,
      color: range.color
    }));
  }, [leads]);

  const resetAllData = useCallback(() => {
    if (confirm("Are you sure you want to DELETE ALL DATA? This cannot be undone.")) {
      setLeads([]);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      window.location.reload();
    }
  }, []);

  return {
    leads: filteredLeads,
    allLeads: leads,
    isLoading,
    isScoring,
    error,
    filters,
    setFilters,
    stats,
    scoreDistribution,
    trendData,
    sources: [...new Set(leads.map(l => l.source))],
    addLead,
    updateLead,
    deleteLead,
    updateStatus,
    scoreLead,
    scoreAllLeads,
    importLeads,
    resetAllData
  };
}
