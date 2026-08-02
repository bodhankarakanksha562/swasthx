const db = require('../config/database');

const sendMessage = async (req, res) => {
  try {
    const { emergency_id, message, attachment_url } = req.body;

    const result = await db.query(
      `INSERT INTO messages (emergency_id, sender_id, message, attachment_url)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [emergency_id, req.user.id, message, attachment_url]
    );

    // Emit socket event
    const io = req.app.get('io');
    io.to(`chat-${emergency_id}`).emit('new-message', {
      messageId: result.rows[0].id,
      emergencyId: emergency_id,
      senderId: req.user.id,
      message,
      attachment_url,
      created_at: result.rows[0].created_at
    });

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
};

const getEmergencyMessages = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT m.*, u.full_name as sender_name, u.role as sender_role
       FROM messages m
       JOIN users u ON m.sender_id = u.id
       WHERE m.emergency_id = $1
       ORDER BY m.created_at ASC`,
      [req.params.emergencyId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

const markAsRead = async (req, res) => {
  try {
    // In a real app, you'd track read status per user
    // For now, we'll just return success
    res.json({ message: 'Messages marked as read' });
  } catch (error) {
    console.error('Mark as read error:', error);
    res.status(500).json({ error: 'Failed to mark messages as read' });
  }
};

module.exports = {
  sendMessage,
  getEmergencyMessages,
  markAsRead
};
