import React from 'react';
import { DashboardStats } from '../types';
import { Workflow, Activity, PowerOff, AlertOctagon } from 'lucide-react';

interface StatsCardsProps {
  stats: DashboardStats;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const cards = [
    {
      label: 'סך הכל אוטומציות',
      value: stats.total,
      icon: Workflow,
      color: 'text-slate-100',
      bg: 'bg-slate-800',
      border: 'border-slate-700'
    },
    {
      label: 'פעילים כעת',
      value: stats.active,
      icon: Activity,
      color: 'text-emerald-400',
      bg: 'bg-emerald-900/20',
      border: 'border-emerald-500/20'
    },
    {
      label: 'מושבתים',
      value: stats.inactive,
      icon: PowerOff,
      color: 'text-slate-400',
      bg: 'bg-slate-800/50',
      border: 'border-slate-700'
    },
    {
      label: 'שגיאות (24 שעות)',
      value: stats.errors,
      icon: AlertOctagon,
      color: 'text-rose-400',
      bg: 'bg-rose-900/20',
      border: 'border-rose-500/20'
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div 
            key={idx} 
            className={`p-4 rounded-xl border ${card.border} ${card.bg} backdrop-blur-sm transition-all hover:scale-[1.02]`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400 text-sm font-medium">{card.label}</span>
              <Icon size={18} className={`${card.color} opacity-80`} />
            </div>
            <div className={`text-2xl font-bold ${card.color}`}>
              {card.value}
            </div>
          </div>
        );
      })}
    </div>
  );
};