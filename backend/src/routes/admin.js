const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

// All routes require admin authentication
router.use(auth);
router.use(authorize('admin'));

// Get dashboard analytics
router.get('/analytics', adminController.getAnalytics);

// Get all users
router.get('/users', adminController.getAllUsers);

// Update user role
router.put('/users/:id/role', adminController.updateUserRole);

// Delete user
router.delete('/users/:id', adminController.deleteUser);

// Get active emergencies
router.get('/emergencies/active', adminController.getActiveEmergencies);

// Get system statistics
router.get('/statistics', adminController.getSystemStatistics);

module.exports = router;
