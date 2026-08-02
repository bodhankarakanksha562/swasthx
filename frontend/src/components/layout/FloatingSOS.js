import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

const FloatingSOS = () => (
  <Link to="/citizen/sos" className="lg:hidden fixed bottom-24 right-4 z-50">
    <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="w-16 h-16 gradient-emergency rounded-full shadow-glow-red flex items-center justify-center"
    >
      <AlertTriangle className="w-8 h-8 text-white" />
    </motion.div>
  </Link>
);

export default FloatingSOS;
