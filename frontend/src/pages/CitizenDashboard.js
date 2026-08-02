import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, HeartPulse, Droplet, Phone, Bot, History,
  QrCode, User, MapPin, Shield, Navigation,
  Map as MapIcon
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';
import DashboardLayout from '../components/layout/DashboardLayout';
import FloatingSOS from '../components/layout/FloatingSOS';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import { SOSButton } from '../components/ui/SOSButton';
import { VoiceIndicator, VoiceCommandButton } from '../components/ui/VoiceIndicator';
import { EmergencyStatsCard } from '../components/ui/EmergencyCard';
import { ECGLoader } from '../components/ui/ECGLoader';
import { mockEmergencyHistory } from '../data/mockData';
import { cn } from '../utils/cn';

const quickActions = [
  { icon: Phone, label: 'Call Ambulance', color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10', path: '/citizen/sos', primary: true },
  { icon: Navigation, label: 'Share Location', color: 'text-medical', bg: 'bg-medical-50 dark:bg-medical/10', path: '/citizen/family' },
  { icon: QrCode, label: 'Medical QR', color: 'text-medical', bg: 'bg-medical-50 dark:bg-medical/10', path: '/citizen/qr' },
  { icon: Building2, label: 'Nearby Hospitals', color: 'text-medical', bg: 'bg-medical-50 dark:bg-medical/10', path: '/citizen/tracking' },
  { icon: Bot, label: 'AI Assistant', color: 'text-warning', bg: 'bg-warning-50 dark:bg-warning/10', path: '/citizen/ai' },
  { icon: User, label: 'Medical Profile', color: 'text-medical', bg: 'bg-medical-50 dark:bg-medical/10', path: '/citizen/profile' },
  { icon: Droplet, label: 'Blood Requests', color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10', path: '/citizen/profile' },
  { icon: History, label: 'Emergency History', color: 'text-slate-600', bg: 'bg-slate-100 dark:bg-slate-700', path: '/citizen/history' },
];

const CitizenDashboard = () => {
  const { user } = useAuth();
  const { connected } = useSocket();
  const navigate = useNavigate();
  const [activeEmergency, setActiveEmergency] = useState(null);
  const [recentActivity, setRecentActivity] = useState(mockEmergencyHistory);
  const [voiceActive, setVoiceActive] = useState(false);
  const [sosPressed, setSosPressed] = useState(false);
  const [showMapPreview, setShowMapPreview] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Background images for slideshow - diverse emergency medical scenarios
  const backgroundImages = [
    'https://images.unsplash.com/photo-1587745416684-47953f16f02f?w=1920&q=80', // Ambulance vehicle
    'https://images.unsplash.com/photo-1615461065929-4f8ffed6ca40?w=1920&q=80', // Blood donation
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1920&q=80', // Medical emergency team
    'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1920&q=80', // Hospital emergency room
    'https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?w=1920&q=80', // Paramedic responding
    'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=1920&q=80', // Emergency medical care
  ];

  // Preload images to prevent white flash
  useEffect(() => {
    backgroundImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-change background image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/emergencies/my-emergencies');
        setRecentActivity(res.data.slice(0, 3));
        const active = res.data.find((e) => !['resolved', 'cancelled'].includes(e.status));
        setActiveEmergency(active);
      } catch {
        /* use mock data */
      }
    };
    fetchData();
  }, []);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const handleSOSPress = () => {
    setSosPressed(true);
    // Trigger emergency flow
    setTimeout(() => {
      setSosPressed(false);
      navigate('/citizen/tracking');
    }, 600);
  };

  return (
    <>
      {/* Animated Background Slideshow */}
      <div className="fixed inset-0 z-0">
        {backgroundImages.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          >
            {/* Dark overlay for better content readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-medical-900/95" />
          </motion.div>
        ))}

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Dashboard Content - with higher z-index */}
      <div className="relative z-10">
        <DashboardLayout
          title={`${greeting()}, ${user?.full_name?.split(' ')[0] || 'there'}`}
          subtitle="Your safety is our priority"
          floatingSOS={<FloatingSOS />}
        >
      {/* Emergency Status Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className={activeEmergency ? 'border-l-4 border-l-emergency mb-6 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm' : 'mb-6 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm'}>
          <CardContent className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${activeEmergency ? 'bg-emergency-50' : 'bg-success-50'}`}>
                <Shield className={`w-6 h-6 ${activeEmergency ? 'text-emergency' : 'text-success'}`} />
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-white">
                  {activeEmergency ? 'Active Emergency' : 'All Clear'}
                </p>
                <p className="text-sm text-slate-500">
                  {activeEmergency ? 'Help is on the way' : 'No active emergencies'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {activeEmergency && <StatusBadge status={activeEmergency.status} />}
              <Badge variant={connected ? 'success' : 'emergency'} pulse={!connected}>
                {connected ? 'Online' : 'Offline'}
              </Badge>
              <VoiceIndicator isActive={connected} isListening={voiceActive} />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Live Map Preview */}
      <AnimatePresence>
        {showMapPreview && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mb-6"
          >
            <Card className="overflow-hidden bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm">
              <div className="relative h-48 bg-slate-100 dark:bg-slate-700">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapIcon className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-500">Live Map Preview</p>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/citizen/tracking')}
                  className="absolute bottom-4 right-4 bg-medical-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-medical-600 transition-colors"
                >
                  View Full Map
                </button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SOS Button - Central Focus */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col items-center mb-10"
      >
        <SOSButton
          variant="primary"
          size="2xl"
          onActivate={handleSOSPress}
          isActive={!!activeEmergency}
        />
        <p className="text-sm text-slate-500 mt-4 text-center font-medium">Tap for emergency help</p>
      </motion.div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map(({ icon: Icon, label, color, bg, path, primary }, i) => (
            <motion.button
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              onClick={() => navigate(path)}
              className={cn(
                'bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-2xl p-4 shadow-card border border-slate-100 dark:border-slate-700',
                'hover:shadow-elevated hover:-translate-y-0.5 transition-all text-left',
                primary && 'border-2 border-emergency-200 dark:border-emergency-800'
              )}
            >
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length === 0 ? (
            <div className="text-center py-8">
              <MapPin className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">No recent emergencies</p>
              <p className="text-sm text-slate-400 mt-1">Your emergency history will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50">
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-white capitalize">
                      {(item.type || 'Emergency').replace(/_/g, ' ')}
                    </p>
                    <p className="text-sm text-slate-500">
                      {new Date(item.date || item.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <StatusBadge status={item.status || 'resolved'} />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
      </div> {/* End of dashboard content */}
    </>
  );
};

export default CitizenDashboard;
