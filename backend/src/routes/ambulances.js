const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const ambulancesController = require('../controllers/ambulancesController');

// All routes require authentication
router.use(auth);

// Register ambulance (for ambulance drivers)
router.post('/register', authorize('ambulance_driver', 'admin'), ambulancesController.registerAmbulance);

// Update ambulance location
router.put('/location', authorize('ambulance_driver'), ambulancesController.updateLocation);

// Update ambulance status
router.put('/:id/status', authorize('ambulance_driver', 'admin'), ambulancesController.updateStatus);

// Get nearby available ambulances
router.get('/nearby', ambulancesController.getNearbyAmbulances);

// Get ambulance by ID
router.get('/:id', ambulancesController.getAmbulanceById);

// Get my ambulance (for drivers)
router.get('/my-ambulance', authorize('ambulance_driver'), ambulancesController.getMyAmbulance);

module.exports = router;
