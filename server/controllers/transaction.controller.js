const Transaction = require('../models/Transaction');

/**
 * @desc    Get all transactions for authenticated user
 * @route   GET /api/transactions
 * @access  Private
 * @query   search, category, type, startDate, endDate, sort, page, limit
 */
const getTransactions = async (req, res, next) => {
  try {
    const {
      search,
      category,
      type,
      startDate,
      endDate,
      sort = '-date',
      page = 1,
      limit = 10,
    } = req.query;

    // Build query filter
    const filter = { userId: req.user._id };

    // Search by description
    if (search) {
      filter.description = { $regex: search, $options: 'i' };
    }

    // Filter by category
    if (category && category !== 'all') {
      filter.category = category;
    }

    // Filter by type
    if (type && type !== 'all') {
      filter.type = type;
    }

    // Filter by date range
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    // Parse sort parameter
    let sortOption = {};
    if (sort === 'newest' || sort === '-date') {
      sortOption = { date: -1 };
    } else if (sort === 'oldest' || sort === 'date') {
      sortOption = { date: 1 };
    } else if (sort === '-amount') {
      sortOption = { amount: -1 };
    } else if (sort === 'amount') {
      sortOption = { amount: 1 };
    } else {
      sortOption = { date: -1 };
    }

    // Pagination
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    const [transactions, total] = await Promise.all([
      Transaction.find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Transaction.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: transactions,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new transaction
 * @route   POST /api/transactions
 * @access  Private
 */
const createTransaction = async (req, res, next) => {
  try {
    const { type, amount, category, description, date } = req.body;

    const transaction = await Transaction.create({
      userId: req.user._id,
      type,
      amount: Number(amount),
      category,
      description: description.trim(),
      date: date || new Date(),
    });

    res.status(201).json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a transaction
 * @route   PUT /api/transactions/:id
 * @access  Private
 */
const updateTransaction = async (req, res, next) => {
  try {
    let transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    // Verify ownership
    if (transaction.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this transaction',
      });
    }

    // Update fields
    const { type, amount, category, description, date } = req.body;
    transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      {
        type: type || transaction.type,
        amount: amount ? Number(amount) : transaction.amount,
        category: category || transaction.category,
        description: description ? description.trim() : transaction.description,
        date: date || transaction.date,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a transaction
 * @route   DELETE /api/transactions/:id
 * @access  Private
 */
const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    // Verify ownership
    if (transaction.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this transaction',
      });
    }

    await Transaction.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Transaction deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};
