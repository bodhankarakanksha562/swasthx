import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, CheckCircle, Clock, Power, MapIcon, 
  HeartPulse, AlertTriangle, Droplet, Zap, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';
import DashboardLayout from '../components/layout/DashboardLayout';
import EmergencyMap from '../components/maps/EmergencyMap';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';

const mockEmergencies = [
  { id: 1, type: 'heart_attack', severity: 'critical', user_name: 'Sarah M.', distance: 1.2, latitude: 28.614, longitude: 77.21, description: 'Chest pain, conscious', blood_group: 'A+', age: 45 },
  { id: 2, type: 'accident', severity: 'high', user_name: 'John D.', distance: 2.8, latitude: 28.62, longitude: 77.2, description: 'Road accident, leg injury', blood_group: 'O+', age: 32 },
  { id: 3, type: 'stroke', severity: 'critical', user_name: 'Maria G.', distance: 3.5, latitude: 28.61, longitude: 77.19, description: 'Slurred speech, confusion', blood_group: 'B-', age: 58 },
];

const AmbulanceDashboard = () => {
  const { user } = useAuth();
  const { socket, connected } = useSocket();
  const { theme } = useTheme();
  const [location, setLocation] = useState([28.618, 77.205]);
  const [available, setAvailable] = useState(true);
  const [nearbyEmergencies, setNearbyEmergencies] = useState(mockEmergencies);
  const [myAmbulance, setMyAmbulance] = useState({ vehicle_number: 'AMB-2047' });
  const [currentEmergency, setCurrentEmergency] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tripsToday, setTripsToday] = useState(12);

  useEffect(() => {
    fetchMyAmbulance();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation([pos.coords.latitude, pos.coords.longitude]);
      });
    }
    if (socket) {
      socket.emit('join-room', 'ambulances');
      socket.on('new-emergency', () => fetchNearby());
    }
    return () => socket?.off('new-emergency');
  }, [socket]);

  const fetchMyAmbulance = async () => {
    try {
      const res = await api.get('/ambulances/my-ambulance');
      setMyAmbulance(res.data);
      setAvailable(res.data.status === 'available');
      if (res.data.current_emergency_id) {
        const e = await api.get(`/emergencies/${res.data.current_emergency_id}`);
        setCurrentEmergency(e.data);
      }
    } catch { /* demo mode */ }
  };

  const fetchNearby = async () => {
    try {
      const res = await api.get('/emergencies/nearby/active', {
        params: { latitude: location[0], longitude: location[1], radius: 15 },
      });
      setNearbyEmergencies(res.data);
    } catch { /* keep mock */ }
  };

  const acceptEmergency = async (id) => {
    setLoading(true);
    try {
      if (myAmbulance) await api.post(`/emergencies/${id}/accept`, { ambulanceId: myAmbulance.id });
      setCurrentEmergency(nearbyEmergencies.find((e) => e.id === id));
      setNearbyEmergencies(nearbyEmergencies.filter((e) => e.id !== id));
      setTripsToday(tripsToday + 1);
    } catch {
      setCurrentEmergency(nearbyEmergencies.find((e) => e.id === id));
    }
    setLoading(false);
  };

  const updateStatus = async (status) => {
    try {
      if (myAmbulance) await api.put(`/ambulances/${myAmbulance.id}/status`, { status });
      if (currentEmergency) await api.put(`/emergencies/${currentEmergency.id}/status`, { status });
    } catch { /* demo */ }
    setCurrentEmergency({ ...currentEmergency, status });
  };

  const severityVariant = { low: 'success', medium: 'warning', high: 'warning', critical: 'emergency' };

  const statusSteps = [
    { key: 'en_route', label: 'En Route', icon: Navigation },
    { key: 'arrived', label: 'Arrived', icon: MapPin },
    { key: 'patient_onboard', label: 'Patient Onboard', icon: HeartPulse },
    { key: 'at_hospital', label: 'At Hospital', icon: CheckCircle },
  ];

  return (
    <DashboardLayout
      title="Ambulance Driver"
      subtitle={user?.full_name || 'Driver Dashboard'}
      actions={
        <div className="flex items-center gap-3">
          <Badge variant={connected ? 'success' : 'emergency'} pulse={!connected}>
            {connected ? 'Online' : 'Offline'}
          </Badge>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setAvailable(!available)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-2xl font-semibold text-sm transition-all',
              available 
                ? 'bg-success-50 dark:bg-success/10 text-success-600 dark:text-success-400 border border-success-200 dark:border-success-800' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-600'
            )}
          >
            <Power className={cn('w-4 h-4', available && 'animate-pulse')} />
            {available ? 'Available' : 'Offline'}
          </motion.button>
        </div>
      }
    >
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <EmergencyMap
            center={location}
            ambulanceLocation={location}
            patientLocation={currentEmergency ? [currentEmergency.latitude, currentEmergency.longitude] : null}
            darkMode={theme === 'dark'}
            height="400px"
          />
          <AnimatePresence>
            {currentEmergency && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-4 right-4 bg-white dark:bg-slate-800 rounded-2xl shadow-elevated p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emergency-500 rounded-xl flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 dark:text-white">Active Emergency</p>
                      <p className="text-sm text-slate-500">{currentEmergency.type?.replace(/_/g, ' ').toUpperCase()}</p>
                    </div>
                  </div>
                  <Badge variant={severityVariant[currentEmergency.severity]} pulse={currentEmergency.severity === 'critical'}>
                    {currentEmergency.severity}
                  </Badge>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Current Emergency & Stats */}
        <div className="space-y-4">
          {currentEmergency ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-l-4 border-l-emergency">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emergency-500" />
                    Current Emergency
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-lg text-slate-800 dark:text-white capitalize">
                        {currentEmergency.type?.replace(/_/g, ' ')}
                      </p>
                      <p className="text-sm text-slate-500">{currentEmergency.user_name} · Age {currentEmergency.age || 'N/A'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="emergency">
                        <Droplet className="w-3 h-3 mr-1" />
                        {currentEmergency.blood_group || 'O+'}
                      </Badge>
                    </div>
                  </div>
                  
                  <StatusBadge status={currentEmergency.status || 'ambulance_assigned'} />
                  
                  <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                    <p className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 text-medical-500 shrink-0" />
                      {currentEmergency.description}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Update Status</p>
                    <div className="grid grid-cols-2 gap-2">
                      {statusSteps.map((step) => (
                        <motion.button
                          key={step.key}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => updateStatus(step.key)}
                          className={cn(
                            'flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-sm font-medium transition-all',
                            currentEmergency.status === step.key
                              ? 'bg-medical-500 text-white shadow-md'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                          )}
                        >
                          <step.icon className="w-4 h-4" />
                          {step.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <Button variant="medical" className="w-full" size="lg">
                    <Navigation className="w-5 h-5 mr-2" />
                    Start Navigation
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardContent className="py-12 text-center">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <MapIcon className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="font-semibold text-slate-800 dark:text-white mb-1">No Active Trip</p>
                  <p className="text-sm text-slate-500">Accept a nearby emergency request to begin</p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Card hover>
                <CardContent className="py-4 text-center">
                  <HeartPulse className="w-6 h-6 text-medical-500 mx-auto mb-2" />
                  <p className="text-xl font-bold text-slate-800 dark:text-white">{myAmbulance?.vehicle_number || 'AMB-2047'}</p>
                  <p className="text-xs text-slate-500">Vehicle</p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card hover>
                <CardContent className="py-4 text-center">
                  <Zap className="w-6 h-6 text-success-500 mx-auto mb-2" />
                  <p className="text-xl font-bold text-slate-800 dark:text-white">{tripsToday}</p>
                  <p className="text-xs text-slate-500">Trips Today</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Nearby Emergencies */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-emergency-500" />
            Nearby Emergency Requests
            <Badge variant="emergency" pulse className="ml-2">{nearbyEmergencies.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {nearbyEmergencies.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No nearby emergencies</p>
              <p className="text-sm text-slate-400">You're all clear for now</p>
            </div>
          ) : (
            nearbyEmergencies.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-elevated hover:border-medical-300 dark:hover:border-medical-700 transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-slate-800 dark:text-white capitalize">{e.type.replace(/_/g, ' ')}</p>
                      <Badge variant={severityVariant[e.severity]} pulse={e.severity === 'critical'}>{e.severity}</Badge>
                    </div>
                    <p className="text-sm text-slate-500">{e.user_name} · Age {e.age || 'N/A'}</p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="flex items-center gap-1 text-medical-600 dark:text-medical-400 font-semibold">
                      <MapPin className="w-4 h-4" />
                      {e.distance} km
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="emergency" className="text-xs">
                    <Droplet className="w-3 h-3 mr-1" />
                    {e.blood_group || 'O+'}
                  </Badge>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
                  {e.description}
                </p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => acceptEmergency(e.id)}
                  disabled={!available || loading}
                  className={cn(
                    'w-full py-3 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2',
                    available && !loading
                      ? 'bg-emergency-500 hover:bg-emergency-600 shadow-glow-red'
                      : 'bg-slate-300 dark:bg-slate-600 cursor-not-allowed'
                  )}
                >
                  {loading ? (
                    <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                    </>
                  ) : (
                    <>
                    <Navigation className="w-4 h-4" />
                    Accept Emergency
                    </>
                  )}
                </motion.button>
              </motion.div>
            ))
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default AmbulanceDashboard;
