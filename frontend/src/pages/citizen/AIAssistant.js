import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, Bot, Heart, Flame, Bug, Wind, Brain, Skull, 
  AlertTriangle, CheckCircle, Clock, ChevronRight, Zap, Activity } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ECGLoader, PulseLoader } from '../../components/ui/ECGLoader';
import { cn } from '../../utils/cn';

const emergencyTypes = [
  { id: 'cpr', label: 'CPR', icon: Heart, color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10' },
  { id: 'burns', label: 'Burns', icon: Flame, color: 'text-warning', bg: 'bg-warning-50 dark:bg-warning/10' },
  { id: 'snake_bite', label: 'Snake Bite', icon: Bug, color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10' },
  { id: 'choking', label: 'Choking', icon: Wind, color: 'text-warning', bg: 'bg-warning-50 dark:bg-warning/10' },
  { id: 'heart_attack', label: 'Heart Attack', icon: Activity, color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10' },
  { id: 'stroke', label: 'Stroke', icon: Brain, color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10' },
  { id: 'poisoning', label: 'Poisoning', icon: Skull, color: 'text-warning', bg: 'bg-warning-50 dark:bg-warning/10' },
  { id: 'unconscious', label: 'Unconscious', icon: Zap, color: 'text-emergency', bg: 'bg-emergency-50 dark:bg-emergency/10' },
];

const firstAidGuides = {
  cpr: {
    title: 'CPR - Cardiopulmonary Resuscitation',
    severity: 'critical',
    steps: [
      { title: 'Check Responsiveness', desc: 'Tap shoulders and shout "Are you okay?"', duration: '30 sec' },
      { title: 'Call Emergency', desc: 'Dial emergency services immediately if unresponsive', duration: '1 min' },
      { title: 'Check Breathing', desc: 'Look for chest rise, listen for breath sounds', duration: '10 sec' },
      { title: 'Start Compressions', desc: 'Hands center of chest, push hard and fast (100-120/min)', duration: '2 min' },
      { title: 'Rescue Breaths', desc: 'Tilt head, pinch nose, give 2 breaths after 30 compressions', duration: '30 sec' },
      { title: 'Continue Until Help Arrives', desc: 'Dont stop unless patient wakes or help takes over', duration: 'Continue' },
    ]
  },
  burns: {
    title: 'Burn Treatment',
    severity: 'high',
    steps: [
      { title: 'Cool the Burn', desc: 'Run cool (not cold) water for 10-20 minutes', duration: '20 min' },
      { title: 'Remove Clothing', desc: 'Remove clothing near burn, dont pull if stuck', duration: '2 min' },
      { title: 'Cover the Burn', desc: 'Use sterile non-stick dressing or clean cloth', duration: '1 min' },
      { title: 'Dont Apply Ice', desc: 'Never apply ice, butter, or ointments', duration: 'N/A' },
      { title: 'Seek Medical Help', desc: 'For severe burns, seek immediate medical attention', duration: 'ASAP' },
    ]
  },
  heart_attack: {
    title: 'Heart Attack Response',
    severity: 'critical',
    steps: [
      { title: 'Recognize Symptoms', desc: 'Chest pain, shortness of breath, cold sweat, nausea', duration: 'Immediate' },
      { title: 'Call Emergency', desc: 'Dial emergency services immediately', duration: '1 min' },
      { title: 'Sit and Rest', desc: 'Have person sit in comfortable position', duration: 'Continuous' },
      { title: 'Chew Aspirin', desc: 'If not allergic, chew one aspirin tablet', duration: '1 min' },
      { title: 'Monitor Vital Signs', desc: 'Watch for changes in consciousness or breathing', duration: 'Continuous' },
    ]
  }
};

const AIAssistant = () => {
  const [selectedEmergency, setSelectedEmergency] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      text: 'I am your AI Emergency Assistant. Select an emergency type below or describe your situation for immediate guidance.',
      type: 'greeting'
    },
  ]);

  const handleEmergencySelect = (emergency) => {
    setIsAnalyzing(true);
    setSelectedEmergency(emergency);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      setCurrentStep(0);
      const guide = firstAidGuides[emergency.id] || {
        title: `${emergency.label} Emergency`,
        severity: 'high',
        steps: [
          { title: 'Assess Situation', desc: 'Ensure safety for yourself and the victim', duration: '1 min' },
          { title: 'Call Emergency Services', desc: 'Dial emergency immediately', duration: '1 min' },
          { title: 'Provide Basic Care', desc: 'Follow standard first aid protocols', duration: 'Until help arrives' },
        ]
      };
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: `Analyzing ${emergency.label} situation...`,
        type: 'analysis'
      }, {
        role: 'assistant',
        text: `Here's your step-by-step guide for ${guide.title}:`,
        type: 'guide',
        guide: guide
      }]);
    }, 2000);
  };

  const nextStep = () => {
    if (selectedEmergency && firstAidGuides[selectedEmergency.id]) {
      const guide = firstAidGuides[selectedEmergency.id];
      if (currentStep < guide.steps.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: 'Based on your description, please select the most relevant emergency type above for detailed guidance, or call emergency services immediately if this is a life-threatening situation.',
        type: 'response'
      }]);
    }, 1000);
  };

  const currentGuide = selectedEmergency ? firstAidGuides[selectedEmergency.id] : null;

  return (
    <DashboardLayout title="AI Emergency Assistant" subtitle="Instant first-aid guidance">
      {/* Warning Banner */}
      <Card className="mb-6 border-l-4 border-l-warning bg-warning-50 dark:bg-warning/10">
        <CardContent className="p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-warning-500" />
          <div>
            <p className="font-semibold text-warning-700 dark:text-warning-400">Important Medical Disclaimer</p>
            <p className="text-sm text-warning-600 dark:text-warning-500">This AI provides guidance only. For life-threatening emergencies, call emergency services immediately.</p>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Type Selection */}
      {!selectedEmergency && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Select Emergency Type</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {emergencyTypes.map((type, index) => (
              <motion.button
                key={type.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleEmergencySelect(type)}
                className={cn(
                  'p-4 rounded-2xl border-2 transition-all',
                  'hover:shadow-elevated hover:-translate-y-0.5',
                  type.bg, type.color
                )}
              >
                <type.icon className={cn('w-6 h-6 mx-auto mb-2', type.color)} />
                <span className="text-sm font-semibold text-slate-800 dark:text-white">{type.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Analyzing Animation */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mb-6"
          >
            <Card>
              <CardContent className="p-8 text-center">
                <ECGLoader size="xl" color="medical" />
                <p className="mt-4 font-semibold text-slate-800 dark:text-white">Analyzing situation...</p>
                <p className="text-sm text-slate-500">Preparing emergency guidance</p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step-by-Step Guide */}
      <AnimatePresence>
        {selectedEmergency && currentGuide && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="border-l-4 border-l-emergency">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">{currentGuide.title}</h3>
                    <Badge variant={currentGuide.severity === 'critical' ? 'emergency' : 'warning'} pulse={currentGuide.severity === 'critical'}>
                      {currentGuide.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <button
                    onClick={() => setSelectedEmergency(null)}
                    className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <AlertTriangle className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                {/* Progress Steps */}
                <div className="space-y-3 mb-6">
                  {currentGuide.steps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={cn(
                        'p-4 rounded-xl border transition-all',
                        index === currentStep
                          ? 'bg-medical-50 dark:bg-medical/10 border-medical-300 dark:border-medical-700 shadow-md'
                          : index < currentStep
                          ? 'bg-success-50 dark:bg-success/10 border-success-300 dark:border-success-700 opacity-60'
                          : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-700 opacity-40'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
                          index === currentStep
                            ? 'bg-medical-500 text-white animate-pulse'
                            : index < currentStep
                            ? 'bg-success-500 text-white'
                            : 'bg-slate-300 dark:bg-slate-600 text-slate-600 dark:text-slate-300'
                        )}>
                          {index < currentStep ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <span className="text-sm font-bold">{index + 1}</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-800 dark:text-white">{step.title}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{step.desc}</p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                            <Clock className="w-3 h-3" />
                            <span>{step.duration}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex gap-3">
                  <button
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className={cn(
                      'flex-1 py-3 rounded-xl font-semibold transition-all',
                      currentStep === 0
                        ? 'bg-slate-100 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                        : 'bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-600'
                    )}
                  >
                    Previous
                  </button>
                  <button
                    onClick={nextStep}
                    disabled={currentStep === currentGuide.steps.length - 1}
                    className={cn(
                      'flex-1 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2',
                      currentStep === currentGuide.steps.length - 1
                        ? 'bg-success-500 text-white'
                        : 'bg-medical-500 text-white hover:bg-medical-600'
                    )}
                  >
                    {currentStep === currentGuide.steps.length - 1 ? (
                      <>
                      <CheckCircle className="w-4 h-4" />
                      Complete
                      </>
                    ) : (
                      <>
                      Next Step
                      <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Interface */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100 dark:border-slate-700">
            <div className="w-10 h-10 bg-medical-500 rounded-xl flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-slate-800 dark:text-white">SwasthX AI Assistant</p>
              <p className="text-xs text-slate-500">24/7 Emergency Guidance</p>
            </div>
          </div>

          <div className="h-64 overflow-y-auto mb-4 space-y-3">
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
              >
                <div className={cn(
                  'max-w-[80%] px-4 py-3 rounded-2xl text-sm',
                  msg.role === 'user'
                    ? 'bg-medical-500 text-white rounded-br-md'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 rounded-bl-md'
                )}>
                  {msg.type === 'analysis' && (
                    <div className="flex items-center gap-2">
                      <PulseLoader size="sm" />
                      <span>{msg.text}</span>
                    </div>
                  )}
                  {msg.type !== 'analysis' && <p>{msg.text}</p>}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Describe your emergency..."
              className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-medical-500/30 text-sm focus:outline-none"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-2xl text-slate-400 hover:text-medical hover:bg-medical-50 dark:hover:bg-medical/10 transition-colors"
            >
              <Mic className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={sendMessage}
              disabled={!input.trim()}
              className={cn(
                'p-3 rounded-2xl transition-all',
                input.trim() ? 'bg-medical-500 text-white hover:bg-medical-600' : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
              )}
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default AIAssistant;
