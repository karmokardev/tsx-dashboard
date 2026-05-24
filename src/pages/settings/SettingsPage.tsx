import React, { useState } from 'react';
import {
  Settings, Globe, Search, Mail, Share2, Save,
  Building2, Phone, MapPin, AtSign, Eye, EyeOff
} from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Input';
import { useData } from '../../context/DataContext';
import { useApp } from '../../context/AppContext';
import { cn } from '../../utils/cn';

type Tab = 'general' | 'seo' | 'smtp' | 'social';

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'general', label: 'General', icon: Globe },
  { id: 'seo', label: 'SEO', icon: Search },
  { id: 'smtp', label: 'SMTP / Email', icon: Mail },
  { id: 'social', label: 'Social Media', icon: Share2 },
];

export const SettingsPage: React.FC = () => {
  const { settings, setSettings } = useData();
  const { addToast } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('general');
  const [form, setForm] = useState(settings);
  const [loading, setLoading] = useState(false);
  const [showSmtpPass, setShowSmtpPass] = useState(false);

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSave = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setSettings(form);
    setLoading(false);
    addToast('success', 'Settings saved successfully');
  };

  return (
    <AdminLayout title="Settings" breadcrumbs={[{ label: 'Home' }, { label: 'Settings' }]}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center">
            <Settings className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">System Settings</h2>
            <p className="text-xs text-gray-400">Configure your application settings</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-5">
          {/* Sidebar Tabs */}
          <div className="lg:w-52 flex-shrink-0">
            <Card padding="sm" className="lg:sticky top-20">
              <nav className="space-y-1">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                      activeTab === tab.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                    )}
                  >
                    <tab.icon className="w-4 h-4 flex-shrink-0" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </Card>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {activeTab === 'general' && (
              <Card>
                <div className="flex items-center gap-2 mb-5">
                  <Globe className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">General Settings</h3>
                </div>
                <div className="space-y-4">
                  {/* Logo Preview */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Site Logo</label>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                        <span className="text-2xl font-bold text-white">A</span>
                      </div>
                      <div>
                        <Button variant="outline" size="sm">Change Logo</Button>
                        <p className="text-xs text-gray-400 mt-1">PNG, JPG (max 2MB)</p>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
                    <Input label="Site Name" value={form.siteName} onChange={update('siteName')} icon={<Building2 className="w-4 h-4" />} placeholder="Your App Name" />
                  </div>
                  <Input label="Contact Email" type="email" value={form.siteEmail} onChange={update('siteEmail')} icon={<AtSign className="w-4 h-4" />} placeholder="contact@example.com" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Phone Number" value={form.phone} onChange={update('phone')} icon={<Phone className="w-4 h-4" />} placeholder="+1-555-0100" />
                    <Input label="Address" value={form.address} onChange={update('address')} icon={<MapPin className="w-4 h-4" />} placeholder="123 Main St" />
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'seo' && (
              <Card>
                <div className="flex items-center gap-2 mb-5">
                  <Search className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">SEO Settings</h3>
                </div>
                <div className="space-y-4">
                  <Input label="Meta Title" value={form.metaTitle} onChange={update('metaTitle')} placeholder="Page title for search engines" hint={`${form.metaTitle.length}/60 characters`} />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Meta Description</label>
                    <textarea
                      value={form.metaDescription} onChange={update('metaDescription')}
                      rows={3} placeholder="Brief description for search engines..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors resize-none"
                    />
                    <p className="text-xs text-gray-400 mt-1">{form.metaDescription.length}/160 characters</p>
                  </div>
                  <Input label="Meta Keywords" value={form.metaKeywords} onChange={update('metaKeywords')} placeholder="admin, dashboard, management" hint="Separate keywords with commas" />

                  {/* SEO Preview */}
                  <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Search Preview</p>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                      <p className="text-blue-600 text-base font-medium line-clamp-1">{form.metaTitle || 'Site Title'}</p>
                      <p className="text-emerald-600 text-xs mt-0.5">https://adminpro.io</p>
                      <p className="text-gray-500 text-sm mt-1 line-clamp-2">{form.metaDescription || 'Meta description will appear here...'}</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'smtp' && (
              <Card>
                <div className="flex items-center gap-2 mb-5">
                  <Mail className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">SMTP Email Settings</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                    <p className="text-sm text-amber-700 dark:text-amber-300">Configure SMTP settings to enable email notifications, password resets, and user verification emails.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Mail Host" value={form.smtpHost} onChange={update('smtpHost')} placeholder="smtp.mailgun.org" />
                    <Input label="Port" type="number" value={form.smtpPort} onChange={update('smtpPort')} placeholder="587" />
                  </div>
                  <Input label="Username" value={form.smtpUser} onChange={update('smtpUser')} icon={<AtSign className="w-4 h-4" />} placeholder="postmaster@domain.com" />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
                    <div className="relative">
                      <input
                        type={showSmtpPass ? 'text' : 'password'}
                        value={form.smtpPass} onChange={update('smtpPass')}
                        placeholder="SMTP password"
                        className="w-full pl-3.5 pr-10 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                      />
                      <button type="button" onClick={() => setShowSmtpPass(!showSmtpPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        {showSmtpPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <Select
                    label="Encryption"
                    value={form.smtpEncryption}
                    onChange={update('smtpEncryption')}
                    options={[{ value: 'TLS', label: 'TLS' }, { value: 'SSL', label: 'SSL' }, { value: 'none', label: 'None' }]}
                  />
                  <div className="pt-2">
                    <Button variant="outline" size="sm" icon={<Mail className="w-4 h-4" />}>
                      Send Test Email
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'social' && (
              <Card>
                <div className="flex items-center gap-2 mb-5">
                  <Share2 className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Social Media Links</h3>
                </div>
                <div className="space-y-4">
                  {[
                    { key: 'facebook', label: 'Facebook URL', placeholder: 'https://facebook.com/yourpage', color: 'text-blue-600', emoji: '📘' },
                    { key: 'twitter', label: 'Twitter / X URL', placeholder: 'https://twitter.com/yourhandle', color: 'text-sky-500', emoji: '🐦' },
                    { key: 'instagram', label: 'Instagram URL', placeholder: 'https://instagram.com/yourprofile', color: 'text-pink-500', emoji: '📸' },
                    { key: 'youtube', label: 'YouTube URL', placeholder: 'https://youtube.com/yourchannel', color: 'text-red-500', emoji: '📺' },
                  ].map(social => (
                    <div key={social.key} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-xl flex-shrink-0">
                        {social.emoji}
                      </div>
                      <div className="flex-1">
                        <Input
                          label={social.label}
                          value={form[social.key as keyof typeof form] as string}
                          onChange={update(social.key as keyof typeof form)}
                          placeholder={social.placeholder}
                          type="url"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setForm(settings)}>Reset Changes</Button>
              <Button loading={loading} icon={<Save className="w-4 h-4" />} onClick={handleSave}>Save Settings</Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
