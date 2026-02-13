import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Header } from '@/components/layout/Header';
import { LeadsTable } from '@/components/leads/LeadsTable';
import { LeadFilters } from '@/components/leads/LeadFilters';
import { LeadDetailSheet } from '@/components/leads/LeadDetailSheet';
import { useLeads } from '@/hooks/useLeads';
import { Lead } from '@/types/lead';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Download, Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Leads() {
  const {
    leads,
    allLeads,
    isLoading,
    isScoring,
    filters,
    setFilters,
    sources,
    scoreLead,
    scoreAllLeads,
    deleteLead,
    updateStatus,
  } = useLeads();
  const { toast } = useToast();

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isScoringAll, setIsScoringAll] = useState(false);

  // Keep selectedLead in sync with the latest lead data after scoring
  useEffect(() => {
    if (selectedLead) {
      const updated = allLeads.find(l => l.id === selectedLead.id);
      if (updated && (updated.score !== selectedLead.score || updated.temperature !== selectedLead.temperature)) {
        setSelectedLead(updated);
      }
    }
  }, [allLeads, selectedLead]);

  const handleScoreAll = async () => {
    console.log("Score All button clicked!");
    setIsScoringAll(true);
    try {
      await scoreAllLeads();
      toast({
        title: 'Scoring Complete',
        description: 'All leads have been analyzed by AI',
      });
    } catch (error) {
      console.error("Score All failed:", error);
      toast({
        title: 'Error',
        description: 'Failed to score leads',
        variant: 'destructive',
      });
    } finally {
      setIsScoringAll(false);
    }
  };

  const handleScoreLead = async (id: string) => {
    console.log("Score button clicked for lead:", id);
    try {
      await scoreLead(id);
      toast({
        title: 'Lead Scored',
        description: 'AI analysis complete',
      });
    } catch (error) {
      console.error("Score lead failed:", error);
      toast({
        title: 'Error',
        description: 'Failed to score lead',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteLead = (id: string) => {
    deleteLead(id);
    if (selectedLead?.id === id) {
      setSelectedLead(null);
    }
    toast({
      title: 'Lead Deleted',
      description: 'The lead has been removed',
    });
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Header
        title="Lead Management"
        subtitle={`${allLeads.length} total leads • ${leads.length} matching filters`}
      />
      <div className="p-6 space-y-6">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-sm">
              {leads.length} leads
            </Badge>
            {filters.status !== 'all' && (
              <Badge variant="secondary" className="text-sm capitalize">
                {filters.status}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleScoreAll}
              disabled={isScoringAll || isScoring || allLeads.length === 0}
            >
              {isScoringAll || isScoring ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {isScoringAll || isScoring ? 'Scoring...' : 'Score All'}
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Lead
            </Button>
          </div>
        </div>

        {/* Filters */}
        <LeadFilters
          filters={filters}
          onFiltersChange={setFilters}
          sources={sources}
        />

        {/* Table */}
        <LeadsTable
          leads={leads}
          onViewLead={setSelectedLead}
          onScoreLead={handleScoreLead}
          onDeleteLead={handleDeleteLead}
          onUpdateStatus={updateStatus}
        />

        {/* Lead Detail Sheet */}
        <LeadDetailSheet
          lead={selectedLead}
          open={!!selectedLead}
          onClose={() => setSelectedLead(null)}
          onScore={handleScoreLead}
          onUpdateStatus={updateStatus}
        />
      </div>
    </MainLayout>
  );
}
