const db = require('../config/database');
const { findNearby } = require('../utils/helpers');

const registerHospital = async (req, res) => {
  try {
    const { name, address, phone, latitude, longitude, icu_beds, emergency_beds, doctors_on_duty } = req.body;

    const result = await db.query(
      `INSERT INTO hospitals (user_id, name, address, phone, latitude, longitude, icu_beds_available, emergency_beds_available, doctors_on_duty)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [req.user.id, name, address, phone, latitude, longitude, icu_beds || 0, emergency_beds || 0, doctors_on_duty || 0]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Register hospital error:', error);
    res.status(500).json({ error: 'Failed to register hospital' });
  }
};

const updateBedAvailability = async (req, res) => {
  try {
    const { icu_beds_available, emergency_beds_available, doctors_on_duty } = req.body;

    const result = await db.query(
      `UPDATE hospitals 
       SET icu_beds_available = COALESCE($1, icu_beds_available),
           emergency_beds_available = COALESCE($2, emergency_beds_available),
           doctors_on_duty = COALESCE($3, doctors_on_duty),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING *`,
      [icu_beds_available, emergency_beds_available, doctors_on_duty, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Hospital not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update bed availability error:', error);
    res.status(500).json({ error: 'Failed to update bed availability' });
  }
};

const updateHospitalStatus = async (req, res) => {
  try {
    const { emergency_department_status } = req.body;

    const result = await db.query(
      `UPDATE hospitals 
       SET emergency_department_status = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [emergency_department_status, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Hospital not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update hospital status error:', error);
    res.status(500).json({ error: 'Failed to update hospital status' });
  }
};

const getAllHospitals = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM hospitals ORDER BY name'
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get all hospitals error:', error);
    res.status(500).json({ error: 'Failed to fetch hospitals' });
  }
};

const getHospitalById = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM hospitals WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Hospital not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get hospital error:', error);
    res.status(500).json({ error: 'Failed to fetch hospital' });
  }
};

const getNearbyHospitals = async (req, res) => {
  try {
    const { latitude, longitude, radius = 15 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }

    const result = await db.query(
      "SELECT * FROM hospitals WHERE emergency_department_status = 'operational'"
    );

    const nearbyHospitals = findNearby(
      result.rows,
      parseFloat(latitude),
      parseFloat(longitude),
      parseFloat(radius)
    );

    res.json(nearbyHospitals);
  } catch (error) {
    console.error('Get nearby hospitals error:', error);
    res.status(500).json({ error: 'Failed to fetch nearby hospitals' });
  }
};

const getMyHospital = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM hospitals WHERE user_id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Hospital not found for this user' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get my hospital error:', error);
    res.status(500).json({ error: 'Failed to fetch hospital' });
  }
};

module.exports = {
  registerHospital,
  updateBedAvailability,
  updateHospitalStatus,
  getAllHospitals,
  getHospitalById,
  getNearbyHospitals,
  getMyHospital
};
