import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ChevronDown } from 'lucide-react';

const tabs = [
  { id: 'overview', label: 'Overview', count: null },
  { id: 'issues', label: 'Issues', count: 12 },
  { id: 'changes', label: 'Changes', count: 128 },
  { id: 'files', label: 'Files', count: null },
  { id: 'team', label: 'Team', count: 24 },
  { id: 'settings', label: 'Settings', count: null },
];

export const ProjectTabs = ({ activeTab, onChange }) => (
  <div className="card overflow-hidden">
    <div className="flex border-b border-[var(--border)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === tab.id
              ? 'text-[var(--brand-orange)] border-[var(--brand-orange)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-transparent'
          }`}
        >
          {tab.label}
          {tab.count !== null && (
            <Badge variant="default" size="xs" className={activeTab === tab.id ? 'bg-[var(--brand-orange-light)] text-[var(--brand-orange)]' : ''}>
              {tab.count}
            </Badge>
          )}
        </button>
      ))}
    </div>
  </div>
);