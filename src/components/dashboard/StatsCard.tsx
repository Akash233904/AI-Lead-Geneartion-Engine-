import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'secondary' | 'accent';
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
}: StatsCardProps) {
  const variants = {
    default: 'glass hover:shadow-2xl',
    primary: 'bg-gradient-to-br from-[#4F46E5]/10 via-[#4F46E5]/5 to-transparent border-[#4F46E5]/20 hover:border-[#4F46E5]/40 glass card-hover',
    secondary: 'bg-gradient-to-br from-[#10B981]/10 via-[#10B981]/5 to-transparent border-[#10B981]/20 hover:border-[#10B981]/40 glass card-hover',
    accent: 'bg-gradient-to-br from-[#7C3AED]/10 via-[#7C3AED]/5 to-transparent border-[#7C3AED]/20 hover:border-[#7C3AED]/40 glass card-hover',
  };

  const iconVariants = {
    default: 'bg-muted/50 text-muted-foreground',
    primary: 'bg-[#4F46E5]/10 text-[#4F46E5] shadow-[0_0_20px_rgba(79,70,229,0.1)]',
    secondary: 'bg-[#10B981]/10 text-[#10B981] shadow-[0_0_20px_rgba(16,185,129,0.1)]',
    accent: 'bg-[#7C3AED]/10 text-[#7C3AED] shadow-[0_0_20px_rgba(124,58,237,0.1)]',
  };

  return (
    <Card className={cn(
      'relative overflow-hidden transition-all duration-500 group border-none shadow-none',
      variants[variant]
    )}>
      {/* Dynamic background element */}
      <div className={cn(
        'absolute -right-4 -top-4 h-32 w-32 rounded-full blur-[60px] opacity-20 transition-all duration-700 group-hover:opacity-40 group-hover:scale-125',
        variant === 'primary' && 'bg-[#4F46E5]',
        variant === 'secondary' && 'bg-[#10B981]',
        variant === 'accent' && 'bg-[#7C3AED]',
        variant === 'default' && 'bg-slate-400'
      )} />

      <CardContent className="p-6 relative z-10">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-xs font-bold text-muted-foreground/80 tracking-[0.1em] uppercase">
              {title}
            </p>
            <div className="flex items-baseline gap-1">
              <p className="text-3xl font-black text-foreground tracking-tighter leading-none">{value}</p>
            </div>
            {subtitle && (
              <p className="text-[10px] font-medium text-muted-foreground/60 tracking-wider font-mono">{subtitle}</p>
            )}
            {trend && (
              <div className="flex items-center gap-2 pt-2">
                <div className={cn(
                  'flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border',
                  trend.isPositive
                    ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-600 border-rose-500/20'
                )}>
                  {trend.isPositive ? (
                    <TrendingUp className="h-3 w-3 stroke-[3]" />
                  ) : (
                    <TrendingDown className="h-3 w-3 stroke-[3]" />
                  )}
                  {trend.isPositive ? '+' : ''}{trend.value}%
                </div>
                <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-tighter italic">vs last month</span>
              </div>
            )}
          </div>
          <div
            className={cn(
              'rounded-[1.25rem] p-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 border border-white/5 backdrop-blur-md',
              iconVariants[variant]
            )}
          >
            <Icon className="h-6 w-6 stroke-[2.5px]" />
          </div>
        </div>
      </CardContent>

      {/* Bottom accent line */}
      <div className={cn(
        'absolute bottom-0 left-0 h-1 w-0 transition-all duration-700 group-hover:w-full',
        variant === 'primary' && 'bg-[#4F46E5]',
        variant === 'secondary' && 'bg-[#10B981]',
        variant === 'accent' && 'bg-[#7C3AED]',
        variant === 'default' && 'bg-slate-400'
      )} />
    </Card>
  );
}

