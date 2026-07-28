import { useState } from 'react';
import { 
  FolderKanban, AlertCircle, GitCommit, Users, BarChart2,
  PenTool, Box, FileText, Settings, Layout, Plug,
  ChevronRight, ChevronDown, LogOut, HelpCircle
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

const navigation = [
  { 
    label: 'WORKSPACE', 
    items: [
      { id: 'projects', label: 'Projects', icon: FolderKanban, badge: '3', active: true },
      { id: 'issues', label: 'Issues', icon: AlertCircle, badge: '12' },
      { id: 'changes', label: 'Changes', icon: GitCommit, badge: '28' },
      { id: 'teams', label: 'Teams', icon: Users, badge: '4' },
      { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    ]
  },
  { 
    label: 'TOOLS', 
    items: [
      { id: 'drawings', label: 'Drawings', icon: PenTool },
      { id: '3d-viewer', label: '3D Viewer', icon: Box },
      { id: 'reports', label: 'Reports', icon: FileText },
    ]
  },
  { 
    label: 'CONFIG', 
    items: [
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'templates', label: 'Templates', icon: Layout },
      { id: 'integrations', label: 'Integrations', icon: Plug },
    ]
  },
];

const bottomItems = [
  { id: 'help', label: 'Help Center', icon: HelpCircle },
  { id: 'logout', label: 'Log out', icon: LogOut, danger: true },
];

const user = {
  name: 'Rishabh Verma',
  email: 'rishabh@buildco.com',
  role: 'Project Admin',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
};

export const Sidebar = ({ 
  activeItem = 'projects', 
  onNavigate, 
  collapsed = false,
  onToggleCollapse,
  className = '',
  ...props 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    'WORKSPACE': true,
    'TOOLS': true,
    'CONFIG': true,
  });

  const handleItemClick = (item) => {
    onNavigate?.(item.id);
  };

  const handleSectionToggle = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  if (collapsed) {
    return (
      <aside 
        className={`fixed left-0 top-0 z-50 h-screen w-16 bg-[var(--bg-sidebar)] border-r border-[var(--border)] flex flex-col ${className}`}
        {...props}
        aria-label="Sidebar navigation (collapsed)"
      >
        <div className="flex h-16 items-center justify-center border-b border-[var(--border)]">
          <span className="text-xl font-bold text-[var(--brand-orange)]">C</span>
        </div>
        
        <nav className="flex-1 px-2 py-3 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {navigation.flatMap(section => 
            section.items.map(item => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                className={`w-full flex items-center justify-center px-2 py-2.5 rounded-md transition-colors relative group ${
                  activeItem === item.id 
                    ? 'bg-[var(--active-bg)] text-[var(--active-text)]' 
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]'
                }`}
                aria-current={activeItem === item.id ? 'page' : undefined}
                aria-label={item.label}
              >
                <item.icon className="w-5 h-5" />
                {item.badge && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[var(--brand-orange)] text-white text-[10px] font-medium flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            ))
          )}
        </nav>

        <div className="p-2 border-t border-[var(--border)]">
          <button
            className="w-full flex items-center justify-center px-2 py-2.5 rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Help Center"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside 
      className={`fixed left-0 top-0 z-50 h-screen w-60 bg-[var(--bg-sidebar)] border-r border-[var(--border)] flex flex-col ${className}`}
      {...props}
      aria-label="Sidebar navigation"
    >
      <div className="flex h-16 items-center px-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[var(--brand-orange)] flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="text-xl font-bold text-[var(--text-primary)]">Chisel</span>
        </div>
        <button
          onClick={onToggleCollapse}
          className="ml-auto p-1.5 rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)] transition-colors"
          aria-label="Collapse sidebar"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-3 space-y-4 overflow-y-auto" aria-label="Main navigation">
        {navigation.map((section) => (
          <div key={section.label}>
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={() => handleSectionToggle(section.label)}
                className="w-full flex items-center gap-2 px-2 py-1"
                aria-expanded={expandedSections[section.label]}
              >
                <span className="sidebar-label flex-1">{section.label}</span>
                {expandedSections[section.label] ? (
                  <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
                )}
              </button>
            </div>
            
            {expandedSections[section.label] && (
              <div className="space-y-1 animate-slide-down" role="group" aria-label={`${section.label} navigation`}>
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className={`nav-item w-full ${activeItem === item.id ? 'nav-item-active' : ''}`}
                    aria-current={activeItem === item.id ? 'page' : undefined}
                  >
                    <item.icon className="nav-item-icon" aria-hidden="true" />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <Badge variant="primary" size="xs">{item.badge}</Badge>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="pt-4 border-t border-[var(--border)] space-y-1" role="group" aria-label="Additional navigation">
          {bottomItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`nav-item w-full ${item.danger ? 'text-red-600 hover:bg-red-50' : ''}`}
            >
              <item.icon className="nav-item-icon" aria-hidden="true" />
              <span className="flex-1">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="p-3 border-t border-[var(--border)]">
        <div className="flex items-center gap-3">
          <Avatar 
            src={user.avatar} 
            name={user.name} 
            size="md" 
            status="online"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--text-primary)] truncate">{user.name}</p>
            <p className="text-xs text-[var(--text-muted)] truncate">{user.role}</p>
          </div>
          <button
            className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-app)] transition-colors"
            aria-label="User menu"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};