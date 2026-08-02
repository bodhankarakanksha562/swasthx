import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bed, User, MapPin, Phone, Check, X, Activity, AlertTriangle, 
  TrendingUp, Clock, Users, Zap, Droplet, HeartPulse } from 'lucide-react';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Progress } from '../components/ui/Progress';
import { EmergencyStatsCard } from '../components/ui/EmergencyCard';
import { ECGLoader } from '../components/ui/ECGLoader';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { cn } from '../utils/cn';

const mockHospital = {
  name: 'City General Hospital', address: '123 Medical Drive', phone: '+1 (555) 100-2000',
  icu_beds_available: 8, emergency_beds_available: 15, doctors_on_duty: 24,
  emergency_department_status: 'operational', total_icu: 20, total_emergency: 30,
  oxygen_units_available: 45,
};

const mockQueue = [
  { id: 1, type: 'heart_attack', severity: 'critical', user_name: 'Sarah M.', blood_group: 'O+', status: 'en_route', vehicle_number: 'AMB-2047', eta: '5 min' },
  { id: 2, type: 'accident', severity: 'high', user_name: 'Mike T.', blood_group: 'A+', status: 'pending', eta: '12 min' },
  { id: 3, type: 'stroke', severity: 'critical', user_name: 'John D.', blood_group: 'B+', status: 'arriving', vehicle_number: 'AMB-3056', eta: '2 min' },
];

const bedData = [
  { name: 'ICU', occupied: 12, available: 8, total: 20 },
  { name: 'Emergency', occupied: 15, available: 15, total: 30 },
  { name: 'General', occupied: 45, available: 20, total: 65 },
];

const COLORS = ['#1D4ED8', '#10B981', '#F59E0B'];

