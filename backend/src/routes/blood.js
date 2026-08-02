const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const bloodController = require('../controllers/bloodController');

// All routes require authentication
router.use(auth);

// Create blood request (for hospitals)
router.post('/requests', authorize('hospital', 'admin'), bloodController.createBloodRequest);

// Get all blood requests
router.get('/requests', bloodController.getBloodRequests);

// Get blood request by ID
router.get('/requests/:id', bloodController.getBloodRequestById);

// Accept blood donation (for donors)
router.post('/requests/:id/accept', authorize('blood_donor'), bloodController.acceptBloodRequest);

// Complete blood donation
router.put('/donations/:id/complete', authorize('blood_donor', 'hospital'), bloodController.completeDonation);

// Get nearby donors (for hospitals)
router.get('/donors/nearby', authorize('hospital'), bloodController.getNearbyDonors);

// Get my donations (for donors)
router.get('/my-donations', authorize('blood_donor'), bloodController.getMyDonations);

module.exports = router;
