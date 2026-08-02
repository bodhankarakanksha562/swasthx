import React, { useState } from 'react';
import { Search, Filter, Clock, Building2, HeartPulse } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/Badge';
import Timeline from '../../components/ui/Timeline';
import { mockEmergencyHistory } from '../../data/mockData';

const EmergencyHistory = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const filtered = mockEmergencyHistory.filter((e) => {
    const matchSearch = e.type.toLowerCase().includes(search.toLowerCase()) || e.hospital.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || e.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <DashboardLayout title="Emergency History" subtitle="Your past emergency records">
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search emergencies..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800"
        >
          <option value="all">All</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <Card key={item.id} hover onClick={() => setExpanded(expanded === item.id ? null : item.id)}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">{item.type}</h3>
                  <p className="text-sm text-slate-500">{new Date(item.date).toLocaleString()}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-slate-600 dark:text-slate-300">{item.responseTime}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="w-4 h-4 text-success" />
                  <span className="text-slate-600 dark:text-slate-300 truncate">{item.hospital}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <HeartPulse className="w-4 h-4 text-primary" />
                  <span className="text-slate-600 dark:text-slate-300">{item.ambulance}</span>
                </div>
              </div>

              {expanded === item.id && (
                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
                  <p className="text-sm font-semibold mb-4">Outcome: {item.outcome}</p>
                  <Timeline steps={[
                    { step: 'SOS Sent', time: '14:28', done: true },
                    { step: 'Ambulance Arrived', time: '14:32', done: true },
                    { step: 'Hospital Reached', time: '14:52', done: true },
                    { step: 'Treatment Complete', time: '16:30', done: true },
                  ]} />
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default EmergencyHistory;
