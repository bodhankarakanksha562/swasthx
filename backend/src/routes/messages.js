const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const messagesController = require('../controllers/messagesController');

// All routes require authentication
router.use(auth);

// Send message
router.post('/', messagesController.sendMessage);

// Get messages for emergency
router.get('/emergency/:emergencyId', messagesController.getEmergencyMessages);

// Mark messages as read
router.put('/read/:emergencyId', messagesController.markAsRead);

module.exports = router;
