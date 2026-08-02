import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Printer, Droplet, AlertTriangle, Phone, 
  User, Calendar, Heart, ChevronDown, ChevronUp, Shield, CheckCircle, 
  Share2, Copy, ScanLine } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { mockMedicalProfile } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';

const QRMedicalID = () => {
  const { user } = useAuth();
  const [isFlipped, setIsFlipped] = useState(false);
  const [expandedContact, setExpandedContact] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isScanning, setIsScanning] = useState(true);

  const qrData = JSON.stringify({
    id: user?.id || 'SWX-001',
    name: user?.full_name || mockMedicalProfile.name,
    bloodGroup: mockMedicalProfile.bloodGroup,
    allergies: mockMedicalProfile.allergies,
    conditions: mockMedicalProfile.conditions,
    emergency: mockMedicalProfile.emergencyContacts[0],
    dob: mockMedicalProfile.dob,
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(qrData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'SwasthX Medical ID',
        text: `Medical ID for ${user?.full_name || mockMedicalProfile.name}`,
      });
    }
  };

  return (
    <DashboardLayout title="Medical ID Card" subtitle="Show this to first responders">
      <div className="max-w-md mx-auto">
        <motion.div
          className="relative"
          style={{ perspective: '1000px' }}
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front Side - QR Card */}
            <Card 
              className={cn(
                'overflow-hidden shadow-elevated',
                !isFlipped ? 'relative' : 'absolute opacity-0 pointer-events-none'
              )}
              style={!isFlipped ? {} : { transform: 'rotateY(180deg)' }}
            >
              <div className="gradient-emergency p-6 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative">
                  <Shield className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <p className="text-sm opacity-80">SwasthX Medical ID</p>
                  <h2 className="text-2xl font-bold mt-1">{user?.full_name || mockMedicalProfile.name}</h2>
                  <Badge variant="success" className="mt-2 bg-white/20 text-white border-white/30">
                    Verified
                  </Badge>
                </div>
              </div>
              
              <CardContent className="text-center pt-8 pb-8 bg-white dark:bg-slate-800">
                {/* QR Code with Scanning Animation */}
                <div className="relative inline-block mb-6">
                  <div className="p-4 bg-white rounded-2xl shadow-card border-2 border-slate-100 dark:border-slate-700">
                    <QRCodeSVG value={qrData} size={180} level="H" />
                  </div>
                  <AnimatePresence>
                    {isScanning && (
                      <motion.div
                        initial={{ top: 0 }}
                        animate={{ top: '100%' }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="absolute left-0 right-0 h-1 bg-emergency-500/50 blur-sm"
                        style={{ height: '2px' }}
                      />
                    )}
                  </AnimatePresence>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <ScanLine className="w-6 h-6 text-emergency-500 animate-pulse" />
                  </div>
                </div>

                {/* Blood Group Badge */}
                <div className="flex justify-center gap-4 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 bg-emergency-50 dark:bg-emergency/10 rounded-2xl border-2 border-emergency-200 dark:border-emergency-800"
                  >
                    <Droplet className="w-6 h-6 text-emergency-500" />
                    <span className="text-2xl font-bold text-emergency-600 dark:text-emergency-400">
                      {mockMedicalProfile.bloodGroup}
                    </span>
                  </motion.div>
                </div>

                {/* Quick Info */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                    <User className="w-4 h-4 text-medical-500 mx-auto mb-1" />
                    <p className="text-xs text-slate-500">Age</p>
                    <p className="font-bold text-slate-800 dark:text-white">28</p>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                    <Calendar className="w-4 h-4 text-medical-500 mx-auto mb-1" />
                    <p className="text-xs text-slate-500">DOB</p>
                    <p className="font-bold text-slate-800 dark:text-white">{mockMedicalProfile.dob}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mb-4">
                  <Button 
                    variant="medical" 
                    className="flex-1"
                    onClick={() => setIsFlipped(true)}
                  >
                    View Details
                  </Button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCopy}
                    className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors relative"
                  >
                    <Copy className="w-5 h-5" />
                    <AnimatePresence>
                      {showSuccess && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="absolute -top-1 -right-1 w-4 h-4 bg-success-500 rounded-full flex items-center justify-center"
                        >
                          <CheckCircle className="w-3 h-3 text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleShare}
                    className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Printer className="w-4 h-4 mr-2" />
                    Print
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Back Side - Medical Details */}
            <Card 
              className={cn(
                'overflow-hidden shadow-elevated',
                isFlipped ? 'relative' : 'absolute opacity-0 pointer-events-none'
              )}
              style={isFlipped ? {} : { transform: 'rotateY(180deg)' }}
            >
              <div className="bg-medical-500 p-6 text-center text-white">
                <Heart className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm opacity-80">Medical Information</p>
                <h2 className="text-xl font-bold mt-1">{user?.full_name || mockMedicalProfile.name}</h2>
              </div>
              
              <CardContent className="p-6 bg-white dark:bg-slate-800">
                {/* Allergies */}
                <div className="mb-4 p-4 bg-emergency-50 dark:bg-emergency/10 rounded-xl border border-emergency-200 dark:border-emergency-800">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-emergency-500" />
                    <p className="font-bold text-emergency-700 dark:text-emergency-400">Allergies</p>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {mockMedicalProfile.allergies.join(', ') || 'None reported'}
                  </p>
                </div>

                {/* Medical Conditions */}
                <div className="mb-4 p-4 bg-warning-50 dark:bg-warning/10 rounded-xl border border-warning-200 dark:border-warning-800">
                  <p className="font-bold text-warning-700 dark:text-warning-400 mb-2">Conditions</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {mockMedicalProfile.conditions.join(', ') || 'None reported'}
                  </p>
                </div>

                {/* Emergency Contacts */}
                <div className="space-y-2">
                  <p className="font-bold text-slate-800 dark:text-white mb-2">Emergency Contacts</p>
                  {mockMedicalProfile.emergencyContacts.map((contact, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => setExpandedContact(expandedContact === index ? null : index)}
                        className="w-full p-3 flex items-center justify-between bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-medical-500" />
                          <span className="font-medium text-slate-800 dark:text-white">{contact.name}</span>
                        </div>
                        {expandedContact === index ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                      <AnimatePresence>
                        {expandedContact === index && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            className="p-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700"
                          >
                            <p className="text-sm text-slate-600 dark:text-slate-300">{contact.phone}</p>
                            <p className="text-xs text-slate-500 mt-1">{contact.relationship}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>

                {/* Back Button */}
                <Button 
                  variant="medical" 
                  className="w-full mt-6"
                  onClick={() => setIsFlipped(false)}
                >
                  Back to QR
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Instructions */}
        <Card className="mt-6">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-medical-500 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-white text-sm">How to use</p>
                <p className="text-xs text-slate-500 mt-1">
                  Show this QR code to first responders or hospital staff. They can scan it to instantly access your medical information and emergency contacts.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default QRMedicalID;
