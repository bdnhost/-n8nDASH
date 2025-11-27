import React from 'react';
import { ExecutionStatus } from '../../types';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: ExecutionStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = {
    success: {
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10',
      border: 'border-emerald-400/20',
      icon: CheckCircle2,
      label: 'תקין'
    },
    warning: {
      color: 'text-amber-400',
      bg: 'bg-amber-400/10',
      border: 'border-amber-400/20',
      icon: AlertTriangle,
      label: 'אזהרה'
    },
    error: {
      color: 'text-rose-400',
      bg: 'bg-rose-400/10',
      border: 'border-rose-400/20',
      icon: XCircle,
      label: 'שגיאה'
    }
  };

  const current = config[status];
  const Icon = current.icon;

  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border ${current.bg} ${current.border} ${current.color} text-xs font-medium`}>
      <Icon size={12} />
      <span>{current.label}</span>
    </div>
  );
};