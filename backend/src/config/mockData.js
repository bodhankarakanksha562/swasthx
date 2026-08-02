// In-memory data store for demonstration without database
let users = [];
let emergencyContacts = [];
let hospitals = [];
let ambulances = [];
let emergencyRequests = [];
let bloodRequests = [];
let bloodDonations = [];
let messages = [];
let notifications = [];
let emergencyHistory = [];

// Initialize with some demo data
const initializeDemoData = () => {
  if (users.length === 0) {
    users = [
      {
        id: 1,
        email: 'citizen@test.com',
        password: '$2a$10$demoHashedPassword',
        full_name: 'John Citizen',
        phone: '+1234567890',
        role: 'citizen',
        blood_group: 'O+',
        allergies: 'Penicillin',
        medical_conditions: 'Asthma',
        address: '123 Main St',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        email: 'driver@test.com',
        password: '$2a$10$demoHashedPassword',
        full_name: 'Mike Driver',
        phone: '+1234567891',
        role: 'ambulance_driver',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        email: 'hospital@test.com',
        password: '$2a$10$demoHashedPassword',
        full_name: 'City Hospital',
        phone: '+1234567892',
        role: 'hospital',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        email: 'donor@test.com',
        password: '$2a$10$demoHashedPassword',
        full_name: 'Sarah Donor',
        phone: '+1234567893',
        role: 'blood_donor',
        blood_group: 'O+',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        email: 'admin@test.com',
        password: '$2a$10$demoHashedPassword',
        full_name: 'Admin User',
        phone: '+1234567894',
        role: 'admin',
        created_at: new Date(),
        updated_at: new Date()
      }
    ];

    ambulances = [
      {
        id: 1,
        user_id: 2,
        vehicle_number: 'AMB-001',
        driver_name: 'Mike Driver',
        phone: '+1234567891',
        latitude: 40.7128,
        longitude: -74.0060,
        status: 'available',
        current_emergency_id: null,
        created_at: new Date(),
        updated_at: new Date()
      }
    ];

    hospitals = [
      {
        id: 1,
        user_id: 3,
        name: 'City Hospital',
        address: '456 Health Ave',
        phone: '+1234567892',
        latitude: 40.7138,
        longitude: -74.0070,
        icu_beds_available: 5,
        emergency_beds_available: 10,
        doctors_on_duty: 3,
        emergency_department_status: 'operational',
        created_at: new Date(),
        updated_at: new Date()
      }
    ];

    emergencyContacts = [
      {
        id: 1,
        user_id: 1,
        name: 'Jane Citizen',
        phone: '+1234567895',
        relationship: 'Spouse',
        created_at: new Date()
      }
    ];
  }
};

initializeDemoData();

module.exports = {
  users,
  emergencyContacts,
  hospitals,
  ambulances,
  emergencyRequests,
  bloodRequests,
  bloodDonations,
  messages,
  notifications,
  emergencyHistory,
  initializeDemoData
};
