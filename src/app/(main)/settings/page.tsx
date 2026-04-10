'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Settings2, Bell, Shield, CreditCard, User } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

export default function SettingsPage() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');

  const names = user?.name?.split(' ') || ['User'];
  const userFirstName = names[0];
  const userLastName = names.length > 1 ? names.slice(1).join(' ') : '';
  const email = user?.email || '';

  const navItems = [
    { id: 'profile', icon: User, label: 'Account Profile' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'security', icon: Shield, label: 'Security & Privacy' },
    { id: 'billing', icon: CreditCard, label: 'Subscription' },
  ];

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto pt-20 md:pt-24 min-h-screen">
      <div className="mb-10">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-[#2C3E50] mb-2 flex items-center gap-3">
          <Settings2 className="w-8 h-8 text-primary" /> Preferences
        </h1>
        <p className="text-on-surface-variant text-lg">Manage your account, privacy, and app settings.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 shrink-0 space-y-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === item.id 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-on-surface hover:bg-surface-variant hover:text-primary'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </div>

        {/* Settings Content Area */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <Card className="p-6 rounded-2xl bg-surface-container-lowest border-none tinted-shadow">
                <h3 className="font-headline text-xl font-bold mb-6">Personal Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-on-surface-variant mb-1">First Name</label>
                      <input type="text" defaultValue={userFirstName} className="w-full p-3 bg-surface-variant/30 rounded-xl border border-outline/20 focus:outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-on-surface-variant mb-1">Last Name</label>
                      <input type="text" defaultValue={userLastName} className="w-full p-3 bg-surface-variant/30 rounded-xl border border-outline/20 focus:outline-none focus:border-primary" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface-variant mb-1">Email Address</label>
                    <input type="email" defaultValue={email} className="w-full p-3 bg-surface-variant/30 rounded-xl border border-outline/20 focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface-variant mb-1">Timezone</label>
                    <select className="w-full p-3 bg-surface-variant/30 rounded-xl border border-outline/20 focus:outline-none focus:border-primary">
                      <option>Pacific Time (PT)</option>
                      <option>Eastern Time (ET)</option>
                      <option>Central European Time (CET)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-8 flex justify-end">
                  <Button className="bg-primary text-white rounded-full px-8 font-bold">Save Changes</Button>
                </div>
              </Card>

              <Card className="p-6 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/50 tinted-shadow">
                <h3 className="font-headline text-xl font-bold text-red-700 dark:text-red-400 mb-2">Danger Zone</h3>
                <p className="text-red-600/80 dark:text-red-400/80 text-sm mb-4">Permanently delete your account and all associated data. This action cannot be undone.</p>
                <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-100 hover:text-red-700 rounded-full font-bold">
                  Delete Account
                </Button>
              </Card>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <Card className="p-6 rounded-2xl bg-surface-container-lowest border-none tinted-shadow">
                <h3 className="font-headline text-xl font-bold mb-6">Email Notifications</h3>
                <div className="space-y-6">
                  {[
                    { title: 'Therapist Messages', desc: 'When your matched professional sends you a chat or note.' },
                    { title: 'Appointment Reminders', desc: '1 hour and 24 hours before your scheduled session.' },
                    { title: 'Daily Insights', desc: 'Your AI-generated daily mood analysis and journaling prompts.' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start justify-between">
                      <div>
                        <div className="font-bold text-on-surface">{item.title}</div>
                        <div className="text-sm text-on-surface-variant">{item.desc}</div>
                      </div>
                      <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${i !== 2 ? 'bg-primary' : 'bg-surface-variant'}`}>
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${i !== 2 ? 'translate-x-6' : 'translate-x-0'}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <Card className="p-6 rounded-2xl bg-surface-container-lowest border-none tinted-shadow">
                <h3 className="font-headline text-xl font-bold mb-6">Session Security</h3>
                <div className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100 dark:border-green-900/50 mb-6">
                  <Shield className="w-8 h-8 text-green-600" />
                  <div>
                    <h4 className="font-bold text-green-900 dark:text-green-400">End-to-End Encryption is Active</h4>
                    <p className="text-sm text-green-700 dark:text-green-500/80">Your chat logs and journals are structurally opaque to Palora systems.</p>
                  </div>
                </div>
                
                <h3 className="font-headline text-lg font-bold mb-4 mt-8">Change Password</h3>
                <div className="space-y-4 max-w-sm">
                  <input type="password" placeholder="Current Password" className="w-full p-3 bg-surface-variant/30 rounded-xl border border-outline/20 focus:outline-none focus:border-primary" />
                  <input type="password" placeholder="New Password" className="w-full p-3 bg-surface-variant/30 rounded-xl border border-outline/20 focus:outline-none focus:border-primary" />
                  <Button className="w-full bg-primary text-white rounded-xl font-bold">Update Password</Button>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <Card className="p-6 rounded-2xl bg-surface-container-lowest border-none tinted-shadow overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-bl-[100px] -z-0" />
                <div className="relative z-10">
                  <div className="inline-block bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">Current Plan</div>
                  <h3 className="font-headline text-3xl font-black mb-2 flex items-baseline gap-2">Palora Free <span className="text-sm font-medium text-on-surface-variant">/ forever</span></h3>
                  <p className="text-on-surface-variant mb-6 max-w-md">You currently have access to our baseline AI companion, mood tracking, and limited community features.</p>

                  <div className="bg-gradient-to-r from-primary to-emerald-700 p-6 rounded-xl text-white tinted-shadow">
                    <h4 className="font-bold text-xl mb-2 flex items-center gap-2">Upgrade to Premium</h4>
                    <ul className="text-sm space-y-2 mb-6 opacity-90">
                      <li>• 4x 45-minute live therapy sessions monthly</li>
                      <li>• Priority algorithmic matching algorithm</li>
                      <li>• Deep AI insight analysis on journals</li>
                    </ul>
                    <Button className="bg-white text-primary hover:bg-slate-50 rounded-full font-bold px-8">Upgrade for $199/mo</Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
