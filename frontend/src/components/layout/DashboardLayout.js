import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity, Home, Map, MessageSquare, User, Bell, History,
  Bot, Users, QrCode, LogOut, Moon, Sun, Menu, X, Droplet,
  Building, Shield, BarChart3, Settings, HeartPulse
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';
import { LogoSimple } from '../ui/Logo';

const roleNavItems = {
  citizen: [
    { to: '/citizen', icon: Home, label: 'Home', end: true },
    { to: '/citizen/tracking', icon: Map, label: 'Track' },
    { to: '/citizen/chat', icon: MessageSquare, label: 'Chat' },
    { to: '/citizen/ai', icon: Bot, label: 'AI Aid' },
    { to: '/citizen/profile', icon: User, label: 'Profile' },
  ],
  ambulance_driver: [
    { to: '/ambulance', icon: Home, label: 'Dashboard', end: true },
    { to: '/ambulance/map', icon: Map, label: 'Map' },
    { to: '/ambulance/chat', icon: MessageSquare, label: 'Chat' },
  ],
  hospital: [
    { to: '/hospital', icon: Home, label: 'Dashboard', end: true },
    { to: '/hospital/queue', icon: Users, label: 'Queue' },
    { to: '/hospital/analytics', icon: BarChart3, label: 'Analytics' },
  ],
  blood_donor: [
    { to: '/donor', icon: Home, label: 'Home', end: true },
    { to: '/donor/history', icon: History, label: 'History' },
  ],
  admin: [
    { to: '/admin', icon: BarChart3, label: 'Overview', end: true },
    { to: '/admin/emergencies', icon: Activity, label: 'Emergencies' },
    { to: '/admin/users', icon: Users, label: 'Users' },
    { to: '/admin/monitoring', icon: Shield, label: 'Monitoring' },
  ],
};

const roleIcons = {
  citizen: Activity,
  ambulance_driver: HeartPulse,
  hospital: Building,
  blood_donor: Droplet,
  admin: Shield,
};

export const Sidebar = ({ role, collapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const items = roleNavItems[role] || [];
  const RoleIcon = roleIcons[role] || Activity;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      className={cn(
        'hidden lg:flex flex-col fixed left-0 top-0 h-full z-30',
        'bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border-r border-slate-100 dark:border-slate-700',
        'transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="p-6 flex items-center gap-3">
        <LogoSimple size="md" icon={RoleIcon} />
        {!collapsed && (
          <div>
            <h1 className="font-bold text-slate-800 dark:text-white">SwasthX</h1>
            <p className="text-xs text-slate-500 capitalize">{role?.replace(/_/g, ' ')}</p>
          </div>
        )}
        <button onClick={onToggle} className="ml-auto p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700">
          {collapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {items.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all',
                isActive
                  ? 'bg-medical text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              )
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-700 space-y-2">
        {!collapsed && user && (
          <div className="px-4 py-2">
            <p className="font-semibold text-sm text-slate-800 dark:text-white truncate">{user.full_name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
        )}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          {!collapsed && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-emergency hover:bg-emergency-50 dark:hover:bg-emergency/10"
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};

export const BottomNav = ({ role }) => {
  const items = (roleNavItems[role] || []).slice(0, 5);

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border-t border-slate-100 dark:border-slate-700 safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {items.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-2xl min-w-[64px] transition-all',
                isActive ? 'text-medical' : 'text-slate-500'
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className={cn('p-2 rounded-xl', isActive && 'bg-medical-50 dark:bg-medical/20')}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export const TopBar = ({ title, subtitle, actions, showNotifications }) => {
  const navigate = useNavigate();
  const role = useAuth().user?.role;

  return (
    <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-100 dark:border-slate-700">
      <div className="flex items-center justify-between px-4 lg:px-8 py-4">
        <div>
          {title && <h1 className="text-xl lg:text-2xl font-bold text-slate-800 dark:text-white">{title}</h1>}
          {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {actions}
          {showNotifications && role === 'citizen' && (
            <button
              onClick={() => navigate('/citizen/notifications')}
              className="relative p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-emergency rounded-full" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

const DashboardLayout = ({ children, title, subtitle, actions, showNotifications = true, floatingSOS }) => {
  const { user } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const role = user?.role;

  return (
    <div className="min-h-screen">
      <Sidebar role={role} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div className={cn('transition-all duration-300', sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64')}>
        <TopBar title={title} subtitle={subtitle} actions={actions} showNotifications={showNotifications} />
        <main className="px-4 lg:px-8 py-6 pb-28 lg:pb-8 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
      <BottomNav role={role} />
      {floatingSOS}
    </div>
  );
};

export default DashboardLayout;
