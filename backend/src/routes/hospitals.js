const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const hospitalsController = require('../controllers/hospitalsController');

// All routes require authentication
router.use(auth);

// Register hospital (for hospital users)
router.post('/register', authorize('hospital', 'admin'), hospitalsController.registerHospital);

// Update hospital bed availability
router.put('/:id/beds', authorize('hospital'), hospitalsController.updateBedAvailability);

// Update hospital status
router.put('/:id/status', authorize('hospital', 'admin'), hospitalsController.updateHospitalStatus);

// Get all hospitals
router.get('/', hospitalsController.getAllHospitals);

// Get hospital by ID
router.get('/:id', hospitalsController.getHospitalById);

// Get nearby hospitals
router.get('/nearby', hospitalsController.getNearbyHospitals);

// Get my hospital (for hospital users)
router.get('/my-hospital', authorize('hospital'), hospitalsController.getMyHospital);

module.exports = router;
