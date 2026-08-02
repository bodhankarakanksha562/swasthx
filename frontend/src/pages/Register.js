import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Phone, AlertCircle, Activity, HeartPulse, Building, Droplet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/layout/AuthLayout';
import { Input, Select } from '../components/ui/Input';
import Button from '../components/ui/Button';
import { cn } from '../utils/cn';

const roles = [
  { value: 'citizen', label: 'Citizen', icon: Activity, desc: 'Request emergency help' },
  { value: 'ambulance_driver', label: 'Ambulance Driver', icon: HeartPulse, desc: 'Respond to emergencies' },
  { value: 'hospital', label: 'Hospital', icon: Building, desc: 'Manage beds & patients' },
  { value: 'blood_donor', label: 'Blood Donor', icon: Droplet, desc: 'Save lives through donation' },
];

const Register = () => {
  const [formData, setFormData] = useState({
    email: '', password: '', full_name: '', phone: '', role: 'citizen', blood_group: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({
        email: formData.email,
        password: formData.password,
        full_name: formData.full_name,
        role: formData.role,
        phone: formData.phone || null,
        blood_group: formData.blood_group || null,
      });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Join the SwasthX network">
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emergency-50 dark:bg-emergency/10 border border-emergency/20 rounded-2xl p-4 mb-6 flex items-center gap-3"
        >
          <AlertCircle className="w-5 h-5 text-emergency shrink-0" />
          <span className="text-emergency text-sm">{error}</span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input label="Full Name" name="full_name" icon={User} value={formData.full_name} onChange={handleChange} placeholder="John Doe" required />
        <Input label="Email" name="email" type="email" icon={Mail} value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
        <Input label="Phone (Optional)" name="phone" type="tel" icon={Phone} value={formData.phone} onChange={handleChange} placeholder="+1 234 567 8900" />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Select Role</label>
          <div className="grid grid-cols-2 gap-2">
            {roles.map(({ value, label, icon: Icon, desc }) => (
              <button
                key={value}
                type="button"
                onClick={() => setFormData({ ...formData, role: value })}
                className={cn(
                  'p-3 rounded-2xl border-2 text-left transition-all',
                  formData.role === value
                    ? 'border-primary bg-primary-50 dark:bg-primary/10'
                    : 'border-slate-200 dark:border-slate-600 hover:border-slate-300'
                )}
              >
                <Icon className={cn('w-5 h-5 mb-1', formData.role === value ? 'text-primary' : 'text-slate-400')} />
                <p className="text-sm font-semibold text-slate-800 dark:text-white">{label}</p>
                <p className="text-[10px] text-slate-500">{desc}</p>
              </button>
            ))}
          </div>
        </div>

        <Select label="Blood Group (Optional)" name="blood_group" value={formData.blood_group} onChange={handleChange}>
          <option value="">Select Blood Group</option>
          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
            <option key={bg} value={bg}>{bg}</option>
          ))}
        </Select>

        <Input label="Password" name="password" type="password" icon={Lock} value={formData.password} onChange={handleChange} placeholder="Min 6 characters" required minLength={6} />

        <Button type="submit" loading={loading} className="w-full" size="lg">Create Account</Button>
      </form>

      <p className="text-center mt-6 text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="text-primary font-semibold hover:underline">Sign In</Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
