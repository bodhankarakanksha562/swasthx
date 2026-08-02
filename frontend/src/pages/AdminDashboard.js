import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { 
  Shield, LogOut, Users, Activity, Building, HeartPulse,
  Droplet, AlertTriangle, Zap, Clock, 
  MoreVertical, Search, Filter 
} from 'lucide-react';
import { cn } from '../utils/cn';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [activeEmergencies, setActiveEmergencies] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [systemStats, setSystemStats] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAnalytics();
    fetchActiveEmergencies();
    fetchAllUsers();
    fetchSystemStats();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/admin/analytics');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const fetchActiveEmergencies = async () => {
    try {
      const response = await api.get('/admin/emergencies/active');
      setActiveEmergencies(response.data);
    } catch (error) {
      console.error('Error fetching emergencies:', error);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setAllUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchSystemStats = async () => {
    try {
      const response = await api.get('/admin/statistics');
      setSystemStats(response.data);
    } catch (error) {
      console.error('Error fetching system stats:', error);
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const getSeverityVariant = (severity) => {
    const variants = {
      'low': 'success',
      'medium': 'warning',
      'high': 'warning',
      'critical': 'emergency'
    };
    return variants[severity] || 'default';
  };

  const getRoleVariant = (role) => {
    const variants = {
      'citizen': 'primary',
      'ambulance_driver': 'success',
      'hospital': 'medical',
      'blood_donor': 'emergency',
      'admin': 'default'
    };
    return variants[role] || 'default';
  };

  const mockAnalytics = {
    totalUsers: 1247,
    totalEmergencies: 3842,
    activeEmergencies: 23,
    totalHospitals: 45,
    totalAmbulances: 128,
    totalDonors: 892,
    emergenciesBySeverity: [
      { severity: 'critical', count: 8 },
      { severity: 'high', count: 12 },
      { severity: 'medium', count: 45 },
      { severity: 'low', count: 67 }
    ],
    emergenciesByStatus: [
      { status: 'pending', count: 15 },
      { status: 'ambulance_assigned', count: 8 },
      { status: 'hospital_assigned', count: 5 },
      { status: 'completed', count: 3214 }
    ]
  };

  const mockSystemStats = {
    avgResponseTime: 420,
    emergenciesToday: 47,
    bloodRequestsToday: 23,
    availableAmbulances: 89
  };

  const mockEmergencies = [
    { id: 1, type: 'heart_attack', severity: 'critical', user_name: 'John Doe', status: 'ambulance_assigned', vehicle_number: 'AMB-2047', hospital_name: 'City General', created_at: new Date().toISOString() },
    { id: 2, type: 'accident', severity: 'high', user_name: 'Jane Smith', status: 'hospital_assigned', vehicle_number: 'AMB-3056', hospital_name: 'St. Mary Medical', created_at: new Date().toISOString() },
    { id: 3, type: 'stroke', severity: 'critical', user_name: 'Bob Johnson', status: 'pending', created_at: new Date().toISOString() },
  ];

  const mockUsers = [
    { id: 1, full_name: 'John Doe', email: 'john@example.com', role: 'citizen', blood_group: 'O+', created_at: '2025-01-15' },
    { id: 2, full_name: 'Jane Smith', email: 'jane@example.com', role: 'ambulance_driver', blood_group: 'A+', created_at: '2025-02-20' },
    { id: 3, full_name: 'Dr. Wilson', email: 'wilson@hospital.com', role: 'hospital', blood_group: 'AB+', created_at: '2025-01-10' },
    { id: 4, full_name: 'Mike Brown', email: 'mike@example.com', role: 'blood_donor', blood_group: 'B-', created_at: '2025-03-05' },
  ];

  const stats = [
    { title: 'Total Users', value: mockAnalytics.totalUsers, icon: Users, color: 'medical', change: 12 },
    { title: 'Total Emergencies', value: mockAnalytics.totalEmergencies, icon: Activity, color: 'emergency', change: 8 },
    { title: 'Active Emergencies', value: mockAnalytics.activeEmergencies, icon: AlertTriangle, color: 'warning', change: 3 },
    { title: 'Hospitals', value: mockAnalytics.totalHospitals, icon: Building, color: 'medical', change: 2 },
    { title: 'Ambulances', value: mockAnalytics.totalAmbulances, icon: HeartPulse, color: 'success', change: 5 },
    { title: 'Blood Donors', value: mockAnalytics.totalDonors, icon: Droplet, color: 'emergency', change: 15 },
  ];

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="System Overview & Management"
      actions={
        <Button variant="secondary" onClick={handleLogout}>
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      }
    >
      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
        {['overview', 'emergencies', 'users'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2 rounded-xl font-medium text-sm transition-all whitespace-nowrap',
              activeTab === tab
                ? 'bg-medical-500 text-white shadow-md'
                : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600'
            )}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card hover>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', {
                        'bg-medical-50 dark:bg-medical/10': stat.color === 'medical',
                        'bg-emergency-50 dark:bg-emergency/10': stat.color === 'emergency',
                        'bg-success-50 dark:bg-success/10': stat.color === 'success',
                        'bg-warning-50 dark:bg-warning/10': stat.color === 'warning',
                      })}>
                        <stat.icon className={cn('w-5 h-5', {
                          'text-medical-500': stat.color === 'medical',
                          'text-emergency-500': stat.color === 'emergency',
                          'text-success-500': stat.color === 'success',
                          'text-warning-500': stat.color === 'warning',
                        })} />
                      </div>
                      <Badge variant={stat.change > 0 ? 'success' : 'warning'} className="text-xs">
                        {stat.change > 0 ? '+' : ''}{stat.change}%
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.title}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* System Statistics */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-medical-500" />
                Today's Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-medical-50 dark:bg-medical/10 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-medical-500" />
                    <p className="text-sm text-slate-600 dark:text-slate-300">Avg Response Time</p>
                  </div>
                  <p className="text-2xl font-bold text-medical-600 dark:text-medical-400">
                    {Math.round(mockSystemStats.avgResponseTime / 60)}m
                  </p>
                </div>
                <div className="p-4 bg-emergency-50 dark:bg-emergency/10 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-emergency-500" />
                    <p className="text-sm text-slate-600 dark:text-slate-300">Emergencies Today</p>
                  </div>
                  <p className="text-2xl font-bold text-emergency-600 dark:text-emergency-400">
                    {mockSystemStats.emergenciesToday}
                  </p>
                </div>
                <div className="p-4 bg-warning-50 dark:bg-warning/10 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplet className="w-4 h-4 text-warning-500" />
                    <p className="text-sm text-slate-600 dark:text-slate-300">Blood Requests</p>
                  </div>
                  <p className="text-2xl font-bold text-warning-600 dark:text-warning-400">
                    {mockSystemStats.bloodRequestsToday}
                  </p>
                </div>
                <div className="p-4 bg-success-50 dark:bg-success/10 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <HeartPulse className="w-4 h-4 text-success-500" />
                    <p className="text-sm text-slate-600 dark:text-slate-300">Available</p>
                  </div>
                  <p className="text-2xl font-bold text-success-600 dark:text-success-400">
                    {mockSystemStats.availableAmbulances}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Charts */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle>Emergencies by Severity</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAnalytics.emergenciesBySeverity.map((item) => (
                    <div key={item.severity} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                      <Badge variant={getSeverityVariant(item.severity)}>{item.severity.toUpperCase()}</Badge>
                      <span className="font-bold text-slate-800 dark:text-white">{item.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Emergencies by Status</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAnalytics.emergenciesByStatus.map((item) => (
                    <div key={item.status} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {item.status.replace(/_/g, ' ').toUpperCase()}
                      </span>
                      <span className="font-bold text-slate-800 dark:text-white">{item.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      )}

      {activeTab === 'emergencies' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-emergency-500" />
                  Active Emergencies
                  <Badge variant="emergency" pulse>{mockEmergencies.length}</Badge>
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {mockEmergencies.length === 0 ? (
                <div className="text-center py-12">
                  <AlertTriangle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No active emergencies</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {mockEmergencies.map((emergency, index) => (
                    <motion.div
                      key={emergency.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-elevated transition-all"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white">
                            {emergency.type.replace(/_/g, ' ').toUpperCase()}
                          </p>
                          <p className="text-sm text-slate-500">{emergency.user_name}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getSeverityVariant(emergency.severity)} pulse={emergency.severity === 'critical'}>
                            {emergency.severity}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div>
                          <p className="text-slate-500">Status</p>
                          <p className="font-semibold text-slate-800 dark:text-white">{emergency.status.replace(/_/g, ' ')}</p>
                        </div>
                        {emergency.vehicle_number && (
                          <div>
                            <p className="text-slate-500">Ambulance</p>
                            <p className="font-semibold text-slate-800 dark:text-white">{emergency.vehicle_number}</p>
                          </div>
                        )}
                        {emergency.hospital_name && (
                          <div>
                            <p className="text-slate-500">Hospital</p>
                            <p className="font-semibold text-slate-800 dark:text-white">{emergency.hospital_name}</p>
                          </div>
                        )}
                        <div>
                          <p className="text-slate-500">Created</p>
                          <p className="font-semibold text-slate-800 dark:text-white">{new Date(emergency.created_at).toLocaleString()}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {activeTab === 'users' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-medical-500" />
                  All Users
                  <Badge variant="medical">{mockUsers.length}</Badge>
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {mockUsers.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No users found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Name</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Email</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Role</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Blood Group</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Joined</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockUsers.map((user, index) => (
                        <motion.tr
                          key={user.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <td className="py-3 px-4 font-semibold text-slate-800 dark:text-white">{user.full_name}</td>
                          <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-300">{user.email}</td>
                          <td className="py-3 px-4">
                            <Badge variant={getRoleVariant(user.role)}>{user.role.replace(/_/g, ' ')}</Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="emergency">{user.blood_group || '-'}</Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-300">{new Date(user.created_at).toLocaleDateString()}</td>
                          <td className="py-3 px-4">
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </DashboardLayout>
  );
};

export default AdminDashboard;
