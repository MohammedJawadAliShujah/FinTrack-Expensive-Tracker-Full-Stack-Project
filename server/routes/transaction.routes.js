const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const { validateTransaction } = require('../middleware/validate.middleware');
const {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} = require('../controllers/transaction.controller');

// All routes are protected
router.use(protect);

router.route('/')
  .get(getTransactions)
  .post(validateTransaction, createTransaction);

router.route('/:id')
  .put(validateTransaction, updateTransaction)
  .delete(deleteTransaction);

module.exports = router;
