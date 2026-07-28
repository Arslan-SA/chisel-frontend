import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ChevronDown, AlertCircle, MessageSquare, Upload, ArrowUpRight, GitCommit, Calendar } from 'lucide-react';
import { DropdownMenu, DropdownItem, DropdownDivider } from '../ui/Dropdown';

const activities = [
  {
    user: 'Arjun Patel',
    action: 'created an issue',
    tag: '#ISS-42',
    detail: 'Crack in column C-8',
    time: '2h ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    unread: true,
    icon: AlertCircle,
    iconColor: 'text-red-500',
  },
  {
    user: 'Neha Singh',
    action: 'commented on issue',
    tag: '#ISS-37',
    detail: 'Beam reinforcement mismatch',
    time: '4h ago',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    unread: true,
    icon: MessageSquare,
    iconColor: 'text-blue-500',
  },
  {
    user: 'Rahul Mehta',
    action: 'uploaded a file',
    tag: null,
    detail: 'site_progress_25_may.jpg',
    time: '6h ago',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    unread: false,
    icon: Upload,
    iconColor: 'text-green-500',
  },
  {
    user: 'Vikram Joshi',
    action: 'changed status of issue',
    tag: '#ISS-35',
    detail: 'Material delay → Resolved',
    time: '1d ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    unread: false,
    icon: ArrowUpRight,
    iconColor: 'text-purple-500',
  },
  {
    user: 'Arjun Patel',
    action: 'created a change',
    tag: 'CHG-128',
    detail: 'Foundation layout updated',
    time: '1d ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    unread: false,
    icon: GitCommit,
    iconColor: 'text-amber-500',
  },
];

export const ProjectActivity = () => (
  <Card>
    <div className="card-header flex items-center justify-between">
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">Project Activity</h3>
      <DropdownMenu
        trigger={
          <Button variant="outline" size="sm">
            Filter <ChevronDown className="w-4 h-4" />
          </Button>
        }
        items={[
          { label: 'All Activity', onClick: () => {} },
          { label: 'Issues', onClick: () => {} },
          { label: 'Changes', onClick: () => {} },
          { label: 'Files', onClick: () => {} },
          { type: 'divider' },
          { label: 'Today', onClick: () => {} },
          { label: 'This Week', onClick: () => {} },
          { label: 'This Month', onClick: () => {} },
        ]}
      />
    </div>
    <div className="card-body p-0 space-y-1">
      {activities.map((activity, index) => (
        <div
          key={index}
          className={`flex items-start gap-4 px-5 py-4 border-t border-[var(--border)] hover:bg-[var(--bg-app)]/50 transition-colors ${activity.unread ? 'bg-[var(--brand-orange-light)]/20' : ''}`}
        >
          <div className="relative flex-shrink-0">
            <Avatar src={activity.avatar} name={activity.user} size="md" />
            {activity.unread && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-white" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <p className="text-sm text-[var(--text-primary)]">
                  <span className="font-semibold">{activity.user}</span>{' '}
                  <span className="text-[var(--text-secondary)]">{activity.action}</span>
                </p>
                {activity.tag && (
                  <Badge variant="primary" size="xs" className="mt-1 inline-flex">
                    {activity.tag}
                  </Badge>
                )}
              </div>
              <span className="text-xs text-[var(--text-muted)] whitespace-nowrap">{activity.time}</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{activity.detail}</p>
          </div>
        </div>
      ))}
    </div>
  </Card>
);