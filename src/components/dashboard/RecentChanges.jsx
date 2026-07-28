import { Badge } from '../ui/Badge';
import { MoreVertical } from 'lucide-react';

const recentChanges = [
  {
    id: 'CHG-128',
    icon: 'layout',
    title: 'Foundation layout updated',
    subtitle: 'Drawing updated: foundation_v2.dwg',
    author: 'Arjun Patel',
    time: '2 hours ago',
    color: '#3B82F6',
  },
  {
    id: 'CHG-127',
    icon: 'beam',
    title: 'Beam B-12 dimensions changed',
    subtitle: 'Changed: Beam details in Level 2',
    author: 'Neha Singh',
    time: '5 hours ago',
    color: '#8B5CF6',
  },
  {
    id: 'CHG-126',
    icon: 'column',
    title: 'Column C-8 position modified',
    subtitle: 'Changed: Column position in Grid 3A',
    author: 'Rahul Mehta',
    time: '1 day ago',
    color: '#F59E0B',
  },
  {
    id: 'CHG-125',
    icon: 'electrical',
    title: 'Electrical routing updated',
    subtitle: 'Drawing updated: electrical_layout.dwg',
    author: 'Vikram Joshi',
    time: '2 days ago',
    color: '#EF4444',
  },
  {
    id: 'CHG-124',
    icon: 'slab',
    title: 'Slab thickness modified',
    subtitle: 'Changed: Slab S-3 thickness',
    author: 'Neha Singh',
    time: '2 days ago',
    color: '#10B981',
  },
];

const icons = {
  layout: () => <LayoutIcon />,
  beam: () => <BeamIcon />,
  column: () => <ColumnIcon />,
  electrical: () => <ElectricalIcon />,
  slab: () => <SlabIcon />,
};

function LayoutIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
  );
}

function BeamIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
    </svg>
  );
}

function ColumnIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  );
}

function ElectricalIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function SlabIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export const RecentChanges = ({ className = '' }) => {
  return (
    <div className={`card ${className}`}>
      <div className="card-header flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Recent Changes</h3>
        <a href="#" className="text-sm text-[var(--brand-orange)] hover:underline">View All</a>
      </div>
      <div className="card-body p-0">
        <div className="divide-y divide-[var(--border)]">
          {recentChanges.map((change, index) => (
            <div key={index} className="px-5 py-4 flex items-start gap-4 hover:bg-[var(--bg-app)]/50 transition-colors">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${change.color}15`, color: change.color }}
              >
                {icons[change.icon]()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-[var(--text-primary)] truncate">{change.title}</h4>
                    <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">{change.subtitle}</p>
                  </div>
                  <button className="p-1 rounded hover:bg-[var(--bg-app)] text-[var(--text-muted)] transition-colors flex-shrink-0">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-2 text-xs text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text-secondary)]">{change.author}</span>
                  <span>•</span>
                  <span>{change.time}</span>
                </div>
              </div>
              <Badge variant="primary" size="xs" className="flex-shrink-0 mt-1">
                {change.id}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};