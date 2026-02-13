import { useMemo } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLeads } from '@/hooks/useLeads';
import { generateTrendData } from '@/data/mockLeads';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';

export default function Analytics() {
  const { allLeads, stats, scoreDistribution } = useLeads();
  const trendData = useMemo(() => generateTrendData(), []);

  // Source performance data
  const sourcePerformance = useMemo(() => {
    const sourceData: Record<string, { leads: number; avgScore: number; conversions: number }> = {};
    
    allLeads.forEach((lead) => {
      if (!sourceData[lead.source]) {
        sourceData[lead.source] = { leads: 0, avgScore: 0, conversions: 0 };
      }
      sourceData[lead.source].leads++;
      sourceData[lead.source].avgScore += lead.score;
      if (lead.status === 'converted') {
        sourceData[lead.source].conversions++;
      }
    });

    return Object.entries(sourceData).map(([source, data]) => ({
      source,
      leads: data.leads,
      avgScore: Math.round(data.avgScore / data.leads),
      conversionRate: Math.round((data.conversions / data.leads) * 100),
    }));
  }, [allLeads]);

  // Industry breakdown
  const industryBreakdown = useMemo(() => {
    const industryData: Record<string, number> = {};
    
    allLeads.forEach((lead) => {
      const industry = lead.demographics.industry || 'Unknown';
      industryData[industry] = (industryData[industry] || 0) + 1;
    });

    return Object.entries(industryData)
      .map(([industry, count]) => ({ industry, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [allLeads]);

  // Engagement metrics radar
  const engagementRadar = useMemo(() => {
    const avgMetrics = {
      emailOpens: 0,
      linkClicks: 0,
      pageViews: 0,
      formSubmissions: 0,
      sessionDuration: 0,
    };

    allLeads.forEach((lead) => {
      avgMetrics.emailOpens += lead.engagement.emailOpens;
      avgMetrics.linkClicks += lead.engagement.linkClicks;
      avgMetrics.pageViews += lead.engagement.pageViews;
      avgMetrics.formSubmissions += lead.engagement.formSubmissions;
      avgMetrics.sessionDuration += lead.engagement.sessionDuration;
    });

    const count = allLeads.length || 1;

    return [
      { metric: 'Email Opens', value: Math.round(avgMetrics.emailOpens / count), fullMark: 20 },
      { metric: 'Link Clicks', value: Math.round(avgMetrics.linkClicks / count), fullMark: 15 },
      { metric: 'Page Views', value: Math.round(avgMetrics.pageViews / count), fullMark: 50 },
      { metric: 'Form Submissions', value: Math.round(avgMetrics.formSubmissions / count), fullMark: 3 },
      { metric: 'Session (min)', value: Math.round(avgMetrics.sessionDuration / count / 60), fullMark: 10 },
    ];
  }, [allLeads]);

  return (
    <MainLayout>
      <Header
        title="Analytics"
        subtitle="Deep insights into your lead generation performance"
      />
      <div className="p-6 space-y-6">
        {/* Conversion Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Lead Acquisition Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorConversions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="date"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                      axisLine={{ stroke: 'hsl(var(--border))' }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      axisLine={{ stroke: 'hsl(var(--border))' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="leads"
                      name="New Leads"
                      stroke="hsl(var(--primary))"
                      fill="url(#colorLeads)"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="conversions"
                      name="Conversions"
                      stroke="hsl(var(--secondary))"
                      fill="url(#colorConversions)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Source Performance & Industry */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Source Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sourcePerformance} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <YAxis
                      type="category"
                      dataKey="source"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                      width={100}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="leads" name="Leads" fill="hsl(var(--primary))" radius={4} />
                    <Bar dataKey="avgScore" name="Avg Score" fill="hsl(var(--accent))" radius={4} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Industry Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={industryBreakdown}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="industry"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="count" name="Leads" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Engagement Radar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Average Engagement Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={engagementRadar}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis
                      dataKey="metric"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 'auto']}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                    />
                    <Radar
                      name="Engagement"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Score Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={scoreDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="range"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="count" name="Leads" radius={[6, 6, 0, 0]}>
                      {scoreDistribution.map((entry, index) => (
                        <Bar key={`cell-${index}`} fill={entry.color} dataKey="count" />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
