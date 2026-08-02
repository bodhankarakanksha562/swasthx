import React from 'react';
import { Bell, MapPin, Clock } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import EmergencyMap from '../../components/maps/EmergencyMap';
import { Card, CardContent } from '../../components/ui/Card';
import Timeline from '../../components/ui/Timeline';
import { Badge } from '../../components/ui/Badge';
import { familyTimeline } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';

const FamilyTracking = () => {
  const { theme } = useTheme();

  return (
    <DashboardLayout title="Family Tracking" subtitle="Live status for emergency contacts">
      <div className="grid lg:grid-cols-2 gap-6">
        <EmergencyMap
          center={[28.6139, 77.209]}
          patientLocation={[28.6139, 77.209]}
          ambulanceLocation={[28.618, 77.205]}
          hospitalLocation={[28.625, 77.22]}
          darkMode={theme === 'dark'}
          height="400px"
        />

        <div className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="primary" pulse>Live Tracking</Badge>
                <span className="text-sm text-slate-500">Updated just now</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4">
                  <MapPin className="w-5 h-5 text-primary mb-2" />
                  <p className="text-xs text-slate-500">Destination</p>
                  <p className="font-semibold text-sm">City General Hospital</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4">
                  <Clock className="w-5 h-5 text-success mb-2" />
                  <p className="text-xs text-slate-500">ETA to Hospital</p>
                  <p className="font-semibold text-sm">14 min</p>
                </div>
              </div>
              <Timeline steps={familyTimeline} currentStep={3} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-warning" />
                <div>
                  <p className="font-semibold text-sm">Notifications Sent</p>
                  <p className="text-xs text-slate-500">James Mitchell, Emily Mitchell alerted</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FamilyTracking;
