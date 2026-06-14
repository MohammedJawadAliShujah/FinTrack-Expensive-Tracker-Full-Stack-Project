const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getSummary,
  getCategoryBreakdown,
  getMonthlyData,
} = require('../controllers/analytics.controller');

// All routes are protected
router.use(protect);

router.get('/summary', getSummary);
router.get('/categories', getCategoryBreakdown);
router.get('/monthly', getMonthlyData);

module.exports = router;
