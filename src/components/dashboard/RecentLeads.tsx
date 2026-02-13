import { Lead } from '@/types/lead';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface RecentLeadsProps {
  leads: Lead[];
}

function getScoreStyle(score: number) {
  if (score >= 80) return 'score-high';
  if (score >= 40) return 'score-medium';
  return 'score-low';
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function RecentLeads({ leads }: RecentLeadsProps) {
  const recentLeads = [...leads]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  return (
    <Card className="glass border-none shadow-none card-hover overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-sm font-bold tracking-widest uppercase text-muted-foreground/80">Recent Activity</CardTitle>
        <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest border-primary/20 bg-primary/5 text-primary">
          Live Feed
        </Badge>
      </CardHeader>
      <CardContent className="space-y-3 p-4">
        {recentLeads.map((lead) => (
          <div
            key={lead.id}
            className="group flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all duration-300 cursor-pointer"
          >
            <div className="relative">
              <Avatar className="h-10 w-10 border border-white/10 shadow-lg">
                <AvatarFallback className="bg-gradient-to-br from-primary/20 to-accent/20 text-primary text-xs font-black">
                  {getInitials(lead.name)}
                </AvatarFallback>
              </Avatar>
              <div className={cn(
                "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-slate-900",
                lead.status === 'converted' ? 'bg-emerald-500' : 'bg-amber-500'
              )} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate tracking-tight group-hover:text-primary transition-colors">{lead.name}</p>
              <p className="text-[10px] font-medium text-muted-foreground/60 truncate uppercase tracking-wider">
                {lead.company}
              </p>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <div className={cn(
                'px-2 py-0.5 rounded-full text-[10px] font-black tracking-tighter border',
                getScoreStyle(lead.score)
              )}>
                {lead.score} PTS
              </div>
              <span className="text-[9px] font-bold text-muted-foreground/40 uppercase">
                {formatDistanceToNow(new Date(lead.createdAt), { addSuffix: true })}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

