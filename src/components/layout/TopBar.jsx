import { Search, Bell, User, Menu, ChevronDown, Sun, Moon } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { DropdownMenu, DropdownItem, DropdownDivider } from '../ui/Dropdown';

const userMenuItems = [
  { label: 'Profile', icon: User, action: 'profile' },
  { label: 'Settings', icon: Sun, action: 'settings' },
  { type: 'divider' },
  { label: 'Dark mode', icon: Moon, action: 'dark-mode' },
  { type: 'divider' },
  { label: 'Log out', icon: User, action: 'logout', danger: true },
];

const notifications = [
  { id: 1, title: 'New issue assigned', message: 'Crack in column C-8', time: '2h ago', unread: true },
  { id: 2, title: 'Comment on issue #ISS-37', message: 'Beam reinforcement mismatch', time: '4h ago', unread: true },
  { id: 3, title: 'File uploaded', message: 'site_progress_25_may.jpg', time: '6h ago', unread: false },
];

export const TopBar = ({ breadcrumbs = [], onMenuClick, className = '' }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const notificationsRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header 
      className={`sticky top-0 z-30 bg-[var(--bg-card)] border-b border-[var(--border)] ${className}`}
      role="banner"
    >
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <nav className="flex items-center gap-1 text-sm" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, index) => (
              <span key={index} className="flex items-center gap-1">
                {index > 0 && <ChevronDown className="w-4 h-4 text-[var(--text-muted)] flex-shrink-0" />}
                {crumb.href ? (
                  <a href={crumb.href} className={index === breadcrumbs.length - 1 ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors'}>
                    {crumb.label}
                  </a>
                ) : (
                  <span className="font-semibold text-[var(--text-primary)] truncate max-w-[200px]">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 md:gap-4 ml-4">
          <div className="relative hidden sm:block" style={{ width: '320px' }}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search anything... ⌘K"
              className="w-full pl-10 pr-4 py-2 text-sm bg-[var(--bg-app)] border border-[var(--border)] rounded-md text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)] focus:border-transparent transition-all"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-xs font-mono text-[var(--text-muted)] bg-[var(--border)] rounded">⌘K</kbd>
          </div>

          <div className="relative" ref={notificationsRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)] transition-colors"
              aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
              aria-expanded={showNotifications}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[var(--brand-orange)] text-white text-[10px] font-medium flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg shadow-lg py-1 animate-slide-down z-50">
                <div className="px-3 py-2 border-b border-[var(--border)] flex items-center justify-between">
                  <h4 className="text-sm font-medium text-[var(--text-primary)]">Notifications</h4>
                  {unreadCount > 0 && (
                    <button className="text-xs text-[var(--brand-orange)] hover:underline">Mark all read</button>
                  )}
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((notification) => (
                    <button
                      key={notification.id}
                      className={`w-full px-3 py-2 text-left text-sm transition-colors ${
                        notification.unread 
                          ? 'bg-[var(--brand-orange-light)] text-[var(--text-primary)]' 
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <p className="font-medium">{notification.title}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{notification.message}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-1">{notification.time}</p>
                    </button>
                  ))}
                </div>
                <div className="px-3 py-2 border-t border-[var(--border)]">
                  <button className="w-full text-center text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="User menu"
              aria-expanded={showUserMenu}
            >
              <Avatar name="Rishabh Verma" size="sm" />
              <span className="hidden md:block text-sm font-medium text-[var(--text-primary)]">Rishabh Verma</span>
              <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg shadow-lg py-1 animate-slide-down z-50">
                <div className="px-3 py-2 border-b border-[var(--border)]">
                  <div className="flex items-center gap-2">
                    <Avatar name="Rishabh Verma" size="md" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">Rishabh Verma</p>
                      <p className="text-xs text-[var(--text-muted)] truncate">Project Admin</p>
                    </div>
                  </div>
                </div>
                {userMenuItems.map((item, index) => {
                  if (item.type === 'divider') {
                    return <div key={`divider-${index}`} className="h-px bg-[var(--border)] my-1" />;
                  }
                  return (
                    <button
                      key={index}
                      onClick={() => setShowUserMenu(false)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                        item.danger ? 'text-red-600 hover:bg-red-50' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

import { useState, useRef, useEffect } from 'react';