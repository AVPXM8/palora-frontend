import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Video, Calendar, Clock, DollarSign, Users } from 'lucide-react';

export default function ProfessionalDashboard() {
  return (
    <div className="min-h-screen bg-surface p-8 max-w-7xl mx-auto pt-24">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="font-headline text-4xl font-extrabold text-[#2C3E50] mb-2">Professional Portal</h1>
          <p className="text-on-surface-variant text-lg">Manage your schedule, earnings, and client roster.</p>
        </div>
        <div className="flex items-center gap-3 bg-green-100 text-green-800 px-4 py-2 rounded-full font-bold text-sm border border-green-200">
          <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse" /> Accepting Patients
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-surface-container-lowest p-6 rounded-2xl tinted-shadow md:col-span-1">
          <div className="text-on-surface-variant mb-2 font-bold uppercase text-xs tracking-wider">Today's Sessions</div>
          <div className="text-4xl font-black text-primary mb-2 flex items-center gap-2">4 <CheckCircle2 className="w-6 h-6 text-green-500" /></div>
          <div className="text-sm text-on-surface-variant">2 Completed, 2 Upcoming</div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-2xl tinted-shadow md:col-span-1">
          <div className="text-on-surface-variant mb-2 font-bold uppercase text-xs tracking-wider">Active Patients</div>
          <div className="text-4xl font-black text-secondary mb-2 flex items-center gap-2">12 <Users className="w-6 h-6 text-secondary" /></div>
          <div className="text-sm text-on-surface-variant">2 new this week</div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-2xl tinted-shadow md:col-span-2 relative overflow-hidden">
          <div className="text-on-surface-variant mb-2 font-bold uppercase text-xs tracking-wider relative z-10">Monthly Earnings</div>
          <div className="text-4xl font-black text-emerald-600 mb-2 relative z-10">$3,450</div>
          <div className="text-sm text-on-surface-variant relative z-10">+12% vs last month</div>
          <DollarSign className="w-48 h-48 absolute -right-10 -bottom-10 text-emerald-50 opacity-50 z-0" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="font-headline text-2xl font-bold mb-6">Upcoming Appointments</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-2xl tinted-shadow flex flex-col sm:flex-row justify-between sm:items-center gap-4 border border-outline/10 hover:border-primary/20 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">JD</div>
                  <div>
                    <h3 className="font-bold text-lg text-on-surface">Jane Doe {i === 1 && <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full ml-2">URGENT</span>}</h3>
                    <p className="text-sm text-on-surface-variant flex items-center gap-2"><Clock className="w-3 h-3" /> Today, {1 + i}:00 PM • Video Call</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="font-bold rounded-full">View Notes</Button>
                  <Button className="bg-secondary hover:bg-secondary/90 text-on-secondary font-bold rounded-full gap-2"><Video className="w-4 h-4" /> Connect</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-headline text-2xl font-bold mb-6">Action Items</h2>
          <div className="bg-[#FFF9F0] p-6 rounded-2xl border border-yellow-200 tinted-shadow space-y-4">
            <div className="flex gap-4 items-start pb-4 border-b border-yellow-200">
              <span className="material-symbols-outlined text-yellow-600">rate_review</span>
              <div>
                <h4 className="font-bold text-on-surface">Review 2 session transcripts</h4>
                <p className="text-sm text-on-surface-variant mt-1">Pending approval from your previous appointments.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start pb-4 border-b border-yellow-200">
              <span className="material-symbols-outlined text-yellow-600">settings_account_box</span>
              <div>
                <h4 className="font-bold text-on-surface">Update Practitioner License</h4>
                <p className="text-sm text-on-surface-variant mt-1">Your State Board license expires in 30 days.</p>
              </div>
            </div>
            <Link href="/" className="block mt-4 text-center text-sm font-bold text-primary hover:underline">
              View all actions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
