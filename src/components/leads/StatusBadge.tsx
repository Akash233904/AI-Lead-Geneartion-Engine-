import { LeadStatus } from '@/types/lead';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: LeadStatus;
}

const statusConfig: Record<LeadStatus, { label: string; className: string }> = {
  new: {
    label: 'New',
    className: 'bg-accent/10 text-accent border-accent/30',
  },
  contacted: {
    label: 'Contacted',
    className: 'bg-primary/10 text-primary border-primary/30',
  },
  qualified: {
    label: 'Qualified',
    className: 'bg-warning/10 text-warning border-warning/30',
  },
  converted: {
    label: 'Converted',
    className: 'bg-success/10 text-success border-success/30',
  },
  archived: {
    label: 'Archived',
    className: 'bg-muted text-muted-foreground border-border',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={cn('text-xs font-medium', config.className)}>
      {config.label}
    </Badge>
  );
}
