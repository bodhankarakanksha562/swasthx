import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Droplet, AlertTriangle, Pill, Shield, Phone, FileText, QrCode, ChevronRight, Edit } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { mockMedicalProfile } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

const MedicalProfile = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const profile = { ...mockMedicalProfile, name: user?.full_name || mockMedicalProfile.name };

  const sections = [
    { icon: AlertTriangle, title: 'Allergies', items: profile.allergies, color: 'text-emergency' },
    { icon: Pill, title: 'Medical Conditions', items: profile.conditions, color: 'text-warning' },
    { icon: Pill, title: 'Medications', items: profile.medications, color: 'text-primary' },
  ];

  return (
    <DashboardLayout title="Medical Profile" subtitle="Your health information for responders">
      {/* Profile header */}
      <Card className="mb-6 overflow-hidden">
        <div className="h-24 gradient-primary" />
        <CardContent className="relative pt-0">
          <div className="flex items-end gap-4 -mt-12">
            <div className="w-24 h-24 rounded-3xl bg-white dark:bg-slate-700 border-4 border-white dark:border-slate-800 shadow-elevated flex items-center justify-center">
              <User className="w-10 h-10 text-primary" />
            </div>
            <div className="pb-2 flex-1">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">{profile.name}</h2>
              <p className="text-slate-500 text-sm">Age {profile.age}</p>
            </div>
            <Badge variant="emergency" className="text-base px-4 py-2 mb-2">
              <Droplet className="w-4 h-4 mr-1" /> {profile.bloodGroup}
            </Badge>
          </div>
          <Button variant="outline" size="sm" className="mt-4">
            <Edit className="w-4 h-4" /> Edit Profile
          </Button>
        </CardContent>
      </Card>

      {/* Health sections */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {sections.map(({ icon: Icon, title, items, color }) => (
          <Card key={title}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Icon className={`w-5 h-5 ${color}`} />
                <h3 className="font-semibold text-slate-800 dark:text-white">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Badge key={item} variant="default">{item}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Insurance */}
      <Card className="mb-6">
        <CardHeader><CardTitle className="flex items-center gap-2"><Shield className="w-5 h-5 text-primary" /> Insurance</CardTitle></CardHeader>
        <CardContent>
          <p className="font-semibold">{profile.insurance.provider}</p>
          <p className="text-sm text-slate-500">Policy: {profile.insurance.policy}</p>
        </CardContent>
      </Card>

      {/* Emergency contacts */}
      <Card className="mb-6">
        <CardHeader><CardTitle className="flex items-center gap-2"><Phone className="w-5 h-5 text-success" /> Emergency Contacts</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {profile.emergencyContacts.map((c) => (
            <div key={c.phone} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50">
              <div>
                <p className="font-semibold text-slate-800 dark:text-white">{c.name}</p>
                <p className="text-sm text-slate-500">{c.relation}</p>
              </div>
              <a href={`tel:${c.phone}`} className="text-primary font-semibold text-sm">{c.phone}</a>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Documents & QR */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card hover onClick={() => navigate('/citizen/qr')}>
          <CardContent className="flex items-center gap-4 pt-6">
            <QrCode className="w-10 h-10 text-primary" />
            <div className="flex-1">
              <p className="font-bold">QR Medical ID</p>
              <p className="text-sm text-slate-500">Download & share with responders</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <FileText className="w-10 h-10 text-warning" />
            <div className="flex-1">
              <p className="font-bold">Medical Documents</p>
              <p className="text-sm text-slate-500">3 documents uploaded</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default MedicalProfile;
