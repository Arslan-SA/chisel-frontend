import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { DonutChartWithCenter } from '../ui/DonutChart';
import { WeatherWidget } from '../ui/WeatherWidget';
import { AlertCircle, ChevronDown, MoreVertical } from 'lucide-react';

const assignedIssues = [
  { id: '#ISS-42', title: 'Crack in column C-8', priority: 'High', due: 'Due today', dueColor: 'text-red-600' },
  { id: '#ISS-37', title: 'Beam reinforcement mismatch', priority: 'Medium', due: 'Due in 2 days', dueColor: 'text-amber-600' },
  { id: '#ISS-35', title: 'Material delay', priority: 'Low', due: 'Due in 5 days', dueColor: 'text-green-600' },
  { id: '#ISS-29', title: 'Water leakage in basement', priority: 'High', due: 'Due in 7 days', dueColor: 'text-red-600' },
];

const priorityColors = {
  High: 'bg-red-50 text-red-600',
  Medium: 'bg-amber-50 text-amber-600',
  Low: 'bg-green-50 text-green-600',
};

const issueStats = [
  { label: 'High', value: 4, color: '#EF4444' },
  { label: 'Medium', value: 4, color: '#F59E0B' },
  { label: 'Low', value: 2, color: '#10B981' },
  { label: 'Resolved', value: 2, color: '#6B7280' },
];

export const RightPanel = () => {
  return (
    <aside className="w-70 bg-white border-l border-[var(--border)] flex flex-col hidden lg:flex">
      <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">Assigned to me</h3>
        <Button variant="ghost" size="sm">View All</Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {assignedIssues.map((issue, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-[var(--bg-app)]/50 rounded-lg hover:bg-[var(--bg-app)] transition-colors">
            <Avatar name={issue.title} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="primary" size="xs">{issue.id}</Badge>
                <h4 className="text-sm font-medium text-[var(--text-primary)] truncate">{issue.title}</h4>
              </div>
              <div className="flex items-center gap-2">
                <Badge size="xs" className={priorityColors[issue.priority]}>
                  {issue.priority}
                </Badge>
                <span className={`text-xs font-medium ${issue.dueColor}`}>{issue.due}</span>
              </div>
            </div>
          </div>
        ))}

        <div className="pt-4 border-t border-[var(--border)]">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3 flex items-center justify-between">
            Issue Stats
            <Button variant="ghost" size="sm" className="p-1">View All</Button>
          </h3>
          <div className="space-y-3">
            <DonutChartWithCenter
              data={issueStats}
              size={160}
              strokeWidth={12}
              centerValue="12"
              centerLabel="Total"
              showLegend={true}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--border)]">
          <WeatherWidget 
            city="Gurugram, India"
            temperature={32}
            condition="Haze"
            humidity={48}
            wind="18 km/h"
            rain="0%"
            forecast={[
              { day: 'Tue', high: 33, low: 26, icon: 'sunny' },
              { day: 'Wed', high: 34, low: 27, icon: 'sunny' },
              { day: 'Thu', high: 33, low: 26, icon: 'sunny' },
              { day: 'Fri', high: 32, low: 26, icon: 'sunny' },
              { day: 'Sat', high: 33, low: 27, icon: 'sunny' },
            ]}
          />
        </div>
      </div>
    </aside>
  );
};