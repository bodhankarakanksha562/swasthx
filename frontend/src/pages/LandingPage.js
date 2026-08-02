import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Activity, Menu, X, ArrowRight, Shield, Zap, Heart, 
  Users, Phone, MapPin, ChevronRight, CheckCircle
} from 'lucide-react';
import Button from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();

  // Background images for slideshow - diverse emergency medical scenarios
  const backgroundImages = [
    'https://images.unsplash.com/photo-1587745416684-47953f16f02f?w=1920&q=80', // Ambulance vehicle
    'https://images.unsplash.com/photo-1615461065929-4f8ffed6ca40?w=1920&q=80', // Blood donation
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1920&q=80', // Medical emergency team
    'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1920&q=80', // Hospital emergency room
    'https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?w=1920&q=80', // Paramedic responding
    'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=1920&q=80', // Emergency medical care
  ];

  // Preload images to prevent white flash
  useEffect(() => {
    backgroundImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-change background image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const features = [
    {
      icon: Zap,
      title: 'Instant Emergency Response',
      description: 'Connect with ambulances and hospitals in seconds during critical moments.'
    },
    {
      icon: MapPin,
      title: 'Real-Time Tracking',
      description: 'Track ambulance location and get live updates on response times.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your medical data is encrypted and protected with enterprise-grade security.'
    },
    {
      icon: Heart,
      title: 'AI-Powered Assistance',
      description: 'Get instant first-aid guidance and emergency protocols from our AI assistant.'
    },
    {
      icon: Phone,
      title: '24/7 Support',
      description: 'Round-the-clock emergency support and coordination with medical teams.'
    },
    {
      icon: Users,
      title: 'Family Alerts',
      description: 'Automatically notify emergency contacts when you need help.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-medical-50 dark:from-slate-900 dark:via-slate-800 dark:to-medical-900 relative overflow-hidden">
      {/* Animated Background Slideshow */}
      <div className="fixed inset-0 z-0">
        {backgroundImages.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          >
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/85 to-medical-900/90" />
          </motion.div>
        ))}

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Content overlay - with higher z-index */}
      <div className="relative z-10">{/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Logo size="md" showText={true} variant="default" />

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-white/90 hover:text-white transition-colors font-medium">
                Home
              </a>
              <a href="#about" className="text-white/90 hover:text-white transition-colors font-medium">
                About
              </a>
              <a href="#features" className="text-white/90 hover:text-white transition-colors font-medium">
                Features
              </a>
              <a href="#contact" className="text-white/90 hover:text-white transition-colors font-medium">
                Contact
              </a>
              <Link to="/login">
                <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                  Sign In
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-white/10"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden border-t border-white/10 bg-slate-900/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-3">
              <a href="#home" className="block py-2 text-white/90 hover:text-white">
                Home
              </a>
              <a href="#about" className="block py-2 text-white/90 hover:text-white">
                About
              </a>
              <a href="#features" className="block py-2 text-white/90 hover:text-white">
                Features
              </a>
              <a href="#contact" className="block py-2 text-white/90 hover:text-white">
                Contact
              </a>
              <Link to="/login">
                <Button variant="outline" size="sm" className="w-full border-white/20 text-white hover:bg-white/10">
                  Sign In
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-medical-50 dark:bg-medical-900/30 rounded-full mb-6">
                <div className="w-2 h-2 bg-medical-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-medical-700 dark:text-medical-300">
                  Saving Lives, One Emergency at a Time
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
                Emergency Care
                <span className="block text-white drop-shadow-2xl">
                  When Seconds Count
                </span>
              </h1>

              <p className="text-xl text-white/90 mb-8 leading-relaxed drop-shadow-lg">
                SwasthX connects you with emergency medical services instantly. 
                Get ambulances, hospitals, and AI-powered first aid at your fingertips.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="emergency"
                  size="lg"
                  onClick={() => navigate('/register')}
                  className="group"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                >
                  Learn More
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20">
                <div>
                  <p className="text-3xl font-bold text-white drop-shadow-lg">10K+</p>
                  <p className="text-sm text-white/80">Lives Saved</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white drop-shadow-lg">24/7</p>
                  <p className="text-sm text-white/80">Support</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white drop-shadow-lg">3 min</p>
                  <p className="text-sm text-white/80">Avg Response</p>
                </div>
              </div>
            </motion.div>

            {/* Right Image/Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-medical-100 to-emergency-100 dark:from-medical-900/20 dark:to-emergency-900/20">
                {/* Animated Pulse Effect */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-medical-500/20 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      className="absolute inset-0 bg-emergency-500/20 rounded-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-emergency-500 to-medical-500 rounded-full flex items-center justify-center shadow-2xl">
                        <Activity className="w-16 h-16 text-white animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Cards */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-8 right-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-4 max-w-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-success-100 dark:bg-success-900/30 rounded-xl flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-success-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white text-sm">Ambulance Dispatched</p>
                      <p className="text-xs text-slate-500">ETA: 3 minutes</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-8 left-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-medical-100 dark:bg-medical-900/30 rounded-xl flex items-center justify-center">
                      <Heart className="w-6 h-6 text-medical-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white text-sm">AI Assistant</p>
                      <p className="text-xs text-slate-500">Ready to help</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              About SwasthX
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              We're revolutionizing emergency medical response with cutting-edge technology, 
              connecting patients with life-saving care faster than ever before.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                Our Mission
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Every second counts during a medical emergency. SwasthX bridges the gap between 
                crisis and care, ensuring that help arrives when you need it most. Our platform 
                integrates ambulance services, hospitals, blood banks, and emergency contacts into 
                one seamless system.
              </p>
              <ul className="space-y-3">
                {['Instant emergency alerts', 'Real-time ambulance tracking', 'AI-powered first aid', 'Hospital coordination'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success-600 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'Response Time', value: '< 3 min', color: 'emergency' },
                { label: 'Success Rate', value: '98%', color: 'success' },
                { label: 'Active Users', value: '50K+', color: 'medical' },
                { label: 'Partner Hospitals', value: '200+', color: 'warning' }
              ].map((stat) => (
                <div key={stat.label} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6">
                  <p className={`text-3xl font-bold text-${stat.color}-600 mb-2`}>{stat.value}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Everything you need for emergency medical response in one integrated platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-medical-100 to-emergency-100 dark:from-medical-900/30 dark:to-emergency-900/30 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-medical-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Join thousands of users who trust SwasthX for emergency medical response
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="emergency"
                size="lg"
                onClick={() => navigate('/register')}
                className="group"
              >
                Create Account
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/login')}
              >
                Sign In
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Logo size="md" showText={true} variant="default" />
              <p className="text-slate-400 max-w-md mt-4">
                Emergency medical response platform connecting patients with life-saving care.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Emergency: 911</li>
                <li>Support: support@swasthx.com</li>
                <li>24/7 Helpline</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2024 SwasthX. All rights reserved. Saving lives, one emergency at a time.</p>
          </div>
        </div>
      </footer>
      
      </div> {/* End of content overlay */}
    </div>
  );
};

export default LandingPage;
