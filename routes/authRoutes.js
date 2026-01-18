const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Public Routes
router.post('/signup', authController.signup);
router.post('/login', authController.login);

// Protected Routes - User Dashboard (User + Admin can access)
router.get('/user/dashboard', authMiddleware, roleMiddleware('user', 'admin'), (req, res) => {
  res.json({ 
    message: 'Welcome to User Dashboard',
    user: req.user
  });
});

// Protected Routes - Admin Dashboard (Only Admin)
router.get('/admin/dashboard', authMiddleware, roleMiddleware('admin'), (req, res) => {
  res.json({ 
    message: 'Welcome to Admin Dashboard',
    user: req.user
  });
});

module.exports = router;
