import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface ScoreBadgeProps {
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ScoreBadge({ score, showLabel = false, size = 'md' }: ScoreBadgeProps) {
  const getScoreInfo = (score: number) => {
    if (score >= 80) {
      return {
        label: 'Hot',
        className: 'bg-red-500/10 text-red-600 border-red-500/30 hover:bg-red-500/20',
        description: 'High conversion likelihood - prioritize outreach',
      };
    }
    if (score >= 40) {
      return {
        label: 'Warm',
        className: 'bg-orange-500/10 text-orange-600 border-orange-500/30 hover:bg-orange-500/20',
        description: 'Moderate interest - nurturing recommended',
      };
    }
    return {
      label: 'Cold',
      className: 'bg-blue-500/10 text-blue-600 border-blue-500/30 hover:bg-blue-500/20',
      description: 'Low engagement - needs qualification',
    };
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  const info = getScoreInfo(score);

  const badge = (
    <Badge
      variant="outline"
      className={cn(
        'font-semibold tabular-nums transition-colors',
        info.className,
        sizeClasses[size]
      )}
    >
      {score}
      {showLabel && <span className="ml-1.5">{info.label}</span>}
    </Badge>
  );

  return (
    <Tooltip delayDuration={300}>
      <TooltipTrigger asChild>{badge}</TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <div className="space-y-1">
          <p className="font-medium">{info.label} Lead</p>
          <p className="text-xs text-muted-foreground">{info.description}</p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
