const db = require('../config/database');
const { findNearby } = require('../utils/helpers');

const registerAmbulance = async (req, res) => {
  try {
    const { vehicle_number, driver_name, phone, latitude, longitude } = req.body;

    const result = await db.query(
      `INSERT INTO ambulances (user_id, vehicle_number, driver_name, phone, latitude, longitude)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.user.id, vehicle_number, driver_name, phone, latitude, longitude]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Register ambulance error:', error);
    res.status(500).json({ error: 'Failed to register ambulance' });
  }
};

const updateLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    const result = await db.query(
      `UPDATE ambulances 
       SET latitude = $1, longitude = $2, updated_at = CURRENT_TIMESTAMP
       WHERE user_id = $3
       RETURNING *`,
      [latitude, longitude, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Ambulance not found' });
    }

    // Emit location update
    const io = req.app.get('io');
    io.emit('ambulance-location-update', {
      ambulanceId: result.rows[0].id,
      latitude,
      longitude
    });

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update location error:', error);
    res.status(500).json({ error: 'Failed to update location' });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const result = await db.query(
      `UPDATE ambulances 
       SET status = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [status, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Ambulance not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
};

const getNearbyAmbulances = async (req, res) => {
  try {
    const { latitude, longitude, radius = 10 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }

    const result = await db.query(
      'SELECT * FROM ambulances WHERE status = $1',
      ['available']
    );

    const nearbyAmbulances = findNearby(
      result.rows,
      parseFloat(latitude),
      parseFloat(longitude),
      parseFloat(radius)
    );

    res.json(nearbyAmbulances);
  } catch (error) {
    console.error('Get nearby ambulances error:', error);
    res.status(500).json({ error: 'Failed to fetch nearby ambulances' });
  }
};

const getAmbulanceById = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM ambulances WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Ambulance not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get ambulance error:', error);
    res.status(500).json({ error: 'Failed to fetch ambulance' });
  }
};

const getMyAmbulance = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM ambulances WHERE user_id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Ambulance not found for this user' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get my ambulance error:', error);
    res.status(500).json({ error: 'Failed to fetch ambulance' });
  }
};

module.exports = {
  registerAmbulance,
  updateLocation,
  updateStatus,
  getNearbyAmbulances,
  getAmbulanceById,
  getMyAmbulance
};
