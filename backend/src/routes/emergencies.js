const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const emergenciesController = require('../controllers/emergenciesController');

// All routes require authentication
router.use(auth);

// Create SOS emergency
router.post('/', emergenciesController.createEmergency);

// Get user's emergencies
router.get('/my-emergencies', emergenciesController.getMyEmergencies);

// Get emergency by ID
router.get('/:id', emergenciesController.getEmergencyById);

// Update emergency status
router.put('/:id/status', emergenciesController.updateEmergencyStatus);

// Get nearby emergencies (for ambulances and hospitals)
router.get('/nearby/active', emergenciesController.getNearbyEmergencies);

// Accept emergency (for ambulances)
router.post('/:id/accept', emergenciesController.acceptEmergency);

module.exports = router;
