import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState('20:00');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    alert('Settings saved successfully!');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400 font-body">Manage your account and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="liquid-glass rounded-[32px] p-8">
            <h2 className="text-2xl font-heading font-medium text-white mb-6">Profile Settings</h2>
            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  defaultValue={user?.name || ''}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  defaultValue={user?.email || ''}
                  disabled
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed"
                />
                <p className="text-xs text-gray-500 mt-1">Email cannot be changed.</p>
              </div>

              <hr className="border-white/10" />

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-4">Preferences</label>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications}
                      onChange={(e) => setNotifications(e.target.checked)}
                      className="w-5 h-5 rounded border-white/20 bg-white/5 text-accent focus:ring-accent focus:ring-offset-bg"
                    />
                    <span className="text-gray-200">Enable Email Notifications</span>
                  </label>

                  <div>
                    <span className="text-gray-200 block mb-2">Daily Reminder Time</span>
                    <input
                      type="time"
                      value={dailyReminder}
                      onChange={(e) => setDailyReminder(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-accent transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="liquid-glass-strong hover:bg-white/10 px-8 py-3 rounded-full text-white font-medium transition-all"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="liquid-glass rounded-[32px] p-8 border border-red-500/20 bg-red-500/5">
            <h2 className="text-xl font-heading font-medium text-red-400 mb-4">Danger Zone</h2>
            <p className="text-sm text-gray-400 mb-6">
              Permanently delete your account and all associated data. This action cannot be undone.
            </p>
            <button className="w-full px-4 py-3 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 transition-all font-medium">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
