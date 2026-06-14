const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  validateRegister,
  validateLogin,
} = require('../middleware/validate.middleware');
const {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
} = require('../controllers/auth.controller');

// Public routes
router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);

// Protected routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

module.exports = router;
