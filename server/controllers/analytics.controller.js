const Transaction = require('../models/Transaction');

/**
 * @desc    Get financial summary (total income, expenses, balance)
 * @route   GET /api/analytics/summary
 * @access  Private
 */
const getSummary = async (req, res, next) => {
  try {
    const result = await Transaction.aggregate([
      { $match: { userId: req.user._id } },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);

    let totalIncome = 0;
    let totalExpenses = 0;
    let incomeCount = 0;
    let expenseCount = 0;

    result.forEach((item) => {
      if (item._id === 'income') {
        totalIncome = item.total;
        incomeCount = item.count;
      } else if (item._id === 'expense') {
        totalExpenses = item.total;
        expenseCount = item.count;
      }
    });

    // Get recent transactions
    const recentTransactions = await Transaction.find({ userId: req.user._id })
      .sort({ date: -1 })
      .limit(5)
      .lean();

    res.status(200).json({
      success: true,
      data: {
        totalIncome,
        totalExpenses,
        balance: totalIncome - totalExpenses,
        totalTransactions: incomeCount + expenseCount,
        incomeCount,
        expenseCount,
        recentTransactions,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get category-wise expense breakdown
 * @route   GET /api/analytics/categories
 * @access  Private
 */
const getCategoryBreakdown = async (req, res, next) => {
  try {
    const { type = 'expense' } = req.query;

    const result = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          type: type,
        },
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
    ]);

    // Calculate percentage for each category
    const grandTotal = result.reduce((sum, item) => sum + item.total, 0);
    const categories = result.map((item) => ({
      category: item._id,
      total: item.total,
      count: item.count,
      percentage: grandTotal > 0 ? ((item.total / grandTotal) * 100).toFixed(1) : 0,
    }));

    res.status(200).json({
      success: true,
      data: {
        categories,
        grandTotal,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get monthly income vs expenses data
 * @route   GET /api/analytics/monthly
 * @access  Private
 * @query   year (optional, defaults to current year)
 */
const getMonthlyData = async (req, res, next) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();

    const result = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          date: {
            $gte: new Date(`${year}-01-01`),
            $lte: new Date(`${year}-12-31T23:59:59.999Z`),
          },
        },
      },
      {
        $group: {
          _id: {
            month: { $month: '$date' },
            type: '$type',
          },
          total: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.month': 1 } },
    ]);

    // Build monthly data array (12 months)
    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];

    const monthlyData = monthNames.map((name, index) => {
      const monthNum = index + 1;
      const incomeEntry = result.find(
        (r) => r._id.month === monthNum && r._id.type === 'income'
      );
      const expenseEntry = result.find(
        (r) => r._id.month === monthNum && r._id.type === 'expense'
      );

      return {
        month: name,
        monthNumber: monthNum,
        income: incomeEntry ? incomeEntry.total : 0,
        expenses: expenseEntry ? expenseEntry.total : 0,
        net: (incomeEntry ? incomeEntry.total : 0) - (expenseEntry ? expenseEntry.total : 0),
      };
    });

    res.status(200).json({
      success: true,
      data: {
        year,
        monthlyData,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSummary, getCategoryBreakdown, getMonthlyData };
