const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const usersController = require('../controllers/usersController');

// All routes require authentication
router.use(auth);

// Update user profile
router.put('/profile', usersController.updateProfile);

// Get emergency contacts
router.get('/emergency-contacts', usersController.getEmergencyContacts);

// Add emergency contact
router.post('/emergency-contacts', usersController.addEmergencyContact);

// Delete emergency contact
router.delete('/emergency-contacts/:id', usersController.deleteEmergencyContact);

// Get medical ID QR data
router.get('/medical-id', usersController.getMedicalID);

// Get emergency history
router.get('/emergency-history', usersController.getEmergencyHistory);

module.exports = router;
