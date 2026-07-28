import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { AlertTriangle, GitBranch, Users, Wallet } from 'lucide-react';

const statCards = [
  {
    id: 'issues',
    icon: AlertTriangle,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-600',
    value: '12',
    label: 'Open Issues',
    subLabel: '4 Overdue',
    subColor: 'text-red-600',
  },
  {
    id: 'changes',
    icon: GitBranch,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    value: '128',
    label: 'Total Changes',
    subLabel: '+18 This Week',
    subColor: 'text-green-600',
  },
  {
    id: 'team',
    icon: Users,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    value: '24',
    label: 'Members',
    subLabel: '4 Online',
    subColor: 'text-green-600',
    showOnline: true,
  },
  {
    id: 'budget',
    icon: Wallet,
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600',
    value: '₹2.45Cr',
    label: 'Total Budget',
    subLabel: '₹1.32Cr Spent',
    subColor: 'text-[var(--text-muted)]',
  },
];

export const StatCards = ({ className = '' }) => {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {statCards.map((stat) => (
        <Card key={stat.id} className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.iconBg}`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <div className="mt-4">
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            </div>
            <div className="text-right">
              {stat.showOnline && (
                <div className="flex items-center justify-end gap-1 mb-1">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-xs text-green-600 font-medium">{stat.subLabel}</span>
                </div>
              )}
              {!stat.showOnline && (
                <Badge variant="default" size="sm" className={stat.subColor}>
                  {stat.subLabel}
                </Badge>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};