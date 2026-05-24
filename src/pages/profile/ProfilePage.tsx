import React, { useState } from 'react';
import { Save, Camera, Lock, Bell, Shield, Activity } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { cn } from '../../utils/cn';

type ProfileTab = 'info' | 'security' | 'notifications';

export const ProfilePage: React.FC = () => {
  const { currentUser, addToast } = useApp();
  const { activityLogs } = useData();
  const [activeTab, setActiveTab] = useState<ProfileTab>('info');
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
  });
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const userLogs = activityLogs.filter(l => l.userId === currentUser?.id).slice(0, 5);

  const handleSaveProfile = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    addToast('success', 'Profile updated successfully');
  };

  const handleChangePassword = async () => {
    if (!passwordForm.current) { addToast('error', 'Current password is required'); return; }
    if (passwordForm.new !== passwordForm.confirm) { addToast('error', 'New passwords do not match'); return; }
    if (passwordForm.new.length < 8) { addToast('error', 'New password must be at least 8 characters'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    setPasswordForm({ current: '', new: '', confirm: '' });
    addToast('success', 'Password changed successfully');
  };

  const tabs: { id: ProfileTab; label: string; icon: React.ElementType }[] = [
    { id: 'info', label: 'Profile Info', icon: Shield },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <AdminLayout title="My Profile" breadcrumbs={[{ label: 'Home' }, { label: 'Profile' }]}>
      <div className="max-w-3xl mx-auto">
        {/* Profile Header */}
        <Card className="mb-5">
          <div className="flex items-start gap-5">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {currentUser?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-md hover:bg-indigo-700 transition-colors">
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{currentUser?.name}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{currentUser?.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="purple" size="sm" className="capitalize">
                      <Shield className="w-3 h-3 mr-1 inline" />
                      {currentUser?.role.replace('_', ' ')}
                    </Badge>
                    <Badge variant={currentUser?.status === 'active' ? 'success' : 'danger'} size="sm" className="capitalize">
                      {currentUser?.status}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-6 mt-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{userLogs.length}</p>
                  <p className="text-xs text-gray-400">Activities</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{currentUser?.createdAt}</p>
                  <p className="text-xs text-gray-400">Joined</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{currentUser?.lastLogin || 'Today'}</p>
                  <p className="text-xs text-gray-400">Last Login</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-5">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium transition-all',
                activeTab === tab.id
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'info' && (
          <div className="space-y-5">
            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Personal Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Full Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                  <Input label="Email Address" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Phone Number" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                  <Input label="Address" value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} />
                </div>
              </div>
              <div className="flex justify-end mt-5">
                <Button loading={loading} icon={<Save className="w-4 h-4" />} onClick={handleSaveProfile}>
                  Save Changes
                </Button>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
              </div>
              {userLogs.length > 0 ? (
                <div className="space-y-3">
                  {userLogs.map(log => (
                    <div key={log.id} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{log.details}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{log.createdAt}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400 text-center py-4">No recent activity</p>
              )}
            </Card>
          </div>
        )}

        {activeTab === 'security' && (
          <Card>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-5">Change Password</h3>
            <div className="space-y-4">
              <Input label="Current Password" type="password" value={passwordForm.current} onChange={e => setPasswordForm(p => ({ ...p, current: e.target.value }))} placeholder="Enter current password" />
              <Input label="New Password" type="password" value={passwordForm.new} onChange={e => setPasswordForm(p => ({ ...p, new: e.target.value }))} placeholder="Min 8 characters" />
              <Input label="Confirm New Password" type="password" value={passwordForm.confirm} onChange={e => setPasswordForm(p => ({ ...p, confirm: e.target.value }))} placeholder="Repeat new password" />
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl">
                <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">Password Requirements:</p>
                <ul className="space-y-1">
                  {['At least 8 characters', 'One uppercase letter', 'One number', 'One special character'].map(req => (
                    <li key={req} className="flex items-center gap-2 text-xs text-blue-700 dark:text-blue-400">
                      <svg className="w-3.5 h-3.5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-end">
                <Button loading={loading} icon={<Lock className="w-4 h-4" />} onClick={handleChangePassword}>
                  Update Password
                </Button>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'notifications' && (
          <Card>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-5">Notification Preferences</h3>
            <div className="space-y-4">
              {[
                { label: 'New Orders', desc: 'Receive notifications for new order placements', enabled: true },
                { label: 'Order Status Updates', desc: 'Get notified when order status changes', enabled: true },
                { label: 'Low Stock Alerts', desc: 'Alert when product stock falls below threshold', enabled: true },
                { label: 'New User Registrations', desc: 'Notify when new users sign up', enabled: false },
                { label: 'System Updates', desc: 'Receive system maintenance and update notifications', enabled: false },
                { label: 'Weekly Reports', desc: 'Weekly summary of sales and activity', enabled: true },
              ].map((notif, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{notif.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{notif.desc}</p>
                  </div>
                  <button className={cn(
                    'w-11 h-6 rounded-full transition-colors relative flex-shrink-0',
                    notif.enabled ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'
                  )}>
                    <span className={cn(
                      'absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform',
                      notif.enabled ? 'translate-x-5' : 'translate-x-0.5'
                    )} />
                  </button>
                </div>
              ))}
              <div className="flex justify-end mt-2">
                <Button icon={<Save className="w-4 h-4" />} onClick={() => addToast('success', 'Notification preferences saved')}>
                  Save Preferences
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
};
