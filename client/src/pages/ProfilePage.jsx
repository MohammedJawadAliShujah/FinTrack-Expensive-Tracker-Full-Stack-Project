import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import authService from '../services/auth.service';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { User, Mail, Calendar, Edit3, Save } from 'lucide-react';
import { formatDate } from '../utils/helpers';
import toast from 'react-hot-toast';

/**
 * Profile page — view and edit user information
 */
export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const handleSave = async () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error('Name and email are required');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.updateProfile(formData);
      updateUser(response.data);
      toast.success('Profile updated! ✅');
      setIsEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Mobile Title */}
      <h2
        className="text-xl font-bold lg:hidden"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Profile
      </h2>

      {/* Profile Card */}
      <div className="glass-card p-8">
        {/* Avatar & Name */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-white mb-4"
            style={{
              background:
                'linear-gradient(135deg, var(--color-primary), oklch(0.5 0.22 275))',
            }}
          >
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <h3
            className="text-xl font-bold"
            style={{ color: 'var(--color-text-primary)' }}
          >
            {user?.name}
          </h3>
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            {user?.email}
          </p>
          <div
            className="flex items-center gap-1 mt-2 text-xs"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <Calendar className="w-3.5 h-3.5" />
            Joined {user?.createdAt ? formatDate(user.createdAt) : 'N/A'}
          </div>
        </div>

        {/* Profile Form */}
        <div className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            icon={User}
            disabled={!isEditing}
          />
          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            icon={Mail}
            disabled={!isEditing}
          />

          <div className="flex gap-3 pt-2">
            {isEditing ? (
              <>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({
                      name: user?.name || '',
                      email: user?.email || '',
                    });
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  loading={loading}
                  icon={Save}
                  className="flex-1"
                >
                  Save Changes
                </Button>
              </>
            ) : (
              <Button
                icon={Edit3}
                onClick={() => setIsEditing(true)}
                className="w-full"
              >
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
