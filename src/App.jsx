import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { RightPanel } from './components/layout/RightPanel';
import { ProjectHeader } from './components/dashboard/ProjectHeader';
import { StatCards } from './components/dashboard/StatCards';
import { ProjectTabs } from './components/dashboard/ProjectTabs';
import { RecentChanges } from './components/dashboard/RecentChanges';
import { ProjectActivity } from './components/dashboard/ProjectActivity';
import './index.css';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [activeNavItem, setActiveNavItem] = useState('projects');

  const breadcrumbs = [
    { label: 'Projects', href: '/projects' },
    { label: 'Skyline Towers' },
  ];

  return (
    <div className="flex h-screen bg-[var(--bg-app)] overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        activeItem={activeNavItem}
        onNavigate={(itemId) => setActiveNavItem(itemId)}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col min-w-0 ml-60 transition-all duration-300">
        <TopBar
          breadcrumbs={breadcrumbs}
          onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          <ProjectHeader />
          
          <ProjectTabs activeTab={activeTab} onChange={setActiveTab} />
          
          {activeTab === 'overview' && (
            <>
              <StatCards />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <RecentChanges />
                <ProjectActivity />
              </div>
            </>
          )}
          
          {activeTab === 'issues' && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Issues (12)</h3>
              <p className="text-[var(--text-muted)]">Issues list view coming soon...</p>
            </div>
          )}
          
          {activeTab === 'changes' && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Changes (128)</h3>
              <p className="text-[var(--text-muted)]">Changes list view coming soon...</p>
            </div>
          )}
          
          {activeTab === 'files' && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Files</h3>
              <p className="text-[var(--text-muted)]">File browser coming soon...</p>
            </div>
          )}
          
          {activeTab === 'team' && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Team Members (24)</h3>
              <p className="text-[var(--text-muted)]">Team management coming soon...</p>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Project Settings</h3>
              <p className="text-[var(--text-muted)]">Settings panel coming soon...</p>
            </div>
          )}
        </main>
      </div>

      <RightPanel />
    </div>
  );
}

export default App;