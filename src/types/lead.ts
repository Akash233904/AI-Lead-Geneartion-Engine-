export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'archived';

export interface LeadDemographics {
  age?: number;
  gender?: string;
  location?: string;
  industry?: string;
  companySize?: string;
  jobTitle?: string;
}

export interface LeadInteraction {
  type: 'email_open' | 'link_click' | 'form_submit' | 'page_view' | 'download' | 'demo_request';
  timestamp: string;
  details?: string;
}

export interface LeadEngagement {
  emailOpens: number;
  linkClicks: number;
  pageViews: number;
  formSubmissions: number;
  lastActive: string;
  sessionDuration: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  website?: string;
  demographics: LeadDemographics;
  interactions: LeadInteraction[];
  engagement: LeadEngagement;
  status: LeadStatus;
  score: number;
  temperature: 'Hot' | 'Warm' | 'Cold';
  insights: string[];
  suggestions: string[];
  source: string;
  createdAt: string;
  updatedAt: string;
  scoredAt?: string;
}

export interface LeadFilters {
  search: string;
  status: LeadStatus | 'all' | 'Hot' | 'Warm' | 'Cold';
  scoreRange: [number, number];
  source: string | 'all';
}

export interface DashboardStats {
  totalLeads: number;
  highPotential: number; // Kept for backward compatibility
  hotLeads: number;
  warmLeads: number;
  coldLeads: number;
  averageScore: number;
  conversionRate: number;
  newLeadsToday: number;
  scoredLeads: number;
}

export interface ScoreDistribution {
  range: string;
  count: number;
  color: string;
}

export interface TrendData {
  date: string;
  leads: number;
  conversions: number;
  avgScore: number;
}
