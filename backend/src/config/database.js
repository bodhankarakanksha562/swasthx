const { Pool } = require('pg');
const mockData = require('./mockData');

let pool = null;
let useMock = !process.env.DATABASE_URL; // Use mock if no DATABASE_URL

// Try to connect to PostgreSQL only if DATABASE_URL is provided
if (process.env.DATABASE_URL) {
  try {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });

    pool.on('connect', () => {
      console.log('Connected to PostgreSQL database');
    });

    pool.on('error', (err) => {
      console.error('Unexpected error on idle client', err);
      useMock = true;
      console.log('Switching to mock data mode');
    });
  } catch (error) {
    console.log('Database connection failed, using mock data');
    useMock = true;
  }
} else {
  console.log('No DATABASE_URL provided, using mock data mode');
  useMock = true;
}

// Mock query function for in-memory data
const mockQuery = async (text, params) => {
  console.log('Mock Query:', text.substring(0, 100), 'Params:', params);
  
  // Simple mock query implementation
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('select') && lowerText.includes('from users')) {
    if (params && params.length > 0) {
      // Handle WHERE clause
      if (lowerText.includes('where email')) {
        return { rows: mockData.users.filter(u => u.email === params[0]) };
      }
      if (lowerText.includes('where id')) {
        return { rows: mockData.users.filter(u => u.id === params[0]) };
      }
    }
    return { rows: mockData.users };
  }
  
  if (lowerText.includes('insert') && lowerText.includes('users')) {
    const newUser = {
      id: mockData.users.length + 1,
      email: params[0],
      password: params[1],
      full_name: params[2],
      phone: params[3] || null,
      role: params[4],
      blood_group: params[5] || null,
      allergies: params[6] || null,
      medical_conditions: params[7] || null,
      address: params[8] || null,
      created_at: new Date(),
      updated_at: new Date()
    };
    mockData.users.push(newUser);
    console.log('New user created:', newUser);
    return { rows: [newUser] };
  }

  if (lowerText.includes('select') && lowerText.includes('emergency_requests')) {
    if (lowerText.includes('user_id')) {
      return { rows: mockData.emergencyRequests.filter(e => e.user_id === params[0]) };
    }
    return { rows: mockData.emergencyRequests };
  }

  if (lowerText.includes('insert') && lowerText.includes('emergency_requests')) {
    const newEmergency = {
      id: mockData.emergencyRequests.length + 1,
      user_id: params[0],
      type: params[1],
      description: params[2],
      latitude: params[3],
      longitude: params[4],
      severity: params[5],
      ai_guidance: params[6],
      status: 'pending',
      created_at: new Date(),
      updated_at: new Date()
    };
    mockData.emergencyRequests.push(newEmergency);
    return { rows: [newEmergency] };
  }

  if (lowerText.includes('select') && lowerText.includes('ambulances')) {
    if (lowerText.includes('user_id')) {
      return { rows: mockData.ambulances.filter(a => a.user_id === params[0]) };
    }
    return { rows: mockData.ambulances };
  }

  if (lowerText.includes('select') && lowerText.includes('hospitals')) {
    if (lowerText.includes('user_id')) {
      return { rows: mockData.hospitals.filter(h => h.user_id === params[0]) };
    }
    return { rows: mockData.hospitals };
  }

  if (lowerText.includes('select') && lowerText.includes('emergency_contacts')) {
    return { rows: mockData.emergencyContacts.filter(ec => ec.user_id === params[0]) };
  }

  if (lowerText.includes('insert') && lowerText.includes('emergency_contacts')) {
    const newContact = {
      id: mockData.emergencyContacts.length + 1,
      user_id: params[0],
      name: params[1],
      phone: params[2],
      relationship: params[3] || null,
      created_at: new Date()
    };
    mockData.emergencyContacts.push(newContact);
    return { rows: [newContact] };
  }

  // Default return for other queries
  console.log('Unhandled query, returning empty rows');
  return { rows: [] };
};

// Export either real pool or mock
module.exports = {
  query: async (text, params) => {
    if (useMock || !pool) {
      return mockQuery(text, params);
    }
    return pool.query(text, params);
  },
  connect: async () => {
    if (useMock || !pool) return { release: () => {} };
    return pool.connect();
  },
  isMock: () => useMock
};
