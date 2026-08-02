import React, { useState } from 'react';
import { HeartPulse, Building2, Droplet, Bell, Users, AlertTriangle } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { mockNotifications } from '../../data/mockData';
import { cn } from '../../utils/cn';

const typeConfig = {
  ambulance: { icon: HeartPulse, color: 'text-primary', bg: 'bg-primary-50 dark:bg-primary/10' },
  hospital: { icon: Building2, color: 'text-success', bg: 'bg-success-50 dark:bg-success/10' },
  blood: { icon: Droplet, color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10' },
  family: { icon: Users, color: 'text-warning', bg: 'bg-warning-50 dark:bg-warning/10' },
  emergency: { icon: AlertTriangle, color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10' },
};

const categories = ['All', 'Ambulance', 'Hospital', 'Blood', 'Family'];

const Notifications = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [notifications, setNotifications] = useState(mockNotifications);

  const filtered = notifications.filter((n) => {
    if (activeCategory === 'All') return true;
    return n.type === activeCategory.toLowerCase();
  });

  const markAllRead = () => setNotifications(notifications.map((n) => ({ ...n, read: true })));

  return (
    <DashboardLayout title="Notifications" subtitle={`${notifications.filter((n) => !n.read).length} unread`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all',
                activeCategory === cat ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-600 border border-slate-200 dark:border-slate-600'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <button onClick={markAllRead} className="text-sm text-primary font-semibold shrink-0 ml-2">Mark all read</button>
      </div>

      <div className="space-y-3">
        {filtered.map((n) => {
          const config = typeConfig[n.type] || typeConfig.emergency;
          const Icon = config.icon;
          return (
            <Card key={n.id} className={cn(!n.read && 'border-l-4 border-l-primary')}>
              <CardContent className="flex items-start gap-4 py-4">
                <div className={cn('w-10 h-10 rounded-2xl flex items-center justify-center shrink-0', config.bg)}>
                  <Icon className={cn('w-5 h-5', config.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-slate-800 dark:text-white">{n.title}</p>
                    {!n.read && <Badge variant="primary" className="text-[10px] px-2 py-0">New</Badge>}
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{n.message}</p>
                  <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
