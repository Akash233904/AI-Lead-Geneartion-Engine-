import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lead } from '@/types/lead';
import { cn } from '@/lib/utils';

interface TopSourcesProps {
  leads: Lead[];
}

const COLORS = [
  '#4F46E5', // Indigo
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#7C3AED', // Violet
  '#EC4899', // Pink
  '#06B6D4', // Cyan
];

export function TopSources({ leads }: TopSourcesProps) {
  const sourceData = useMemo(() => {
    const counts: Record<string, number> = {};
    leads.forEach((lead) => {
      counts[lead.source] = (counts[lead.source] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [leads]);

  return (
    <Card className="glass border-none shadow-none card-hover h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-bold tracking-widest uppercase text-muted-foreground/80">Lead Channels</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full mt-4 transform hover:scale-105 transition-transform duration-700">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                {COLORS.map((color, index) => (
                  <linearGradient key={`grad-${index}`} id={`pieGrad-${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.4} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={sourceData}
                cx="50%"
                cy="45%"
                innerRadius={65}
                outerRadius={90}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {sourceData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#pieGrad-${index})`} style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                  padding: '12px',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 800, marginBottom: '4px', fontSize: '12px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 600 }}
              />
              <Legend
                layout="horizontal"
                align="center"
                verticalAlign="bottom"
                iconType="circle"
                iconSize={10}
                wrapperStyle={{ paddingBottom: '10px' }}
                formatter={(value) => (
                  <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground/60">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

