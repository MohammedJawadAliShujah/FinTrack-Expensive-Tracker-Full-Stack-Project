import { useState } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';
import { CATEGORIES } from '../../utils/helpers';
import {
  DollarSign,
  FileText,
  Calendar,
  Tag,
  ArrowUpCircle,
  ArrowDownCircle,
} from 'lucide-react';

/**
 * Transaction form for creating and editing transactions
 * Supports both income and expense types
 */
export default function TransactionForm({
  onSubmit,
  initialData = null,
  loading = false,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    type: initialData?.type || 'expense',
    amount: initialData?.amount?.toString() || '',
    category: initialData?.category || 'other',
    description: initialData?.description || '',
    date: initialData?.date
      ? new Date(initialData.date).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        amount: Number(formData.amount),
      });
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  // Filter categories based on type
  const filteredCategories = Object.entries(CATEGORIES).filter(([key]) => {
    if (formData.type === 'income') {
      return ['salary', 'freelance', 'investment', 'other'].includes(key);
    }
    return !['salary', 'freelance', 'investment'].includes(key);
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Type Toggle */}
      <div className="flex gap-2 p-1 rounded-xl" style={{ background: 'var(--color-surface-secondary)' }}>
        <button
          type="button"
          onClick={() => handleChange('type', 'income')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
            formData.type === 'income'
              ? 'text-white shadow-md'
              : ''
          }`}
          style={
            formData.type === 'income'
              ? { background: 'var(--color-income)', color: 'white' }
              : { color: 'var(--color-text-secondary)' }
          }
        >
          <ArrowUpCircle className="w-4 h-4" />
          Income
        </button>
        <button
          type="button"
          onClick={() => handleChange('type', 'expense')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
            formData.type === 'expense'
              ? 'text-white shadow-md'
              : ''
          }`}
          style={
            formData.type === 'expense'
              ? { background: 'var(--color-expense)', color: 'white' }
              : { color: 'var(--color-text-secondary)' }
          }
        >
          <ArrowDownCircle className="w-4 h-4" />
          Expense
        </button>
      </div>

      {/* Amount */}
      <Input
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        value={formData.amount}
        onChange={(e) => handleChange('amount', e.target.value)}
        icon={DollarSign}
        error={errors.amount}
      />

      {/* Category */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
          Category
        </label>
        <div className="relative">
          <Tag
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5"
            style={{ color: 'var(--color-text-secondary)' }}
          />
          <select
            value={formData.category}
            onChange={(e) => handleChange('category', e.target.value)}
            className="input-field pl-11 cursor-pointer appearance-none"
          >
            {filteredCategories.map(([key, cat]) => (
              <option key={key} value={key}>
                {cat.emoji} {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Description */}
      <Input
        label="Description"
        type="text"
        placeholder="What was this for?"
        value={formData.description}
        onChange={(e) => handleChange('description', e.target.value)}
        icon={FileText}
        error={errors.description}
        maxLength={200}
      />

      {/* Date */}
      <Input
        label="Date"
        type="date"
        value={formData.date}
        onChange={(e) => handleChange('date', e.target.value)}
        icon={Calendar}
        error={errors.date}
      />

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
        )}
        <Button type="submit" loading={loading} className="flex-1">
          {initialData ? 'Update' : 'Add'} Transaction
        </Button>
      </div>
    </form>
  );
}
