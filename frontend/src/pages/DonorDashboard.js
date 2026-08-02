import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplet, MapPin, Clock, CheckCircle, Calendar, Power, 
  Filter, Search, Navigation, Heart, AlertTriangle, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { cn } from '../utils/cn';

const mockRequests = [
  { id: 1, blood_group: 'O+', urgency: 'critical', hospital_name: 'City General Hospital', hospital_address: '1.2 km away', units_needed: 2, distance: 1.2, created_at: new Date().toISOString(), matching: true },
  { id: 2, blood_group: 'O+', urgency: 'urgent', hospital_name: 'St. Mary Medical Center', hospital_address: '3.5 km away', units_needed: 1, distance: 3.5, created_at: new Date().toISOString(), matching: true },
  { id: 3, blood_group: 'A+', urgency: 'critical', hospital_name: 'Regional Hospital', hospital_address: '5.8 km away', units_needed: 3, distance: 5.8, created_at: new Date().toISOString(), matching: false },
];

const mockDonations = [
  { id: 1, hospital_name: 'City General Hospital', blood_group: 'O+', urgency: 'urgent', status: 'completed', created_at: '2025-10-15', units: 1 },
  { id: 2, hospital_name: 'Regional Blood Bank', blood_group: 'O+', urgency: 'normal', status: 'accepted', created_at: '2025-09-01', units: 1 },
  { id: 3, hospital_name: 'St. Mary Medical', blood_group: 'O+', urgency: 'critical', status: 'completed', created_at: '2025-07-20', units: 2 },
];

