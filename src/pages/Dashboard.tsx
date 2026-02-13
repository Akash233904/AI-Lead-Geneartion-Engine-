import { useMemo } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Header } from '@/components/layout/Header';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { ScoreChart } from '@/components/dashboard/ScoreChart';
import { TrendChart } from '@/components/dashboard/TrendChart';
import { RecentLeads } from '@/components/dashboard/RecentLeads';
import { TopSources } from '@/components/dashboard/TopSources';
import { useLeads } from '@/hooks/useLeads';
import { motion } from 'framer-motion';
import {
  Users,
  TrendingUp,
  Target,
  Zap,
  Calendar,
  Sparkles,
} from 'lucide-react';

import { Variants } from 'framer-motion';

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export default function Dashboard() {
  const { allLeads, stats, scoreDistribution, trendData, isLoading } = useLeads();

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Header
        title="Dashboard"
        subtitle="Overview of your lead generation performance"
      />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="p-6 space-y-8"
      >
        {/* Stats Grid */}
        <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          <StatsCard
            title="Total Leads"
            value={stats.totalLeads.toLocaleString()}
            subtitle="All time"
            icon={Users}
            variant="primary"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Hot Leads"
            value={stats.hotLeads}
            subtitle="Score ≥ 80"
            icon={TrendingUp}
            variant="secondary"
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Avg Score"
            value={stats.averageScore}
            subtitle="Across all leads"
            icon={Target}
            variant="accent"
          />
          <StatsCard
            title="Conversion Rate"
            value={`${stats.conversionRate}%`}
            subtitle="This month"
            icon={Zap}
            trend={{ value: 3, isPositive: true }}
          />
          <StatsCard
            title="New Today"
            value={stats.newLeadsToday}
            subtitle="Last 24 hours"
            icon={Calendar}
          />
          <StatsCard
            title="AI Scored"
            value={stats.scoredLeads}
            subtitle="Analyzed by AI"
            icon={Sparkles}
            variant="accent"
          />
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <motion.div variants={item} className="lg:col-span-2">
            <ScoreChart data={scoreDistribution} />
          </motion.div>
          <motion.div variants={item} className="lg:col-span-2">
            <TrendChart data={trendData} />
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={item} className="lg:col-span-2">
            <RecentLeads leads={allLeads} />
          </motion.div>
          <motion.div variants={item}>
            <TopSources leads={allLeads} />
          </motion.div>
        </div>
      </motion.div>
    </MainLayout>
  );
}


