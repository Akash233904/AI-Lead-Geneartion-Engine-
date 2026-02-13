import { Lead } from '@/types/lead';

export const mockLeads: Lead[] = [];

export const generateTrendData = () => {
  return Array.from({ length: 7 }, (_, i) => ({
    date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
    value: 0
  }));
};
