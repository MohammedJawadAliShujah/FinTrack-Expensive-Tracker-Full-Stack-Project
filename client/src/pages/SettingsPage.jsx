import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import authService from '../services/auth.service';
import transactionService from '../services/transaction.service';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import {
  Lock,
  Sun,
  Moon,
  Download,
  FileText,
  FileSpreadsheet,
  Shield,
} from 'lucide-react';
import { exportToPDF, exportToExcel } from '../utils/export';
import toast from 'react-hot-toast';

/**
 * Settings page — change password, theme, export data
 */
export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (!passwords.currentPassword || !passwords.newPassword) {
      toast.error('Please fill in all password fields');
      return;
    }
    if (passwords.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      // Update token
      if (response.token) {
        localStorage.setItem('token', response.token);
      }
      toast.success('Password changed successfully! 🔒');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (format) => {
    setExportLoading(true);
    try {
      // Fetch all transactions for export
      const response = await transactionService.getAll({ limit: 1000 });
      const transactions = response.data;

      if (transactions.length === 0) {
        toast.error('No transactions to export');
        return;
      }

      if (format === 'pdf') {
        exportToPDF(transactions);
        toast.success('PDF exported! 📄');
      } else {
        exportToExcel(transactions);
        toast.success('Excel exported! 📊');
      }
    } catch {
      toast.error('Failed to export data');
    } finally {
      setExportLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Mobile Title */}
      <h2
        className="text-xl font-bold lg:hidden"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Settings
      </h2>

      {/* Theme Settings */}
      <div className="glass-card p-6">
        <h3
          className="text-lg font-bold mb-4 flex items-center gap-2"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          Appearance
        </h3>
        <div
          className="flex items-center justify-between p-4 rounded-xl"
          style={{ background: 'var(--color-surface-secondary)' }}
        >
          <div>
            <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              Dark Mode
            </p>
            <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
              Toggle between light and dark theme
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="relative w-14 h-7 rounded-full transition-all duration-300 cursor-pointer"
            style={{
              background: theme === 'dark'
                ? 'var(--color-primary)'
                : 'var(--color-border)',
            }}
          >
            <div
              className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 flex items-center justify-center"
              style={{
                transform: theme === 'dark' ? 'translateX(30px)' : 'translateX(2px)',
              }}
            >
              {theme === 'dark' ? (
                <Moon className="w-3.5 h-3.5" style={{ color: 'var(--color-primary)' }} />
              ) : (
                <Sun className="w-3.5 h-3.5" style={{ color: '#f59e0b' }} />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Change Password */}
      <div className="glass-card p-6">
        <h3
          className="text-lg font-bold mb-4 flex items-center gap-2"
          style={{ color: 'var(--color-text-primary)' }}
        >
          <Shield className="w-5 h-5" />
          Security
        </h3>
        <form onSubmit={handleChangePassword} className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            placeholder="••••••••"
            value={passwords.currentPassword}
            onChange={(e) =>
              setPasswords({ ...passwords, currentPassword: e.target.value })
            }
            icon={Lock}
          />
          <Input
            label="New Password"
            type="password"
            placeholder="••••••••"
            value={passwords.newPassword}
            onChange={(e) =>
              setPasswords({ ...passwords, newPassword: e.target.value })
            }
            icon={Lock}
          />
          <Input
            label="Confirm New Password"
            type="password"
            placeholder="••••••••"
            value={passwords.confirmPassword}
            onChange={(e) =>
              setPasswords({ ...passwords, confirmPassword: e.target.value })
            }
            icon={Lock}
          />
          <Button type="submit" loading={loading} icon={Shield}>
            Change Password
          </Button>
        </form>
      </div>

      {/* Export Data */}
      <div className="glass-card p-6">
        <h3
          className="text-lg font-bold mb-4 flex items-center gap-2"
          style={{ color: 'var(--color-text-primary)' }}
        >
          <Download className="w-5 h-5" />
          Export Data
        </h3>
        <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          Download all your transactions as a PDF report or Excel spreadsheet.
        </p>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            icon={FileText}
            onClick={() => handleExport('pdf')}
            loading={exportLoading}
          >
            Export PDF
          </Button>
          <Button
            variant="secondary"
            icon={FileSpreadsheet}
            onClick={() => handleExport('excel')}
            loading={exportLoading}
          >
            Export Excel
          </Button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="glass-card p-6" style={{ borderColor: 'var(--color-expense)' }}>
        <h3
          className="text-lg font-bold mb-2"
          style={{ color: 'var(--color-expense)' }}
        >
          Danger Zone
        </h3>
        <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          Sign out of your account on this device.
        </p>
        <Button variant="danger" onClick={logout}>
          Sign Out
        </Button>
      </div>
    </div>
  );
}
