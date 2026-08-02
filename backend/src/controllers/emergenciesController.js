const db = require('../config/database');
const { generateFirstAidGuidance, findNearby } = require('../utils/helpers');

const createEmergency = async (req, res) => {
  const client = await db.connect();
  
  try {
    const { type, description, latitude, longitude, severity } = req.body;
    const io = req.app.get('io');

    await client.query('BEGIN');

    // Generate AI guidance
    const aiGuidance = generateFirstAidGuidance(type, description);

    // Create emergency request
    const result = await client.query(
      `INSERT INTO emergency_requests (user_id, type, description, latitude, longitude, severity, ai_guidance, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending')
       RETURNING *`,
      [req.user.id, type, description, latitude, longitude, severity, aiGuidance]
    );

    const emergency = result.rows[0];

    // Get emergency contacts
    const contacts = await client.query(
      'SELECT * FROM emergency_contacts WHERE user_id = $1',
      [req.user.id]
    );

    // Create notification for emergency contacts
    for (const contact of contacts.rows) {
      await client.query(
        `INSERT INTO notifications (user_id, type, title, message, data)
         VALUES ($1, 'emergency', 'SOS Alert', 'Emergency alert from $2', $3)`,
        [req.user.id, req.user.full_name || 'Your contact', JSON.stringify({ emergencyId: emergency.id })]
      );
    }

    // Emit socket event
    io.emit('emergency-created', {
      emergencyId: emergency.id,
      userId: req.user.id,
      type,
      location: { latitude, longitude },
      severity
    });

    await client.query('COMMIT');

    res.status(201).json({
      message: 'Emergency created successfully',
      emergency: {
        ...emergency,
        emergency_contacts: contacts.rows
      }
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Create emergency error:', error);
    res.status(500).json({ error: 'Failed to create emergency' });
  } finally {
    client.release();
  }
};

const getMyEmergencies = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT er.*, 
              u.full_name as user_name,
              u.phone as user_phone,
              a.vehicle_number,
              h.name as hospital_name
       FROM emergency_requests er
       LEFT JOIN users u ON er.user_id = u.id
       LEFT JOIN ambulances a ON er.ambulance_id = a.id
       LEFT JOIN hospitals h ON er.hospital_id = h.id
       WHERE er.user_id = $1
       ORDER BY er.created_at DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get my emergencies error:', error);
    res.status(500).json({ error: 'Failed to fetch emergencies' });
  }
};

const getEmergencyById = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT er.*, 
              u.full_name as user_name,
              u.phone as user_phone,
              u.blood_group,
              a.vehicle_number,
              a.driver_name,
              a.phone as ambulance_phone,
              h.name as hospital_name,
              h.phone as hospital_phone,
              h.address as hospital_address
       FROM emergency_requests er
       LEFT JOIN users u ON er.user_id = u.id
       LEFT JOIN ambulances a ON er.ambulance_id = a.id
       LEFT JOIN hospitals h ON er.hospital_id = h.id
       WHERE er.id = $1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Emergency not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get emergency error:', error);
    res.status(500).json({ error: 'Failed to fetch emergency' });
  }
};

const updateEmergencyStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const result = await db.query(
      `UPDATE emergency_requests 
       SET status = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [status, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Emergency not found' });
    }

    // If resolved, add to history
    if (status === 'resolved') {
      await db.query(
        `INSERT INTO emergency_history (user_id, emergency_id, hospital_id, resolved_at)
         VALUES ($1, $2, $3, CURRENT_TIMESTAMP)`,
        [result.rows[0].user_id, req.params.id, result.rows[0].hospital_id]
      );
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update emergency status error:', error);
    res.status(500).json({ error: 'Failed to update emergency status' });
  }
};

const getNearbyEmergencies = async (req, res) => {
  try {
    const { latitude, longitude, radius = 10 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }

    const result = await db.query(
      `SELECT er.*, u.full_name as user_name, u.phone as user_phone, u.blood_group
       FROM emergency_requests er
       JOIN users u ON er.user_id = u.id
       WHERE er.status IN ('pending', 'ambulance_assigned', 'en_route')
       ORDER BY er.created_at DESC`
    );

    const nearbyEmergencies = findNearby(
      result.rows,
      parseFloat(latitude),
      parseFloat(longitude),
      parseFloat(radius)
    );

    res.json(nearbyEmergencies);
  } catch (error) {
    console.error('Get nearby emergencies error:', error);
    res.status(500).json({ error: 'Failed to fetch nearby emergencies' });
  }
};

const acceptEmergency = async (req, res) => {
  try {
    const { ambulanceId } = req.body;

    // Update emergency with ambulance
    const result = await db.query(
      `UPDATE emergency_requests 
       SET ambulance_id = $1, status = 'ambulance_assigned', updated_at = CURRENT_TIMESTAMP
       WHERE id = $2 AND status = 'pending'
       RETURNING *`,
      [ambulanceId, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Emergency not available for assignment' });
    }

    // Update ambulance status
    await db.query(
      `UPDATE ambulances 
       SET status = 'busy', current_emergency_id = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`,
      [req.params.id, ambulanceId]
    );

    const io = req.app.get('io');
    io.emit('ambulance-assigned', {
      emergencyId: req.params.id,
      ambulanceId
    });

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Accept emergency error:', error);
    res.status(500).json({ error: 'Failed to accept emergency' });
  }
};

module.exports = {
  createEmergency,
  getMyEmergencies,
  getEmergencyById,
  updateEmergencyStatus,
  getNearbyEmergencies,
  acceptEmergency
};