const HospitalDashboard = () => {
  const { connected } = useSocket();
  const [hospital, setHospital] = useState(mockHospital);
  const [queue, setQueue] = useState(mockQueue);
  const [showModal, setShowModal] = useState(false);
  const [beds, setBeds] = useState({ icu_beds: 8, emergency_beds: 15, doctors_on_duty: 24, oxygen_units: 45 });
  const [newEmergencyAlert, setNewEmergencyAlert] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/hospitals/my-hospital');
        setHospital(res.data);
        setBeds({ 
          icu_beds: res.data.icu_beds_available, 
          emergency_beds: res.data.emergency_beds_available, 
          doctors_on_duty: res.data.doctors_on_duty,
          oxygen_units: res.data.oxygen_units_available
        });
      } catch { /* demo */ }
    };
    load();

    // Simulate incoming emergency alert
    const alertTimer = setTimeout(() => {
      setNewEmergencyAlert({
        id: 4,
        type: 'accident',
        severity: 'critical',
        user_name: 'Emergency Alert',
        message: 'New critical emergency incoming'
      });
    }, 5000);

    return () => clearTimeout(alertTimer);
  }, []);

  const updateBeds = async () => {
    try {
      if (hospital.id) await api.put(`/hospitals/${hospital.id}/beds`, beds);
    } catch { /* demo */ }
    setHospital({ 
      ...hospital, 
      icu_beds_available: beds.icu_beds, 
      emergency_beds_available: beds.emergency_beds, 
      doctors_on_duty: beds.doctors_on_duty,
      oxygen_units_available: beds.oxygen_units
    });
    setShowModal(false);
  };

  const dismissAlert = () => {
    setNewEmergencyAlert(null);
  };

  const acceptPatient = (patientId) => {
    setQueue(prev => prev.map(p => 
      p.id === patientId ? { ...p, status: 'accepted' } : p
    ));
  };

  const icuOccupancy = Math.round(((mockHospital.total_icu - hospital.icu_beds_available) / mockHospital.total_icu) * 100);

  return (
    <DashboardLayout
      title={hospital.name}
      subtitle="Emergency Department Command Center"
      actions={
        <div className="flex items-center gap-2">
          <Badge variant={connected ? 'success' : 'emergency'} pulse={!connected}>
            {connected ? 'System Online' : 'System Offline'}
          </Badge>
        </div>
      }
    >
      {/* Emergency Alert Banner */}
      <AnimatePresence>
        {newEmergencyAlert && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="mb-6"
          >
            <Card emergency className="border-l-4 border-l-emergency">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emergency-500 rounded-xl flex items-center justify-center animate-pulse">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-emergency-600 dark:text-emergency-400">
                      {newEmergencyAlert.message}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {newEmergencyAlert.type.replace(/_/g, ' ')} · Critical
                    </p>
                  </div>
                </div>
                <Button variant="emergency" size="sm" onClick={dismissAlert}>
                  View Details
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Cards with Count Animation */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <EmergencyStatsCard
          title="ICU Beds"
          value={hospital.icu_beds_available}
          change={-5}
          icon={Bed}
          color="medical"
        />
        <EmergencyStatsCard
          title="Emergency Beds"
          value={hospital.emergency_beds_available}
          change={-8}
          icon={Activity}
          color="success"
        />
        <EmergencyStatsCard
          title="Doctors on Duty"
          value={hospital.doctors_on_duty}
          change={2}
          icon={Users}
          color="warning"
        />
        <EmergencyStatsCard
          title="Oxygen Units"
          value={hospital.oxygen_units_available}
          change={-3}
          icon={Zap}
          color="medical"
        />
        <EmergencyStatsCard
          title="Incoming"
          value={queue.length}
          change={1}
          icon={AlertTriangle}
          color="emergency"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Bed Occupancy */}
        <Card className="lg:col-span-1 hover:shadow-elevated transition-shadow">
          <CardHeader>
            <CardTitle>Bed Occupancy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-600 dark:text-slate-300">ICU Occupancy</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-white">{icuOccupancy}%</span>
                </div>
                <Progress value={icuOccupancy} className="h-2" />
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie 
                    data={bedData} 
                    dataKey="occupied" 
                    nameKey="name" 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={40} 
                    outerRadius={70}
                    animationBegin={0}
                    animationDuration={1000}
                  >
                    {bedData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <Button variant="medical" size="sm" className="w-full" onClick={() => setShowModal(true)}>
                Update Availability
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analytics Chart */}
        <Card className="lg:col-span-2 hover:shadow-elevated transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Weekly Admissions</CardTitle>
              <Badge variant="medical">+12% vs last week</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={[
                { d: 'Mon', v: 12 }, { d: 'Tue', v: 19 }, { d: 'Wed', v: 15 }, 
                { d: 'Thu', v: 22 }, { d: 'Fri', v: 18 }, { d: 'Sat', v: 25 }, { d: 'Sun', v: 14 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="d" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip />
                <Bar dataKey="v" fill="#1D4ED8" radius={[8, 8, 0, 0]} animationDuration={1000} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Patient Queue with Animations */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Incoming Patient Queue</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="emergency" pulse>{queue.length} Active</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <AnimatePresence>
              {queue.map((p, index) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    'p-4 rounded-2xl border transition-all hover:shadow-elevated hover:-translate-y-0.5',
                    p.severity === 'critical' 
                      ? 'bg-emergency-50 dark:bg-emergency/10 border-emergency-200 dark:border-emergency-800' 
                      : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-700'
                  )}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        'w-12 h-12 rounded-xl flex items-center justify-center',
                        p.severity === 'critical' ? 'bg-emergency-500' : 'bg-warning-500'
                      )}>
                        {p.severity === 'critical' ? (
                          <HeartPulse className="w-6 h-6 text-white animate-pulse" />
                        ) : (
                          <Activity className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-slate-800 dark:text-white capitalize">
                            {p.type.replace(/_/g, ' ')}
                          </p>
                          <Badge variant={p.severity === 'critical' ? 'emergency' : 'warning'} pulse={p.severity === 'critical'}>
                            {p.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                          {p.user_name} · {p.blood_group}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                          {p.vehicle_number && (
                            <span className="flex items-center gap-1">
                              <span className="text-lg">🚑</span> {p.vehicle_number}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> ETA: {p.eta}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={p.status} />
                      {p.status !== 'accepted' && (
                        <Button 
                          size="sm" 
                          variant="success"
                          onClick={() => acceptPatient(p.id)}
                        >
                          <Check className="w-4 h-4 mr-1" /> Accept
                        </Button>
                      )}
                      <Button size="sm" variant="ghost">
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>

      {/* Update Availability Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Update Resource Availability">
        <div className="space-y-4">
          <Input 
            label="ICU Beds Available" 
            type="number" 
            value={beds.icu_beds} 
            onChange={(e) => setBeds({ ...beds, icu_beds: +e.target.value })} 
          />
          <Input 
            label="Emergency Beds Available" 
            type="number" 
            value={beds.emergency_beds} 
            onChange={(e) => setBeds({ ...beds, emergency_beds: +e.target.value })} 
          />
          <Input 
            label="Doctors on Duty" 
            type="number" 
            value={beds.doctors_on_duty} 
            onChange={(e) => setBeds({ ...beds, doctors_on_duty: +e.target.value })} 
          />
          <Input 
            label="Oxygen Units Available" 
            type="number" 
            value={beds.oxygen_units} 
            onChange={(e) => setBeds({ ...beds, oxygen_units: +e.target.value })} 
          />
          <div className="flex gap-3">
            <Button variant="secondary" className="flex-1" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="medical" className="flex-1" onClick={updateBeds}>
              Update
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default HospitalDashboard;
