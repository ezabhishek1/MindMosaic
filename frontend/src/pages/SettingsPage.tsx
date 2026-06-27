// src/pages/SettingsPage.tsx
import { useAuth } from '../context/AuthContext';
import { Settings as SettingsIcon, Shield, Bell, User as UserIcon, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">
          <SettingsIcon size={28} style={{ display: 'inline', marginRight: '0.75rem' }} />
          Settings
        </h1>
        <p className="page-subtitle">Manage your account and privacy preferences.</p>
      </div>

      <div className="grid-2 stagger-children">
        {/* Profile */}
        <div className="card">
          <div className="card-header">
            <div className="card-title flex items-center gap-sm">
              <UserIcon size={20} className="text-primary-400" />
              Profile
            </div>
          </div>
          <div className="flex flex-col gap-md text-sm">
            <div>
              <span className="text-muted">Name:</span> <br/>
              <strong>{user?.name}</strong>
            </div>
            <div>
              <span className="text-muted">Email:</span> <br/>
              <strong>{user?.email}</strong>
            </div>
            <div>
              <span className="text-muted">Exam Type:</span> <br/>
              <strong>{user?.exam_type}</strong>
            </div>
            <div>
              <span className="text-muted">Days until exam:</span> <br/>
              <strong>{user?.days_until_exam !== undefined && user?.days_until_exam !== null ? user.days_until_exam : 'Not set'}</strong>
            </div>
          </div>
        </div>

        {/* Privacy & Safety */}
        <div className="card">
          <div className="card-header">
            <div className="card-title flex items-center gap-sm">
              <Shield size={20} className="text-primary-400" />
              Privacy & Safety
            </div>
          </div>
          <div className="flex flex-col gap-md text-sm">
            <div className="flex justify-between items-center">
              <div>
                <strong>Data Encryption</strong>
                <div className="text-muted text-xs">Your journal entries are encrypted at rest.</div>
              </div>
              <span className="insight-badge positive">Active</span>
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <strong>Safety Escalation</strong>
                <div className="text-muted text-xs">Auto-detect crisis keywords.</div>
              </div>
              <span className="insight-badge positive">Enabled</span>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <strong>Guardian Notifications</strong>
                <div className="text-muted text-xs">Notify parents on severe distress.</div>
              </div>
              <span className="insight-badge neutral">Disabled</span>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <div className="card-header">
            <div className="card-title flex items-center gap-sm">
              <Bell size={20} className="text-primary-400" />
              Notifications
            </div>
          </div>
          <p className="text-sm text-muted mb-md">Manage your notification preferences.</p>
          <div className="flex flex-col gap-sm">
             <label className="flex items-center gap-sm text-sm">
                <input type="checkbox" defaultChecked /> Daily check-in reminders
             </label>
             <label className="flex items-center gap-sm text-sm">
                <input type="checkbox" defaultChecked /> Weekly insight reports
             </label>
          </div>
        </div>
      </div>

      <div className="mt-xl">
        <button onClick={handleLogout} className="btn btn-danger">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
}