const bloodGroups = ['All', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

const DonorDashboard = () => {
  const { user } = useAuth();
  const { connected } = useSocket();
  const [available, setAvailable] = useState(true);
  const [requests, setRequests] = useState(mockRequests);
  const [donations, setDonations] = useState(mockDonations);
  const [loading, setLoading] = useState(false);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All');
  const [maxDistance, setMaxDistance] = useState(10);
  const [showEmergencyBanner, setShowEmergencyBanner] = useState(true);
  const [acceptedRequest, setAcceptedRequest] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [reqRes, donRes] = await Promise.all([api.get('/blood/requests'), api.get('/blood/my-donations')]);
        setRequests(reqRes.data.filter((r) => r.blood_group === user?.blood_group));
        setDonations(donRes.data);
      } catch { /* demo */ }
    };
    load();

    // Show emergency banner after 2 seconds
    const bannerTimer = setTimeout(() => setShowEmergencyBanner(true), 2000);
    return () => clearTimeout(bannerTimer);
  }, [user]);

  const acceptRequest = async (id) => {
    setLoading(true);
    try { await api.post(`/blood/requests/${id}/accept`); } catch { /* demo */ }
    
    const request = requests.find(r => r.id === id);
    setAcceptedRequest(request);
    setRequests(requests.filter((r) => r.id !== id));
    setLoading(false);

    // Clear accepted request after 3 seconds
    setTimeout(() => setAcceptedRequest(null), 3000);
  };

  const urgencyVariant = { normal: 'success', urgent: 'warning', critical: 'emergency' };

  const filteredRequests = requests.filter(r => {
    const bloodMatch = selectedBloodGroup === 'All' || r.blood_group === selectedBloodGroup;
    const distanceMatch = r.distance <= maxDistance;
    return bloodMatch && distanceMatch;
  });

  return (
    <DashboardLayout
      title="Blood Donor"
      subtitle="Save lives through donation"
      actions={
        <button
          onClick={() => setAvailable(!available)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-2xl font-semibold text-sm transition-all',
            available ? 'bg-success-50 text-success dark:bg-success/20 dark:text-success-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
          )}
        >
          <Power className="w-4 h-4" />
          {available ? 'Available' : 'Unavailable'}
        </button>
      }
    >
      {/* Emergency Request Banner */}
      <AnimatePresence>
        {showEmergencyBanner && requests.some(r => r.urgency === 'critical') && (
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
                      Critical Blood Request Nearby
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {requests.filter(r => r.urgency === 'critical').length} critical requests need your help
                    </p>
                  </div>
                </div>
                <Button variant="emergency" size="sm" onClick={() => setShowEmergencyBanner(false)}>
                  Dismiss
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-6"
      >
        <Card className="overflow-hidden">
          <div className="gradient-emergency p-6 flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Welcome back</p>
              <h2 className="text-emergency-3xl font-bold text-white">{user?.full_name || 'Donor'}</h2>
            </div>
            <div className="relative w-20 h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <Droplet className="w-10 h-10 text-white" />
              <span className="absolute text-2xl font-bold text-white mt-14">{user?.blood_group || 'O+'}</span>
            </div>
          </div>
          <CardContent className="grid grid-cols-3 gap-4 py-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-800 dark:text-white">{donations.length}</p>
              <p className="text-sm text-slate-500">Donations</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-success">Eligible</p>
              <p className="text-sm text-slate-500">Status</p>
            </div>
            <div className="text-center flex flex-col items-center">
              <Calendar className="w-6 h-6 text-medical mb-2" />
              <p className="text-sm font-semibold text-slate-800 dark:text-white">Jul 15, 2026</p>
              <p className="text-sm text-slate-500">Next eligible</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2 block">Blood Group</label>
              <div className="flex flex-wrap gap-2">
                {bloodGroups.map(group => (
                  <button
                    key={group}
                    onClick={() => setSelectedBloodGroup(group)}
                    className={cn(
                      'px-3 py-1.5 rounded-xl text-sm font-medium transition-all',
                      selectedBloodGroup === group
                        ? 'bg-medical-500 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                    )}
                  >
                    {group}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2 block">Max Distance: {maxDistance} km</label>
              <input
                type="range"
                min="1"
                max="20"
                value={maxDistance}
                onChange={(e) => setMaxDistance(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-medical-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Urgent Requests */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-emergency-500" />
              Urgent Requests
              <Badge variant="emergency" pulse>{filteredRequests.length}</Badge>
            </CardTitle>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Filter className="w-4 h-4" />
              {filteredRequests.length} matches
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="text-center py-12">
              <Droplet className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No matching requests found</p>
              <p className="text-sm text-slate-400 mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            filteredRequests.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  'p-5 rounded-2xl border transition-all hover:shadow-elevated hover:-translate-y-0.5',
                  r.matching && r.urgency === 'critical'
                    ? 'bg-success-50 dark:bg-success/10 border-success-200 dark:border-success-800 shadow-lg'
                    : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-700'
                )}
              >
                <div className="flex justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="emergency" className="text-sm">
                      <Droplet className="w-3 h-3 mr-1" />
                      {r.blood_group}
                    </Badge>
                    <Badge variant={urgencyVariant[r.urgency]} pulse={r.urgency === 'critical'}>
                      {r.urgency}
                    </Badge>
                    {r.matching && (
                      <Badge variant="success" className="animate-pulse">
                        Perfect Match
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">{r.units_needed}</p>
                    <p className="text-xs text-slate-500">units needed</p>
                  </div>
                </div>
                <p className="font-semibold text-lg text-slate-800 dark:text-white">{r.hospital_name}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {r.hospital_address}
                  </span>
                  <span className="flex items-center gap-1">
                    <Navigation className="w-4 h-4" />
                    {r.distance} km
                  </span>
                </div>
                <div className="flex gap-3 mt-4">
                  <Button 
                    variant="success" 
                    className="flex-1 h-12"
                    loading={loading}
                    onClick={() => acceptRequest(r.id)}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Accept Request
                  </Button>
                  <Button variant="secondary" className="flex-1 h-12">
                    View Details
                  </Button>
                </div>
              </motion.div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Accept Confirmation */}
      <AnimatePresence>
        {acceptedRequest && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm"
          >
            <Card className="bg-white dark:bg-slate-800 p-6 max-w-sm mx-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-success-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Request Accepted!</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  You've accepted the request from {acceptedRequest.hospital_name}
                </p>
                <Button variant="medical" className="w-full" onClick={() => setAcceptedRequest(null)}>
                  Got it
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Donation History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-medical-500" />
            Donation History
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {donations.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-medical-50 dark:bg-medical/10 rounded-xl flex items-center justify-center">
                  <Droplet className="w-5 h-5 text-medical-500" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-white">{d.hospital_name}</p>
                  <p className="text-sm text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(d.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant={d.status === 'completed' ? 'success' : 'medical'}>
                  {d.status}
                </Badge>
                <p className="text-xs text-slate-500 mt-1">{d.units} unit{d.units > 1 ? 's' : ''}</p>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default DonorDashboard;
