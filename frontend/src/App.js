import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SocketProvider } from './context/SocketContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import CitizenDashboard from './pages/CitizenDashboard';
import AmbulanceDashboard from './pages/AmbulanceDashboard';
import HospitalDashboard from './pages/HospitalDashboard';
import DonorDashboard from './pages/DonorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PrivateRoute from './components/PrivateRoute';

// Citizen sub-pages
import SOSActivation from './pages/citizen/SOSActivation';
import EmergencyTracking from './pages/citizen/EmergencyTracking';
import AmbulanceTracking from './pages/citizen/AmbulanceTracking';
import MedicalProfile from './pages/citizen/MedicalProfile';
import QRMedicalID from './pages/citizen/QRMedicalID';
import AIAssistant from './pages/citizen/AIAssistant';
import EmergencyHistory from './pages/citizen/EmergencyHistory';
import FamilyTracking from './pages/citizen/FamilyTracking';
import EmergencyChat from './pages/citizen/EmergencyChat';
import Notifications from './pages/citizen/Notifications';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SocketProvider>
          <Router>
            <div className="min-h-screen bg-gray-50">
              <Routes>
                {/* Landing Page - Public */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Citizen Routes */}
                <Route 
                  path="/citizen" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <CitizenDashboard />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/sos" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <SOSActivation />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/tracking" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <EmergencyTracking />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/ambulance" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <AmbulanceTracking />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/profile" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <MedicalProfile />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/qr" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <QRMedicalID />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/ai" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <AIAssistant />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/history" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <EmergencyHistory />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/family" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <FamilyTracking />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/chat" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <EmergencyChat />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/citizen/notifications" 
                  element={
                    <PrivateRoute allowedRoles={['citizen']}>
                      <Notifications />
                    </PrivateRoute>
                  } 
                />
                
                {/* Other Role Routes */}
                <Route 
                  path="/ambulance" 
                  element={
                    <PrivateRoute allowedRoles={['ambulance_driver']}>
                      <AmbulanceDashboard />
                    </PrivateRoute>
                  } 
                />
                
                <Route 
                  path="/hospital" 
                  element={
                    <PrivateRoute allowedRoles={['hospital']}>
                      <HospitalDashboard />
                    </PrivateRoute>
                  } 
                />
                
                <Route 
                  path="/donor" 
                  element={
                    <PrivateRoute allowedRoles={['blood_donor']}>
                      <DonorDashboard />
                    </PrivateRoute>
                  } 
                />
                
                <Route 
                  path="/admin" 
                  element={
                    <PrivateRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </PrivateRoute>
                  } 
                />
              </Routes>
            </div>
          </Router>
        </SocketProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
