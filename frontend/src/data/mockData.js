export const mockMedicalProfile = {
  name: 'Sarah Mitchell',
  age: 34,
  dob: '15/03/1992',
  bloodGroup: 'O+',
  allergies: ['Penicillin', 'Peanuts'],
  conditions: ['Asthma', 'Hypertension'],
  medications: ['Albuterol Inhaler', 'Lisinopril 10mg'],
  insurance: { provider: 'BlueCross Health', policy: 'BC-8847291' },
  emergencyContacts: [
    { name: 'James Mitchell', relationship: 'Spouse', phone: '+1 (555) 234-8901' },
    { name: 'Emily Mitchell', relationship: 'Sister', phone: '+1 (555) 876-5432' },
  ],
};

export const mockEmergencyHistory = [
  {
    id: 1,
    type: 'Accident',
    date: '2025-11-12T14:30:00',
    responseTime: '4 min',
    hospital: 'City General Hospital',
    ambulance: 'AMB-2047',
    outcome: 'Treated & Discharged',
    status: 'resolved',
  },
  {
    id: 2,
    type: 'Heart Attack',
    date: '2025-08-03T09:15:00',
    responseTime: '3 min',
    hospital: 'St. Mary Medical Center',
    ambulance: 'AMB-1089',
    outcome: 'Stable Recovery',
    status: 'resolved',
  },
];

export const mockNotifications = [
  { id: 1, type: 'ambulance', title: 'Ambulance Assigned', message: 'Unit AMB-2047 is en route to your location', time: '2 min ago', read: false },
  { id: 2, type: 'hospital', title: 'Hospital Accepted', message: 'City General Hospital is preparing a bed', time: '5 min ago', read: false },
  { id: 3, type: 'blood', title: 'Blood Donor Found', message: 'O+ donor accepted your request', time: '1 hr ago', read: true },
  { id: 4, type: 'family', title: 'Family Notified', message: 'James Mitchell has been alerted', time: '2 hr ago', read: true },
];

export const mockChatMessages = [
  { id: 1, sender: 'driver', name: 'Mike Rodriguez', text: 'I am 3 minutes away. Stay calm, help is coming.', time: '14:32', type: 'text' },
  { id: 2, sender: 'user', text: 'Thank you. Patient is conscious but in pain.', time: '14:33', type: 'text' },
  { id: 3, sender: 'driver', name: 'Mike Rodriguez', text: 'Keep them still. Do not move if neck injury suspected.', time: '14:34', type: 'text' },
];

export const mockAIChips = ['CPR', 'Burns', 'Snake Bite', 'Choking', 'Heart Attack', 'Stroke', 'Poisoning'];

export const mockAIResponses = {
  CPR: 'Call emergency services first. Place heel of hand on center of chest. Push hard and fast at 100-120 compressions per minute. Continue until help arrives.',
  Burns: 'Cool the burn under cool running water for 20 minutes. Do not use ice. Cover with clean, non-fluffy cloth. Seek medical help for severe burns.',
  Choking: 'Encourage coughing if partial blockage. For complete blockage: 5 back blows, then 5 abdominal thrusts. Call emergency services.',
};

export const mockAdminAnalytics = {
  totalUsers: 12847,
  activeEmergencies: 23,
  ambulancesOnline: 156,
  hospitalsConnected: 89,
  bloodDonorsAvailable: 3421,
  responseTimeAvg: '4.2 min',
  successRate: 97.8,
};

export const mockChartData = {
  emergencies: [
    { month: 'Jan', count: 145 },
    { month: 'Feb', count: 132 },
    { month: 'Mar', count: 168 },
    { month: 'Apr', count: 155 },
    { month: 'May', count: 189 },
    { month: 'Jun', count: 201 },
  ],
  byType: [
    { name: 'Accident', value: 35 },
    { name: 'Cardiac', value: 22 },
    { name: 'Stroke', value: 15 },
    { name: 'Other', value: 28 },
  ],
  responseTime: [
    { hour: '6AM', time: 5.2 },
    { hour: '9AM', time: 4.8 },
    { hour: '12PM', time: 3.9 },
    { hour: '3PM', time: 4.1 },
    { hour: '6PM', time: 5.5 },
    { hour: '9PM', time: 4.3 },
  ],
};

export const familyTimeline = [
  { step: 'SOS Sent', time: '14:28', done: true },
  { step: 'Ambulance Assigned', time: '14:29', done: true },
  { step: 'Arrived', time: '14:32', done: true },
  { step: 'Patient Onboard', time: '14:38', done: true },
  { step: 'Hospital Reached', time: '14:52', done: false },
  { step: 'Treatment Started', time: '—', done: false },
];

export const sosSteps = [
  { id: 'gps', label: 'GPS Location Acquired', icon: 'MapPin' },
  { id: 'ambulance', label: 'Searching for Ambulance', icon: 'Ambulance' },
  { id: 'hospital', label: 'Hospital Notified', icon: 'Building2' },
  { id: 'contacts', label: 'Emergency Contacts Alerted', icon: 'Users' },
];
