import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Share2, Star, Navigation, Clock } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import EmergencyMap from '../../components/maps/EmergencyMap';
import BottomSheet from '../../components/ui/BottomSheet';
import { Badge, StatusBadge } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { useTheme } from '../../context/ThemeContext';

const patientLoc = [28.6139, 77.2090];
const ambulanceLoc = [28.6180, 77.2050];
const hospitalLoc = [28.6250, 77.2200];

const AmbulanceTracking = () => {
  const { theme } = useTheme();
  const [status] = useState('en_route');
  const eta = '4 min';

  return (
    <div className="relative h-screen bg-slate-900 overflow-hidden">
      <EmergencyMap
        center={patientLoc}
        zoom={14}
        patientLocation={patientLoc}
        ambulanceLocation={ambulanceLoc}
        hospitalLocation={hospitalLoc}
        darkMode={theme === 'dark'}
        height="100vh"
        className="rounded-none"
      />

      {/* Top status bar */}
      <div className="absolute top-0 left-0 right-0 p-4 z-10">
        <div className="glass rounded-2xl p-4 flex items-center justify-between max-w-lg mx-auto">
          <div>
            <StatusBadge status={status} />
            <p className="text-sm font-semibold text-slate-800 dark:text-white mt-1">Ambulance En Route</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">{eta}</p>
            <p className="text-xs text-slate-500">ETA</p>
          </div>
        </div>
      </div>

      <BottomSheet className="pb-safe">
        <div className="px-6 pb-8">
          {/* Driver info */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary gradient-primary flex items-center justify-center text-white font-bold text-lg">
              MR
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-800 dark:text-white">Mike Rodriguez</p>
              <div className="flex items-center gap-1 text-sm text-slate-500">
                <Star className="w-4 h-4 text-warning fill-warning" />
                <span>4.9</span>
                <span className="mx-1">·</span>
                <span>2,847 trips</span>
              </div>
            </div>
            <Badge variant="success">Online</Badge>
          </div>

          {/* Ambulance details */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: 'Vehicle', value: 'AMB-2047' },
              { label: 'Type', value: 'Advanced Life Support' },
              { label: 'Distance', value: '1.2 km' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-3 text-center">
                <p className="text-xs text-slate-500">{label}</p>
                <p className="font-semibold text-sm text-slate-800 dark:text-white mt-1">{value}</p>
              </div>
            ))}
          </div>

          {/* Status timeline */}
          <div className="flex items-center justify-between mb-6 px-2">
            {['En Route', 'Arrived', 'Onboard'].map((s, i) => (
              <div key={s} className="flex flex-col items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  i === 0 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-500'
                }`}>
                  {i + 1}
                </div>
                <p className={`text-[10px] mt-1 font-medium ${i === 0 ? 'text-primary' : 'text-slate-400'}`}>{s}</p>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-3 gap-3">
            <Button variant="primary" size="sm" className="flex-col gap-1 h-auto py-3">
              <Phone className="w-5 h-5" />
              <span className="text-xs">Call</span>
            </Button>
            <Button variant="secondary" size="sm" className="flex-col gap-1 h-auto py-3">
              <MessageSquare className="w-5 h-5" />
              <span className="text-xs">Chat</span>
            </Button>
            <Button variant="secondary" size="sm" className="flex-col gap-1 h-auto py-3">
              <Share2 className="w-5 h-5" />
              <span className="text-xs">Share</span>
            </Button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
};

export default AmbulanceTracking;
