import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, HeartPulse, Building2, Users, AlertTriangle, X, 
  Phone, Navigation, Shield, Activity, Zap } from 'lucide-react';
import api from '../../services/api';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import { Select, Textarea } from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Timeline from '../../components/ui/Timeline';
import { Progress } from '../../components/ui/Progress';
import { ShockwaveEffect } from '../../components/ui/ECGLoader';
import { sosSteps } from '../../data/mockData';
import { cn } from '../../utils/cn';

const stepIcons = { MapPin, HeartPulse, Building2, Users };

const SOSActivation = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState('form'); // form | activating | done
  const [currentStep, setCurrentStep] = useState(0);
  const [countdown, setCountdown] = useState(30);
  const [progress, setProgress] = useState(0);
  const [emergencyType, setEmergencyType] = useState('accident');
  const [severity, setSeverity] = useState('critical');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState(null);
  const [showShockwave, setShowShockwave] = useState(false);
  const [showRadialIcons, setShowRadialIcons] = useState(false);
  const [mapZoom, setMapZoom] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        () => setLocation({ latitude: 28.6139, longitude: 77.2090 })
      );
    }
  }, []);

  useEffect(() => {
    if (phase !== 'activating') return;
    
    // Trigger shockwave animation
    setShowShockwave(true);
    setTimeout(() => setShowShockwave(false), 600);
    
    // Trigger radial icons
    setTimeout(() => setShowRadialIcons(true), 300);
    setTimeout(() => setShowRadialIcons(false), 1500);
    
    // Trigger map zoom
    setTimeout(() => setMapZoom(true), 800);
    
    const stepInterval = setInterval(() => {
      setCurrentStep((s) => {
        if (s >= sosSteps.length - 1) {
          clearInterval(stepInterval);
          setTimeout(() => setPhase('done'), 1000);
          return s;
        }
        return s + 1;
      });
    }, 2000);

    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + 2, 100));
    }, 600);

    const countdownInterval = setInterval(() => {
      setCountdown((c) => Math.max(c - 1, 0));
    }, 1000);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
      clearInterval(countdownInterval);
    };
  }, [phase]);

  const activateSOS = async () => {
    setPhase('activating');
    try {
      if (location) {
        await api.post('/emergencies', {
          type: emergencyType,
          description,
          latitude: location.latitude,
          longitude: location.longitude,
          severity,
        });
      }
    } catch {
      /* demo mode continues */
    }
  };

  const timelineSteps = sosSteps.map((s, i) => ({
    label: s.label,
    time: i <= currentStep ? `${14 + Math.floor(i * 0.5)}:${28 + i * 7}` : '—',
    done: i < currentStep,
  }));

  if (phase === 'form') {
    return (
      <DashboardLayout title="Emergency SOS" subtitle="Help is on the way once activated" showNotifications={false}>
        <Card className="max-w-lg mx-auto border-2 border-emergency/20">
          <CardContent className="space-y-5 pt-6">
            <div className="text-center mb-4">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 gradient-emergency rounded-full mx-auto flex items-center justify-center mb-4 shadow-glow-red"
              >
                <AlertTriangle className="w-10 h-10 text-white" />
              </motion.div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Confirm Emergency</h2>
              <p className="text-sm text-slate-500 mt-1">Only activate for real emergencies</p>
            </div>

            <Select label="Emergency Type" value={emergencyType} onChange={(e) => setEmergencyType(e.target.value)}>
              {['accident', 'heart_attack', 'stroke', 'burn', 'snake_bite', 'unconscious', 'bleeding', 'other'].map((t) => (
                <option key={t} value={t}>{t.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</option>
              ))}
            </Select>

            <Select label="Severity" value={severity} onChange={(e) => setSeverity(e.target.value)}>
              {['low', 'medium', 'high', 'critical'].map((s) => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </Select>

            <Textarea label="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe the emergency..." />

            {location && (
              <div className="flex items-center gap-3 p-4 bg-medical-50 dark:bg-medical/10 rounded-2xl border border-medical-200 dark:border-medical-800">
                <MapPin className="w-5 h-5 text-medical-500" />
                <span className="text-sm text-medical-600 dark:text-medical-400 font-medium">GPS: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</span>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button variant="secondary" className="flex-1" onClick={() => navigate('/citizen')}>
                <X className="w-4 h-4" /> Cancel
              </Button>
              <Button variant="emergency" className="flex-1" onClick={activateSOS}>
                ACTIVATE SOS
              </Button>
            </div>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <div className={cn(
      'min-h-screen flex flex-col items-center justify-center p-6 transition-all duration-700',
      phase === 'activating' ? 'bg-slate-900' : 'bg-slate-800'
    )}>
      <AnimatePresence>
        {showShockwave && (
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-32 h-32 bg-emergency-500/30 rounded-full animate-shockwave" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRadialIcons && (
          <div className="absolute inset-0 pointer-events-none">
            {[
              { icon: HeartPulse, angle: 0, color: 'text-emergency-500' },
              { icon: Building2, angle: 90, color: 'text-medical-500' },
              { icon: Phone, angle: 180, color: 'text-success-500' },
              { icon: Shield, angle: 270, color: 'text-warning-500' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0, rotate: item.angle }}
                animate={{ scale: 2, opacity: 0, rotate: item.angle + 45 }}
                transition={{ delay: index * 0.1, duration: 1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <item.icon className={cn('w-12 h-12', item.color)} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: mapZoom ? 1.2 : 1, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className={cn(
          'w-full max-w-md text-center relative z-10',
          mapZoom && 'blur-sm'
        )}
      >
        <div className="relative w-40 h-40 mx-auto mb-8">
          <div className="absolute inset-0 bg-emergency/30 rounded-full animate-ping" />
          <div className="absolute inset-4 bg-emergency/20 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
          <div className="relative w-40 h-40 gradient-emergency rounded-full flex items-center justify-center shadow-glow-red">
            <AlertTriangle className="w-20 h-20 text-white animate-heartbeat" />
          </div>
        </div>

        <h1 className={cn(
          'text-4xl font-bold mb-2 transition-all duration-700',
          phase === 'done' ? 'text-success' : 'text-white'
        )}>
          {phase === 'done' ? 'Help is Coming!' : 'Activating SOS...'}
        </h1>
        <p className="text-white/70 mb-8">Emergency services have been notified</p>

        <div className="text-7xl font-bold text-emergency mb-2 font-mono">{countdown}s</div>
        <p className="text-white/50 text-sm mb-8">Estimated response time</p>

        <div className="mb-8">
          <Progress value={progress} showLabel className="text-white" />
        </div>

        <Card glass className="text-left mb-8">
          <CardContent>
            <Timeline steps={timelineSteps} currentStep={currentStep} />
          </CardContent>
        </Card>

        <AnimatePresence>
          {phase === 'done' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <Button 
                variant="medical" 
                className="w-full h-14 text-lg"
                onClick={() => navigate('/citizen/tracking')}
              >
                <Navigation className="w-5 h-5 mr-2" />
                Track Ambulance
              </Button>
              <Button 
                variant="outline" 
                className="w-full h-12 border-white/30 text-white hover:bg-white/10"
                onClick={() => navigate('/citizen/chat')}
              >
                <Activity className="w-5 h-5 mr-2" />
                Emergency Chat
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Map Background Effect */}
      <AnimatePresence>
        {mapZoom && (
          <motion.div
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1.5 }}
            className="absolute inset-0 bg-slate-900 z-0 flex items-center justify-center"
          >
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-12 h-full">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="border-r border-emergency-500/30" />
                ))}
              </div>
              <div className="grid grid-rows-12 h-full absolute inset-0">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="border-b border-emergency-500/30" />
                ))}
              </div>
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-16 h-16 bg-emergency-500 rounded-full flex items-center justify-center"
            >
              <MapPin className="w-8 h-8 text-white" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SOSActivation;
