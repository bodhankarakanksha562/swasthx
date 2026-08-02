const db = require('../config/database');
const { generateMedicalID } = require('../utils/helpers');

const updateProfile = async (req, res) => {
  try {
    const { full_name, phone, blood_group, allergies, medical_conditions, address } = req.body;
    
    const result = await db.query(
      `UPDATE users 
       SET full_name = COALESCE($1, full_name),
           phone = COALESCE($2, phone),
           blood_group = COALESCE($3, blood_group),
           allergies = COALESCE($4, allergies),
           medical_conditions = COALESCE($5, medical_conditions),
           address = COALESCE($6, address),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING id, email, full_name, phone, role, blood_group, allergies, medical_conditions, address`,
      [full_name, phone, blood_group, allergies, medical_conditions, address, req.user.id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

const getEmergencyContacts = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM emergency_contacts WHERE user_id = $1 ORDER BY created_at',
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get emergency contacts error:', error);
    res.status(500).json({ error: 'Failed to fetch emergency contacts' });
  }
};

const addEmergencyContact = async (req, res) => {
  try {
    const { name, phone, relationship } = req.body;

    const result = await db.query(
      `INSERT INTO emergency_contacts (user_id, name, phone, relationship)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.user.id, name, phone, relationship]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Add emergency contact error:', error);
    res.status(500).json({ error: 'Failed to add emergency contact' });
  }
};

const deleteEmergencyContact = async (req, res) => {
  try {
    await db.query(
      'DELETE FROM emergency_contacts WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    res.json({ message: 'Emergency contact deleted' });
  } catch (error) {
    console.error('Delete emergency contact error:', error);
    res.status(500).json({ error: 'Failed to delete emergency contact' });
  }
};

const getMedicalID = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM users WHERE id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result.rows[0];
    const contacts = await db.query(
      'SELECT * FROM emergency_contacts WHERE user_id = $1',
      [req.user.id]
    );

    const medicalID = generateMedicalID(user);
    medicalID.emergency_contacts = contacts.rows;

    res.json(medicalID);
  } catch (error) {
    console.error('Get medical ID error:', error);
    res.status(500).json({ error: 'Failed to fetch medical ID' });
  }
};

const getEmergencyHistory = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT eh.*, er.type, er.status, er.severity, er.created_at as emergency_date
       FROM emergency_history eh
       JOIN emergency_requests er ON eh.emergency_id = er.id
       WHERE eh.user_id = $1
       ORDER BY eh.created_at DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get emergency history error:', error);
    res.status(500).json({ error: 'Failed to fetch emergency history' });
  }
};

module.exports = {
  updateProfile,
  getEmergencyContacts,
  addEmergencyContact,
  deleteEmergencyContact,
  getMedicalID,
  getEmergencyHistory
};
