const db = require('../config/database');

const getAnalytics = async (req, res) => {
  try {
    const [
      totalUsers,
      totalEmergencies,
      activeEmergencies,
      totalHospitals,
      totalAmbulances,
      totalDonors
    ] = await Promise.all([
      db.query('SELECT COUNT(*) as count FROM users'),
      db.query('SELECT COUNT(*) as count FROM emergency_requests'),
      db.query("SELECT COUNT(*) as count FROM emergency_requests WHERE status NOT IN ('resolved', 'cancelled')"),
      db.query('SELECT COUNT(*) as count FROM hospitals'),
      db.query('SELECT COUNT(*) as count FROM ambulances'),
      db.query("SELECT COUNT(*) as count FROM users WHERE role = 'blood_donor'")
    ]);

    const emergenciesBySeverity = await db.query(
      `SELECT severity, COUNT(*) as count 
       FROM emergency_requests 
       GROUP BY severity`
    );

    const emergenciesByStatus = await db.query(
      `SELECT status, COUNT(*) as count 
       FROM emergency_requests 
       GROUP BY status`
    );

    res.json({
      totalUsers: totalUsers.rows[0].count,
      totalEmergencies: totalEmergencies.rows[0].count,
      activeEmergencies: activeEmergencies.rows[0].count,
      totalHospitals: totalHospitals.rows[0].count,
      totalAmbulances: totalAmbulances.rows[0].count,
      totalDonors: totalDonors.rows[0].count,
      emergenciesBySeverity: emergenciesBySeverity.rows,
      emergenciesByStatus: emergenciesByStatus.rows
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT id, email, full_name, phone, role, blood_group, created_at 
       FROM users 
       ORDER BY created_at DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const result = await db.query(
      `UPDATE users 
       SET role = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING id, email, full_name, role`,
      [role, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({ error: 'Failed to update user role' });
  }
};

const deleteUser = async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = $1', [req.params.id]);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
};

const getActiveEmergencies = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT er.*, u.full_name as user_name, u.phone as user_phone,
              a.vehicle_number, h.name as hospital_name
       FROM emergency_requests er
       LEFT JOIN users u ON er.user_id = u.id
       LEFT JOIN ambulances a ON er.ambulance_id = a.id
       LEFT JOIN hospitals h ON er.hospital_id = h.id
       WHERE er.status NOT IN ('resolved', 'cancelled')
       ORDER BY er.created_at DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get active emergencies error:', error);
    res.status(500).json({ error: 'Failed to fetch active emergencies' });
  }
};

const getSystemStatistics = async (req, res) => {
  try {
    const [
      avgResponseTime,
      emergenciesToday,
      bloodRequestsToday,
      availableAmbulances,
      availableICUBeds
    ] = await Promise.all([
      db.query(
        `SELECT AVG(response_time_seconds) as avg_time 
         FROM emergency_history 
         WHERE created_at >= CURRENT_DATE`
      ),
      db.query(
        `SELECT COUNT(*) as count 
         FROM emergency_requests 
         WHERE created_at >= CURRENT_DATE`
      ),
      db.query(
        `SELECT COUNT(*) as count 
         FROM blood_requests 
         WHERE created_at >= CURRENT_DATE`
      ),
      db.query(
        `SELECT COUNT(*) as count 
         FROM ambulances 
         WHERE status = 'available'`
      ),
      db.query(
        `SELECT SUM(icu_beds_available) as total 
         FROM hospitals`
      )
    ]);

    res.json({
      avgResponseTime: avgResponseTime.rows[0].avg_time || 0,
      emergenciesToday: emergenciesToday.rows[0].count,
      bloodRequestsToday: bloodRequestsToday.rows[0].count,
      availableAmbulances: availableAmbulances.rows[0].count,
      availableICUBeds: availableICUBeds.rows[0].total || 0
    });
  } catch (error) {
    console.error('Get system statistics error:', error);
    res.status(500).json({ error: 'Failed to fetch system statistics' });
  }
};

module.exports = {
  getAnalytics,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getActiveEmergencies,
  getSystemStatistics
};
