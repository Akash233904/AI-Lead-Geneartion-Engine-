import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  Upload,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Zap,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/', badge: null },
  { icon: Users, label: 'Leads', path: '/leads', badge: null },
  { icon: Upload, label: 'Import', path: '/import', badge: null },
  { icon: TrendingUp, label: 'Analytics', path: '/analytics', badge: null },
  { icon: Settings, label: 'Settings', path: '/settings', badge: null },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-gradient-to-b from-sidebar via-sidebar to-sidebar/95 text-sidebar-foreground transition-all duration-300 flex flex-col shadow-xl',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border/50">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent via-primary to-secondary flex items-center justify-center shadow-lg shadow-accent/20 animate-pulse">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight">LeadAI</span>
              <span className="text-xs text-sidebar-foreground/50 block -mt-0.5">Pro</span>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent via-primary to-secondary flex items-center justify-center mx-auto shadow-lg shadow-accent/20">
            <Zap className="h-5 w-5 text-white" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          const linkContent = (
            <NavLink
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden',
                isActive
                  ? 'bg-gradient-to-r from-sidebar-primary to-sidebar-primary/80 text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/20'
                  : 'hover:bg-sidebar-accent/80 text-sidebar-foreground hover:translate-x-0.5'
              )}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent shimmer" />
              )}
              <Icon className={cn(
                'h-5 w-5 shrink-0 transition-transform duration-200',
                isActive && 'scale-110',
                !isActive && 'group-hover:scale-110'
              )} />
              {!collapsed && (
                <>
                  <span className="font-medium flex-1">{item.label}</span>
                  {item.badge && (
                    <span className={cn(
                      'text-xs px-2 py-0.5 rounded-full font-semibold',
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-sidebar-accent text-sidebar-foreground'
                    )}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );

          if (collapsed) {
            return (
              <Tooltip key={item.path} delayDuration={0}>
                <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                <TooltipContent side="right" className="font-medium flex items-center gap-2">
                  {item.label}
                  {item.badge && (
                    <span className="text-xs bg-primary/20 px-1.5 py-0.5 rounded-full">{item.badge}</span>
                  )}
                </TooltipContent>
              </Tooltip>
            );
          }

          return <div key={item.path}>{linkContent}</div>;
        })}
      </nav>

      {/* AI Scoring CTA — navigates to Leads page where scoring is handled */}
      {!collapsed && (
        <div className="p-3 mx-2 mb-4 rounded-2xl bg-gradient-to-br from-accent/20 via-secondary/10 to-primary/10 border border-sidebar-border/50 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-2 mb-2 relative">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-md">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-sm">AI Scoring</span>
          </div>
          <p className="text-xs text-sidebar-foreground/70 mb-3 leading-relaxed relative">
            Analyze leads with AI to predict conversion likelihood
          </p>
          <Button
            size="sm"
            className="w-full bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90 shadow-md group/btn"
            onClick={() => navigate('/leads')}
          >
            <span>Score All Leads</span>
            <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </div>
      )}

      {/* Collapse Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-3 top-20 h-6 w-6 rounded-full bg-sidebar border border-sidebar-border shadow-md hover:bg-sidebar-accent hover:scale-110 transition-all"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </Button>
    </aside>
  );
}
