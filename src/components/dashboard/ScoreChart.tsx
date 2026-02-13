import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScoreDistribution } from '@/types/lead';
import { cn } from '@/lib/utils';

interface ScoreChartProps {
  data: ScoreDistribution[];
  className?: string;
}

export function ScoreChart({ data, className }: ScoreChartProps) {
  return (
    <Card className={cn("col-span-2 glass border-none shadow-none card-hover", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-bold tracking-widest uppercase text-muted-foreground/80">Lead Score Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                {data.map((entry, index) => (
                  <linearGradient key={`grad-${index}`} id={`colorBars-${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={entry.color} stopOpacity={0.8} />
                    <stop offset="95%" stopColor={entry.color} stopOpacity={0.2} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.3)" />
              <XAxis
                dataKey="range"
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'hsl(var(--muted) / 0.2)' }}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                  padding: '12px',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 800, marginBottom: '4px', fontSize: '12px' }}
                itemStyle={{ color: 'hsl(var(--primary))', fontWeight: 600, fontSize: '12px' }}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={40}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#colorBars-${index})`} className="transition-all duration-500" stroke={entry.color} strokeWidth={1} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

