const db = require('../config/database');
const { findNearby } = require('../utils/helpers');

const createBloodRequest = async (req, res) => {
  try {
    const { blood_group, units_needed, urgency, hospital_id } = req.body;

    const result = await db.query(
      `INSERT INTO blood_requests (hospital_id, blood_group, units_needed, urgency)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [hospital_id, blood_group, units_needed, urgency]
    );

    // Emit socket event to donors
    const io = req.app.get('io');
    io.emit('blood-request-created', {
      requestId: result.rows[0].id,
      blood_group,
      units_needed,
      urgency,
      hospital_id
    });

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create blood request error:', error);
    res.status(500).json({ error: 'Failed to create blood request' });
  }
};

const getBloodRequests = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT br.*, h.name as hospital_name, h.address as hospital_address, h.phone as hospital_phone
       FROM blood_requests br
       JOIN hospitals h ON br.hospital_id = h.id
       WHERE br.status = 'pending'
       ORDER BY br.created_at DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get blood requests error:', error);
    res.status(500).json({ error: 'Failed to fetch blood requests' });
  }
};

const getBloodRequestById = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT br.*, h.name as hospital_name, h.address as hospital_address, h.phone as hospital_phone
       FROM blood_requests br
       JOIN hospitals h ON br.hospital_id = h.id
       WHERE br.id = $1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Blood request not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get blood request error:', error);
    res.status(500).json({ error: 'Failed to fetch blood request' });
  }
};

const acceptBloodRequest = async (req, res) => {
  try {
    const result = await db.query(
      `INSERT INTO blood_donations (blood_request_id, donor_id, status)
       VALUES ($1, $2, 'accepted')
       RETURNING *`,
      [req.params.id, req.user.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Accept blood request error:', error);
    res.status(500).json({ error: 'Failed to accept blood request' });
  }
};

const completeDonation = async (req, res) => {
  try {
    const result = await db.query(
      `UPDATE blood_donations 
       SET status = 'completed'
       WHERE id = $1 AND donor_id = $2
       RETURNING *`,
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Donation not found' });
    }

    // Check if blood request is fulfilled
    const bloodRequest = await db.query(
      'SELECT units_needed FROM blood_requests WHERE id = $1',
      [result.rows[0].blood_request_id]
    );

    const completedDonations = await db.query(
      `SELECT COUNT(*) as count FROM blood_donations 
       WHERE blood_request_id = $1 AND status = 'completed'`,
      [result.rows[0].blood_request_id]
    );

    if (completedDonations.rows[0].count >= bloodRequest.rows[0].units_needed) {
      await db.query(
        'UPDATE blood_requests SET status = $1 WHERE id = $2',
        ['fulfilled', result.rows[0].blood_request_id]
      );
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Complete donation error:', error);
    res.status(500).json({ error: 'Failed to complete donation' });
  }
};

const getNearbyDonors = async (req, res) => {
  try {
    const { blood_group, latitude, longitude, radius = 20 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }

    let query = 'SELECT * FROM users WHERE role = $1';
    const params = ['blood_donor'];

    if (blood_group) {
      query += ' AND blood_group = $2';
      params.push(blood_group);
    }

    const result = await db.query(query, params);

    // Add dummy coordinates for demo (in real app, users would have location)
    const donorsWithLocation = result.rows.map(donor => ({
      ...donor,
      latitude: donor.latitude || (parseFloat(latitude) + (Math.random() - 0.5) * 0.1),
      longitude: donor.longitude || (parseFloat(longitude) + (Math.random() - 0.5) * 0.1)
    }));

    const nearbyDonors = findNearby(
      donorsWithLocation,
      parseFloat(latitude),
      parseFloat(longitude),
      parseFloat(radius)
    );

    res.json(nearbyDonors);
  } catch (error) {
    console.error('Get nearby donors error:', error);
    res.status(500).json({ error: 'Failed to fetch nearby donors' });
  }
};

const getMyDonations = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT bd.*, br.blood_group, br.units_needed, br.urgency,
              h.name as hospital_name, h.address as hospital_address
       FROM blood_donations bd
       JOIN blood_requests br ON bd.blood_request_id = br.id
       JOIN hospitals h ON br.hospital_id = h.id
       WHERE bd.donor_id = $1
       ORDER BY bd.created_at DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get my donations error:', error);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
};

module.exports = {
  createBloodRequest,
  getBloodRequests,
  getBloodRequestById,
  acceptBloodRequest,
  completeDonation,
  getNearbyDonors,
  getMyDonations
};
