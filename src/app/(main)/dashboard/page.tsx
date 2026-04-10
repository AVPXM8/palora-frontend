'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageCircle, Calendar, Heart, TrendingUp, Sparkles, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';
import { moodService } from '@/lib/services/moodService';
import { journalService } from '@/lib/services/journalService';
import { toast } from 'sonner';

import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const { user } = useAuthStore();
  const [recentMood, setRecentMood] = useState<any>(null);
  const [recentJournal, setRecentJournal] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const moods = await moodService.getMoodHistory(7);
        if (moods && moods.length > 0) {
          setRecentMood(moods[0]);
        }
        
        const journals = await journalService.getAll();
        if (journals && journals.length > 0) {
          setRecentJournal(journals[0]);
        }
      } catch (error) {
        console.error('Error fetching dashboard summary', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSummary();
  }, []);

  const firstName = user?.name?.split(' ')[0] || 'there';

  if (isLoading) {
    return (
      <div className="p-6 md:p-10 max-w-6xl mx-auto pb-24 md:pb-10">
        <header className="mb-10">
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-5 w-48" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[1, 2, 3, 4].map(idx => (
            <Skeleton key={idx} className="h-40 rounded-2xl" />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-24 rounded-2xl w-full" />
            <Skeleton className="h-24 rounded-2xl w-full" />
          </div>
          <div>
            <Skeleton className="h-72 rounded-2xl w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto pb-24 md:pb-10">
      <header className="mb-10">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-[#2C3E50]">
          Welcome back, {firstName}!
        </h1>
        <div className="flex items-center gap-2 mt-2 text-on-surface-variant">
          <span>How are you feeling today?</span>
          <span className="material-symbols-outlined text-[#F7DC6F]" style={{ fontVariationSettings: "'FILL' 1" }}>light_mode</span>
        </div>
      </header>

      {/* Quick Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Chat with AI */}
        <Link href="/chat" className="group block">
          <div className="bg-gradient-to-br from-[#4ECDC4] to-primary p-6 rounded-2xl text-white tinted-shadow h-40 flex flex-col justify-between transition-transform transform group-hover:-translate-y-1">
            <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline text-xl font-bold">Chat with AI</h3>
              <p className="text-white/80 text-sm mt-1">Instant support anytime</p>
            </div>
          </div>
        </Link>

        {/* Book Professional */}
        <Link href="/professionals" className="group block">
          <div className="bg-gradient-to-br from-[#F7DC6F] to-[#FF9A76] p-6 rounded-2xl text-[#2C3E50] tinted-shadow h-40 flex flex-col justify-between transition-transform transform group-hover:-translate-y-1">
            <div className="bg-white/40 w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline text-xl font-bold">Book Professional</h3>
              <p className="opacity-80 text-sm mt-1">Connect with experts</p>
            </div>
          </div>
        </Link>

        {/* Log Mood */}
        <Link href="/mood" className="group block">
          <div className="bg-[#E8F5E9] p-6 rounded-2xl text-[#2C3E50] tinted-shadow h-40 flex flex-col justify-between transition-transform transform group-hover:-translate-y-1 border-transparent border hover:border-primary/20">
            <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm">
              <Heart className="w-6 h-6 text-[#FF9A76] fill-[#FF9A76]/20" />
            </div>
            <div>
              <h3 className="font-headline text-xl font-bold">Log Mood</h3>
              <p className="text-[#7F8C8D] text-sm mt-1">Track your feelings</p>
            </div>
          </div>
        </Link>

        {/* View Progress */}
        <Link href="/growth" className="group block">
          <div className="bg-gradient-to-br from-[#E8F5E9] to-[#4ECDC4]/20 p-6 rounded-2xl text-[#2C3E50] tinted-shadow h-40 flex flex-col justify-between transition-transform transform group-hover:-translate-y-1">
            <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm">
              <TrendingUp className="w-6 h-6 text-[#27AE60]" />
            </div>
            <div>
              <h3 className="font-headline text-xl font-bold">View Progress</h3>
              <p className="text-[#7F8C8D] text-sm mt-1">See your journey</p>
            </div>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="font-headline text-2xl font-bold text-[#2C3E50] mb-6">Recent Activity</h2>
          
          {(recentMood || recentJournal) ? (
            <div className="space-y-4">
              {recentMood && (
                <div className="bg-white border border-[#E8F5E9] rounded-2xl p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-[#FFF9F0] rounded-xl flex items-center justify-center text-amber-500">
                    <Heart className="w-6 h-6 fill-amber-500/20" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-on-surface">Logged Mood: {recentMood.mood_score}/10</h4>
                      <span className="text-xs text-on-surface-variant font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {new Date(recentMood.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-on-surface-variant">
                      Feeling {recentMood.emotions.join(', ')} • {recentMood.activities[0]}
                    </p>
                  </div>
                </div>
              )}

              {recentJournal && (
                <div className="bg-white border border-[#E8F5E9] rounded-2xl p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-on-surface">New Journal Entry</h4>
                      <span className="text-xs text-on-surface-variant font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {new Date(recentJournal.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-on-surface-variant line-clamp-1 italic">
                      "{recentJournal.content}"
                    </p>
                  </div>
                </div>
              )}
              
              <Link href="/chat" className="block">
                <Button variant="ghost" className="w-full mt-2 text-primary font-bold hover:bg-primary/5">
                  View All Activity
                </Button>
              </Link>
            </div>
          ) : (
            <div className="bg-white border border-[#E8F5E9] rounded-2xl p-8 hover:shadow-lg transition-shadow text-center">
              <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-[#7F8C8D] text-3xl">chat</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Start your first check-in to see activity here</h3>
              <p className="text-on-surface-variant mb-6">Your wellness journey begins with a single conversation.</p>
              <Link href="/chat">
                <Button className="bg-primary text-white rounded-full px-8 py-6 font-bold shadow-md hover:bg-primary-container">
                  Start New Chat
                </Button>
              </Link>
            </div>
          )}
        </div>


        <div>
           <div className="bg-[#FFF9F0] p-8 rounded-2xl border border-[#F7DC6F]/30 relative overflow-hidden mt-14 h-72 flex flex-col justify-center">
             <div className="absolute top-4 right-4 text-[#F7DC6F]">
               <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
             </div>
             <p className="font-headline text-xl italic text-[#2C3E50] relative z-10 leading-relaxed mb-4">
               "Every journey begins with a single step. Be proud of yourself for showing up today."
             </p>
             <div className="bg-white/40 p-3 rounded-xl border border-amber-200/50 backdrop-blur-sm relative z-10">
               <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-800">Daily Wisdom</span>
               </div>
               <p className="text-xs text-amber-900/70 font-medium">Consistency is more important than intensity. Focus on small, sustainable wins.</p>
             </div>
             <div className="absolute bottom-[-10px] left-[-10px] text-primary/10">
               <span className="material-symbols-outlined text-7xl">spa</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
