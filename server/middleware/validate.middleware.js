/**
 * Validation Middleware
 * Validates request body fields for auth and transaction routes
 */

/**
 * Validate registration request body
 */
const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.trim().length === 0) {
    errors.push('Name is required');
  } else if (name.trim().length > 50) {
    errors.push('Name cannot exceed 50 characters');
  }

  if (!email || email.trim().length === 0) {
    errors.push('Email is required');
  } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
    errors.push('Please provide a valid email');
  }

  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }

  next();
};

/**
 * Validate login request body
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || email.trim().length === 0) {
    errors.push('Email is required');
  }

  if (!password) {
    errors.push('Password is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }

  next();
};

/**
 * Validate transaction creation/update request body
 */
const validateTransaction = (req, res, next) => {
  const { type, amount, category, description, date } = req.body;
  const errors = [];
  const validCategories = [
    'food',
    'transport',
    'shopping',
    'entertainment',
    'education',
    'health',
    'bills',
    'salary',
    'freelance',
    'investment',
    'other',
  ];

  if (!type || !['income', 'expense'].includes(type)) {
    errors.push('Type must be either income or expense');
  }

  if (!amount || isNaN(amount) || Number(amount) <= 0) {
    errors.push('Amount must be a positive number');
  }

  if (!category || !validCategories.includes(category)) {
    errors.push(`Category must be one of: ${validCategories.join(', ')}`);
  }

  if (!description || description.trim().length === 0) {
    errors.push('Description is required');
  } else if (description.trim().length > 200) {
    errors.push('Description cannot exceed 200 characters');
  }

  if (date && isNaN(new Date(date).getTime())) {
    errors.push('Please provide a valid date');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }

  next();
};

module.exports = { validateRegister, validateLogin, validateTransaction };
