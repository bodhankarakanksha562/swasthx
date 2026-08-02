import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, Paperclip, Image, FileText, Phone, AlertCircle, 
  MapPin, MoreVertical, Video, Shield, Building2, HeartPulse, Bot } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { PulseLoader } from '../../components/ui/ECGLoader';
import { cn } from '../../utils/cn';

const quickReplies = ['I am safe', 'Need help now', 'Send location', 'Call me', 'On my way'];

const mockMessages = [
  { id: 1, sender: 'ambulance', text: 'We are 5 minutes away from your location. Please stay calm.', time: '2:30 PM', type: 'text', avatar: 'HeartPulse' },
  { id: 2, sender: 'user', text: 'I am at the main entrance of the building.', time: '2:31 PM', type: 'text' },
  { id: 3, sender: 'hospital', text: 'Emergency team is ready. We have your medical information.', time: '2:31 PM', type: 'text', avatar: 'Building2' },
  { id: 4, sender: 'ai', text: 'Based on your location, the fastest route is being calculated for the ambulance.', time: '2:32 PM', type: 'text', avatar: 'AI' },
];

const EmergencyChat = () => {
  const [messages, setMessages] = useState(mockMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedChat, setSelectedChat] = useState('ambulance');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const newMessage = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };
    setMessages([...messages, newMessage]);
    setInput('');
    
    // Simulate typing response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const responses = [
        'Received. Stay with us.',
        'Got it, we are updating our route.',
        'Thank you for the information.',
        'Acknowledged. Help is on the way.'
      ];
      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: selectedChat,
        text: responses[Math.floor(Math.random() * responses.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text',
        avatar: selectedChat === 'ambulance' ? 'HeartPulse' : selectedChat === 'hospital' ? 'Building2' : 'AI'
      }]);
    }, 1500);
  };

  const sendLocation = () => {
    sendMessage('📍 Location shared: 123 Main Street, Building A');
  };

  const chatContacts = [
    { id: 'ambulance', name: 'Ambulance Team', avatar: 'HeartPulse', status: 'en_route', icon: HeartPulse, color: 'text-emergency' },
    { id: 'hospital', name: 'City Hospital', avatar: 'Building2', status: 'ready', icon: Building2, color: 'text-medical' },
    { id: 'ai', name: 'AI Assistant', avatar: 'AI', status: 'online', icon: Bot, color: 'text-warning' },
  ];

  const getAvatarColor = (sender) => {
    switch (sender) {
      case 'ambulance': return 'bg-emergency-500';
      case 'hospital': return 'bg-medical-500';
      case 'ai': return 'bg-warning-500';
      default: return 'bg-slate-500';
    }
  };

  const getAvatarIcon = (sender) => {
    switch (sender) {
      case 'ambulance': return HeartPulse;
      case 'hospital': return Building2;
      case 'ai': return Bot;
      default: return Shield;
    }
  };

  return (
    <DashboardLayout title="Emergency Communications" subtitle="Secure emergency channel" showNotifications={false}>
      <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-200px)]">
        {/* Chat Contacts Sidebar */}
        <Card className="lg:w-80 hidden lg:block">
          <CardContent className="p-0">
            <div className="p-4 border-b border-slate-100 dark:border-slate-700">
              <h3 className="font-semibold text-slate-800 dark:text-white">Active Contacts</h3>
            </div>
            <div className="p-2">
              {chatContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => setSelectedChat(contact.id)}
                  className={cn(
                    'w-full flex items-center gap-3 p-3 rounded-xl transition-all',
                    selectedChat === contact.id
                      ? 'bg-medical-50 dark:bg-medical/20'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-700'
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', getAvatarColor(contact.id))}>
                    <contact.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-sm text-slate-800 dark:text-white">{contact.name}</p>
                    <p className={cn('text-xs', contact.color)}>{contact.status}</p>
                  </div>
                  <div className={cn('w-2 h-2 rounded-full', contact.status === 'online' ? 'bg-success-500' : 'bg-warning-500')} />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Chat Area */}
        <Card className="flex-1 flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center', getAvatarColor(selectedChat))}>
                {React.createElement(getAvatarIcon(selectedChat), { className: 'w-6 h-6 text-white' })}
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-white">
                  {chatContacts.find(c => c.id === selectedChat)?.name}
                </p>
                <div className="flex items-center gap-2">
                  {isTyping ? (
                    <div className="flex items-center gap-1">
                      <PulseLoader size="sm" />
                      <span className="text-xs text-slate-500">typing...</span>
                    </div>
                  ) : (
                    <span className="text-xs text-success">Online</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-xl bg-success-50 text-success hover:bg-success-100 transition-colors">
                <Phone className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-xl bg-medical-50 text-medical hover:bg-medical-100 transition-colors">
                <Video className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <MoreVertical className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className={cn('flex', msg.sender === 'user' ? 'justify-end' : 'justify-start')}
                >
                  <div className={cn('flex gap-2 max-w-[80%]', msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row')}>
                    {msg.sender !== 'user' && (
                      <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center shrink-0', getAvatarColor(msg.sender))}>
                        {React.createElement(getAvatarIcon(msg.sender), { className: 'w-4 h-4 text-white' })}
                      </div>
                    )}
                    <div className={cn(
                      'px-4 py-3 rounded-2xl text-sm shadow-sm',
                      msg.sender === 'user'
                        ? 'bg-medical-500 text-white rounded-br-md'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-md border border-slate-200 dark:border-slate-700'
                    )}>
                      <p className="leading-relaxed">{msg.text}</p>
                      <div className={cn('flex items-center gap-1 mt-1', msg.sender === 'user' ? 'justify-end' : 'justify-start')}>
                        <p className={cn('text-[10px]', msg.sender === 'user' ? 'text-white/70' : 'text-slate-400')}>{msg.time}</p>
                        {msg.sender !== 'user' && (
                          <Shield className="w-3 h-3 text-success-500" />
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Typing Indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2"
                >
                  <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center', getAvatarColor(selectedChat))}>
                    {React.createElement(getAvatarIcon(selectedChat), { className: 'w-4 h-4 text-white' })}
                  </div>
                  <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <PulseLoader size="sm" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide border-t border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800">
            {quickReplies.map((reply) => (
              <motion.button
                key={reply}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => sendMessage(reply)}
                className="shrink-0 px-4 py-2 rounded-full bg-emergency-50 dark:bg-emergency/10 text-emergency-600 dark:text-emergency-400 text-xs font-semibold hover:bg-emergency-100 dark:hover:bg-emergency/20 transition-colors border border-emergency-200 dark:border-emergency-800"
              >
                {reply}
              </motion.button>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={sendLocation}
              className="shrink-0 px-4 py-2 rounded-full bg-medical-50 dark:bg-medical/10 text-medical-600 dark:text-medical-400 text-xs font-semibold hover:bg-medical-100 dark:hover:bg-medical/20 transition-colors border border-medical-200 dark:border-medical-800 flex items-center gap-1"
            >
              <MapPin className="w-3 h-3" />
              Share Location
            </motion.button>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800">
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-xl text-slate-400 hover:text-medical hover:bg-medical-50 dark:hover:bg-medical/10 transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-xl text-slate-400 hover:text-medical hover:bg-medical-50 dark:hover:bg-medical/10 transition-colors">
                <Image className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-xl text-slate-400 hover:text-medical hover:bg-medical-50 dark:hover:bg-medical/10 transition-colors">
                <FileText className="w-5 h-5" />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-medical-500/30 text-sm focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsRecording(!isRecording)}
                className={cn(
                  'p-3 rounded-2xl transition-all',
                  isRecording 
                    ? 'bg-emergency-500 text-white animate-pulse' 
                    : 'text-slate-400 hover:text-medical hover:bg-medical-50 dark:hover:bg-medical/10'
                )}
              >
                <Mic className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className={cn(
                  'p-3 rounded-2xl transition-all',
                  input.trim() 
                    ? 'bg-medical-500 text-white hover:bg-medical-600 shadow-lg' 
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                )}
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default EmergencyChat;
