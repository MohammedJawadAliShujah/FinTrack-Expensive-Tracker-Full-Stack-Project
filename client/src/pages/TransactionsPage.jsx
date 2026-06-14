import { useState, useEffect, useCallback } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import TransactionForm from '../components/transactions/TransactionForm';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import { SkeletonList } from '../components/common/Skeleton';
import {
  Plus,
  Search,
  Filter,
  Trash2,
  Edit3,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  formatCurrency,
  formatDate,
  getCategoryInfo,
  CATEGORIES,
} from '../utils/helpers';
import toast from 'react-hot-toast';

/**
 * Transactions page with search, filters, CRUD operations, and pagination
 */
export default function TransactionsPage() {
  const {
    transactions,
    pagination,
    loading,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions();

  const [showModal, setShowModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    type: 'all',
    sort: 'newest',
    page: 1,
  });
  const [showFilters, setShowFilters] = useState(false);

  const loadTransactions = useCallback(() => {
    const params = {
      page: filters.page,
      limit: 10,
      sort: filters.sort,
    };
    if (filters.search) params.search = filters.search;
    if (filters.category !== 'all') params.category = filters.category;
    if (filters.type !== 'all') params.type = filters.type;
    fetchTransactions(params);
  }, [filters, fetchTransactions]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const handleCreate = async (data) => {
    try {
      await createTransaction(data);
      toast.success('Transaction added! 🎉');
      setShowModal(false);
      loadTransactions();
    } catch {
      toast.error('Failed to add transaction');
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateTransaction(editingTransaction._id, data);
      toast.success('Transaction updated! ✅');
      setEditingTransaction(null);
      setShowModal(false);
      loadTransactions();
    } catch {
      toast.error('Failed to update transaction');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?'))
      return;
    try {
      await deleteTransaction(id);
      toast.success('Transaction deleted');
      loadTransactions();
    } catch {
      toast.error('Failed to delete transaction');
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setShowModal(true);
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: 'all',
      type: 'all',
      sort: 'newest',
      page: 1,
    });
  };

  const hasActiveFilters =
    filters.search ||
    filters.category !== 'all' ||
    filters.type !== 'all';

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2
            className="text-xl font-bold lg:hidden"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Transactions
          </h2>
        </div>
        <Button
          icon={Plus}
          onClick={() => {
            setEditingTransaction(null);
            setShowModal(true);
          }}
        >
          Add Transaction
        </Button>
      </div>

      {/* Search & Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{ color: 'var(--color-text-secondary)' }}
            />
            <input
              type="text"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value, page: 1 })
              }
              className="input-field pl-10"
            />
          </div>

          {/* Filter & Sort Buttons */}
          <div className="flex gap-2">
            <Button
              variant={showFilters ? 'primary' : 'secondary'}
              icon={Filter}
              onClick={() => setShowFilters(!showFilters)}
              size="sm"
            >
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-white ml-1" />
              )}
            </Button>
            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters({ ...filters, sort: e.target.value, page: 1 })
              }
              className="input-field !w-auto !py-2 text-sm cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="-amount">Highest Amount</option>
              <option value="amount">Lowest Amount</option>
            </select>
          </div>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t animate-slide-down" style={{ borderColor: 'var(--color-border)' }}>
            <select
              value={filters.type}
              onChange={(e) =>
                setFilters({ ...filters, type: e.target.value, page: 1 })
              }
              className="input-field !w-auto !py-2 text-sm cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select
              value={filters.category}
              onChange={(e) =>
                setFilters({ ...filters, category: e.target.value, page: 1 })
              }
              className="input-field !w-auto !py-2 text-sm cursor-pointer"
            >
              <option value="all">All Categories</option>
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <option key={key} value={key}>
                  {cat.emoji} {cat.label}
                </option>
              ))}
            </select>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" icon={X} onClick={clearFilters}>
                Clear
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Transaction List */}
      {loading ? (
        <SkeletonList count={5} />
      ) : transactions.length === 0 ? (
        <EmptyState
          title="No transactions found"
          description={
            hasActiveFilters
              ? 'Try adjusting your search or filters.'
              : 'Get started by adding your first transaction.'
          }
          action={() => {
            if (hasActiveFilters) {
              clearFilters();
            } else {
              setEditingTransaction(null);
              setShowModal(true);
            }
          }}
          actionLabel={hasActiveFilters ? 'Clear Filters' : 'Add Transaction'}
        />
      ) : (
        <div className="space-y-2">
          {transactions.map((t) => {
            const cat = getCategoryInfo(t.category);
            return (
              <div
                key={t._id}
                className="glass-card p-4 flex items-center gap-3 group transition-all duration-200"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: 'var(--color-surface-secondary)' }}
                >
                  {cat.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold truncate"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {t.description}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                    {cat.label} · {formatDate(t.date)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right mr-2">
                    <p
                      className="text-sm font-bold"
                      style={{
                        color:
                          t.type === 'income'
                            ? 'var(--color-income)'
                            : 'var(--color-expense)',
                      }}
                    >
                      {t.type === 'income' ? '+' : '-'}
                      {formatCurrency(t.amount)}
                    </p>
                    <span
                      className={`badge text-[10px] ${
                        t.type === 'income' ? 'badge-income' : 'badge-expense'
                      }`}
                    >
                      {t.type}
                    </span>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(t)}
                      className="p-2 rounded-lg transition-colors cursor-pointer"
                      style={{ color: 'var(--color-text-secondary)' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--color-surface-secondary)';
                        e.currentTarget.style.color = 'var(--color-primary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--color-text-secondary)';
                      }}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(t._id)}
                      className="p-2 rounded-lg transition-colors cursor-pointer"
                      style={{ color: 'var(--color-text-secondary)' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--color-expense-light)';
                        e.currentTarget.style.color = 'var(--color-expense)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--color-text-secondary)';
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <Button
            variant="secondary"
            size="sm"
            icon={ChevronLeft}
            disabled={filters.page <= 1}
            onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
          >
            Prev
          </Button>
          <span
            className="text-sm font-medium px-4"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Page {pagination.page} of {pagination.pages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={filters.page >= pagination.pages}
            onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingTransaction(null);
        }}
        title={editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
      >
        <TransactionForm
          key={editingTransaction?._id || 'new'}
          onSubmit={editingTransaction ? handleUpdate : handleCreate}
          initialData={editingTransaction}
          loading={loading}
          onCancel={() => {
            setShowModal(false);
            setEditingTransaction(null);
          }}
        />
      </Modal>
    </div>
  );
}
