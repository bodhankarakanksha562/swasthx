import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Navigation, Phone, MessageSquare, Clock, MapPin, User, Star,
  ChevronUp, ChevronDown, X, HeartPulse, Building2, Shield
} from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge, StatusBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ECGLoader } from '../../components/ui/ECGLoader';
import { cn } from '../../utils/cn';

const EmergencyTracking = () => {
  const navigate = useNavigate();
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [eta, setEta] = useState(420); // 7 minutes in seconds
  const [ambulancePosition, setAmbulancePosition] = useState({ x: 20, y: 30 });
  const [status, setStatus] = useState('en_route');
  const [driverInfo, setDriverInfo] = useState({
    name: 'Rajesh Kumar',
    rating: 4.8,
    vehicle: 'MH-01-AB-1234',
    phone: '+91 98765 43210'
  });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setEta(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate ambulance movement
  useEffect(() => {
    const movementInterval = setInterval(() => {
      setAmbulancePosition(prev => ({
        x: Math.min(80, prev.x + Math.random() * 2),
        y: prev.y + (Math.random() - 0.5) * 2
      }));
    }, 1000);
    return () => clearInterval(movementInterval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (currentStatus) => {
    switch (currentStatus) {
      case 'en_route': return 'text-medical';
      case 'arriving': return 'text-warning';
      case 'arrived': return 'text-success';
      default: return 'text-slate-600';
    }
  };

  const getStatusLabel = (currentStatus) => {
    switch (currentStatus) {
      case 'en_route': return 'En Route';
      case 'arriving': return 'Arriving Soon';
      case 'arrived': return 'Arrived';
      default: return 'Dispatched';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 relative overflow-hidden">
      {/* Full-screen Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900">
        {/* Simulated Map Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 h-full">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="border-r border-slate-400" />
            ))}
          </div>
          <div className="grid grid-rows-12 h-full absolute inset-0">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="border-b border-slate-400" />
            ))}
          </div>
        </div>

        {/* Animated Route Line */}
        <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#1D4ED8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M 100 300 Q 300 250 500 350 T 800 400"
            stroke="url(#routeGradient)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            className="animate-route-flow"
            style={{
              strokeDasharray: '1000',
              strokeDashoffset: '1000',
              animation: 'routeFlow 3s linear infinite'
            }}
          />
        </svg>

        {/* User Location Marker */}
        <motion.div
          className="absolute"
          style={{ left: '10%', top: '60%', zIndex: 2 }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [1, 0.8, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="relative">
            <div className="w-6 h-6 bg-emergency-500 rounded-full border-4 border-white shadow-lg" />
            <div className="absolute -inset-4 bg-emergency-500/20 rounded-full animate-ping" />
          </div>
        </motion.div>

        {/* Hospital Location Marker */}
        <div className="absolute" style={{ right: '15%', top: '40%', zIndex: 2 }}>
          <div className="w-8 h-8 bg-medical-500 rounded-xl flex items-center justify-center shadow-lg">
            <Building2 className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Animated Ambulance */}
        <motion.div
          className="absolute"
          style={{
            left: `${ambulancePosition.x}%`,
            top: `${ambulancePosition.y}%`,
            zIndex: 3
          }}
          animate={{
            x: [0, 5, -5, 0],
            y: [0, -3, 3, 0]
          }}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          <div className="relative">
            <div className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center border-2 border-medical-500">
              <HeartPulse className="w-6 h-6 text-medical-500" />
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-sm" />
          </div>
        </motion.div>

        {/* Top Status Bar */}
        <div className="absolute top-0 left-0 right-0 z-20 p-4">
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-lg p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emergency-500 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-white">Emergency Active</p>
                  <p className={cn('text-sm font-medium', getStatusColor(status))}>
                    {getStatusLabel(status)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-emergency-500">{formatTime(eta)}</p>
                <p className="text-xs text-slate-500">ETA</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Cancel Button */}
        <button
          onClick={() => navigate('/citizen')}
          className="absolute top-24 right-4 z-20 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl p-3 rounded-xl shadow-lg hover:bg-white dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        </button>
      </div>

      {/* Bottom Sheet */}
      <AnimatePresence>
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: sheetExpanded ? '20%' : '70%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute bottom-0 left-0 right-0 z-30 bg-white dark:bg-slate-800 rounded-t-3xl shadow-2xl"
          style={{ maxHeight: '80vh' }}
        >
          {/* Drag Handle */}
          <div
            className="w-full flex justify-center pt-3 pb-2 cursor-pointer"
            onClick={() => setSheetExpanded(!sheetExpanded)}
          >
            <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full" />
          </div>

          <div className="px-6 pb-6">
            {/* Sheet Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                  Help is on the way
                </h3>
                <p className="text-sm text-slate-500">Ambulance #{driverInfo.vehicle}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSheetExpanded(!sheetExpanded)}
              >
                {sheetExpanded ? (
                  <ChevronDown className="w-5 h-5" />
                ) : (
                  <ChevronUp className="w-5 h-5" />
                )}
              </Button>
            </div>

            {/* Driver Info Card */}
            <Card className="mb-4">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-medical-50 dark:bg-medical/10 rounded-2xl flex items-center justify-center">
                    <User className="w-7 h-7 text-medical-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-800 dark:text-white">{driverInfo.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-warning-500 fill-warning-500" />
                        <span className="text-sm text-slate-600 dark:text-slate-300">{driverInfo.rating}</span>
                      </div>
                      <span className="text-slate-300">•</span>
                      <span className="text-sm text-slate-600 dark:text-slate-300">{driverInfo.vehicle}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Expanded Content */}
            <AnimatePresence>
              {sheetExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  {/* Status Timeline */}
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-slate-800 dark:text-white mb-3">Status</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-success-500 rounded-full flex items-center justify-center">
                            <Shield className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-slate-800 dark:text-white">Emergency Confirmed</p>
                            <p className="text-xs text-slate-500">2 minutes ago</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-medical-500 rounded-full flex items-center justify-center">
                            <HeartPulse className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-slate-800 dark:text-white">Ambulance Dispatched</p>
                            <p className="text-xs text-slate-500">1 minute ago</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-warning-500 rounded-full flex items-center justify-center animate-pulse">
                            <Navigation className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-slate-800 dark:text-white">En Route</p>
                            <p className="text-xs text-slate-500">In progress</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-12">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" className="h-12">
                      <MapPin className="w-4 h-4 mr-2" />
                      Share Location
                    </Button>
                  </div>

                  {/* Hospital Info */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-medical-50 dark:bg-medical/10 rounded-xl flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-medical-500" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-white">City Hospital</p>
                          <p className="text-sm text-slate-500">2.3 km away</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Action Buttons (Always Visible) */}
            <div className="flex gap-3 mt-4">
              <Button variant="medical" className="flex-1 h-12" size="lg">
                <Phone className="w-4 h-4 mr-2" />
                Call Driver
              </Button>
              <Button variant="outline" className="flex-1 h-12" size="lg">
                <MessageSquare className="w-4 h-4 mr-2" />
                Chat
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default EmergencyTracking;
