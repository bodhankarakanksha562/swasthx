import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Shield, Heart, MapPin, Clock } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

const AuthLayout = ({ children, title, subtitle }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex">
      {/* Illustration panel - hidden on mobile */}
      <div className="hidden lg:flex lg:w-1/2 gradient-auth relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-300 rounded-full blur-3xl" />
        </div>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-white max-w-lg"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <Activity className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">SwasthX</h1>
              <p className="text-white/80 text-sm">Emergency Response Platform</p>
            </div>
          </div>
          <h2 className="text-4xl font-bold leading-tight mb-6">
            Every second counts.<br />Help is one tap away.
          </h2>
          <p className="text-white/80 text-lg mb-10">
            Connect with ambulances, hospitals, and blood donors in real-time during emergencies.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Shield, label: 'Secure & Private' },
              { icon: MapPin, label: 'GPS Tracking' },
              { icon: Heart, label: 'Life-Saving' },
              { icon: Clock, label: '24/7 Response' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-2xl p-4">
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 min-h-screen">
        <div className="flex justify-between items-center p-6">
          <Link to="/login" className="lg:hidden flex items-center gap-2">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-800 dark:text-white">SwasthX</span>
          </Link>
          <button
            onClick={toggleTheme}
            className="p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-card border border-slate-100 dark:border-slate-700 ml-auto"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-warning" /> : <Moon className="w-5 h-5 text-primary" />}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            {(title || subtitle) && (
              <div className="mb-8 text-center lg:text-left">
                {title && <h2 className="text-3xl font-bold text-slate-800 dark:text-white">{title}</h2>}
                {subtitle && <p className="text-slate-500 mt-2">{subtitle}</p>}
              </div>
            )}
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-elevated p-8 border border-slate-100 dark:border-slate-700">
              {children}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
