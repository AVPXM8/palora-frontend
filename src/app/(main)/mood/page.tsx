'use client';

import { useState } from 'react';
import { Calendar, Sun, Check, Search, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const EMOTIONS = [
  { name: 'Happy', color: 'border-[#F7DC6F]' },
  { name: 'Calm', color: 'border-[#4ECDC4]' },
  { name: 'Hopeful', color: 'border-[#6EAA78]' },
  { name: 'Grateful', color: 'border-[#27AE60]' },
  { name: 'Anxious', color: 'border-[#BDC3C7]' },
  { name: 'Sad', color: 'border-[#BDC3C7]' },
  { name: 'Tired', color: 'border-[#BDC3C7]' },
  { name: 'Energetic', color: 'border-[#FF9A76]' },
  { name: 'Stressed', color: 'border-[#BDC3C7]' },
  { name: 'Frustrated', color: 'border-[#BDC3C7]' },
];

const ACTIVITIES = [
  { name: 'Exercise', icon: 'fitness_center', color: '#FF9A76' },
  { name: 'Meditation', icon: 'self_improvement', color: '#4ECDC4' },
  { name: 'Time in Nature', icon: 'park', color: '#27AE60' },
  { name: 'Socializing', icon: 'groups', color: '#F7DC6F' },
  { name: 'Creative Work', icon: 'palette', color: '#FF9A76' },
  { name: 'Good Sleep', icon: 'bedtime', color: '#4ECDC4' },
  { name: 'Healthy Eating', icon: 'restaurant', color: '#6EAA78' },
  { name: 'Reading/Learning', icon: 'menu_book', color: '#F7DC6F' },
];

import { moodService } from '@/lib/services/moodService';

export default function MoodTracker() {
  const [mood, setMood] = useState(7);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion) ? prev.filter(e => e !== emotion) : [...prev, emotion]
    );
  };

  const toggleActivity = (activity: string) => {
    setSelectedActivities(prev => 
      prev.includes(activity) ? prev.filter(a => a !== activity) : [...prev, activity]
    );
  };

  const handleSave = async () => {
    if (selectedEmotions.length === 0) {
      toast.error('Please select at least one emotion.');
      return;
    }

    setIsSaving(true);
    try {
      await moodService.logMood({
        moodScore: mood,
        emotions: selectedEmotions,
        activities: selectedActivities,
        notes: notes || undefined,
      });
      toast.success('Great job tracking your mood! 🌱');
      // Reset form
      setSelectedEmotions([]);
      setSelectedActivities([]);
      setNotes('');
      setMood(7);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save mood entry.');
    } finally {
      setIsSaving(false);
    }
  };

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  // Dynamic color for slider thumb based on mood value
  const getGradientPercent = () => ((mood - 1) / 9) * 100;

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto pb-24 md:pb-10 pt-20">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="font-headline text-4xl font-extrabold text-[#2C3E50] mb-2">How are you feeling today?</h1>
        <div className="flex items-center justify-center text-on-surface-variant gap-2">
          <Calendar className="w-4 h-4" />
          <span>{today}</span>
          <Sun className="w-4 h-4 text-[#F7DC6F]" fill="#F7DC6F" />
        </div>
      </div>

      {/* Mood Slider Section */}
      <div className="bg-surface-container-lowest p-8 rounded-2xl tinted-shadow mb-8 relative">
        <div className="flex flex-col items-center justify-center mb-8">
           <span className="text-7xl font-bold text-primary mb-2 transition-all relative">
              {mood}
           </span>
           <span className="text-[#7F8C8D] font-medium">Out of 10</span>
        </div>

        <div className="relative pt-4 pb-8">
           {/* Custom Slider track with gradient */}
           <div className="h-4 w-full rounded-full bg-gradient-to-r from-[#27AE60] via-[#6EAA78] via-[#F7DC6F] to-[#FF9A76] relative">
              {/* Slider thumb */}
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md border-2 border-surface-container-low transition-all"
                style={{ left: `calc(${getGradientPercent()}% - 16px)` }}
              ></div>
           </div>
           
           <input 
             type="range" 
             min="1" max="10" 
             value={mood} 
             onChange={(e) => setMood(parseInt(e.target.value))}
             className="absolute top-4 w-full opacity-0 cursor-pointer h-4 z-10"
           />

           <div className="flex justify-between mt-6 px-1">
             <span className="text-2xl opacity-70">😔</span>
             <span className="text-2xl opacity-70">😐</span>
             <span className="text-2xl opacity-70">🙂</span>
             <span className="text-2xl opacity-70">😊</span>
             <span className="text-2xl opacity-70">😁</span>
           </div>
        </div>
      </div>

      {/* Emotions */}
      <div className="bg-surface-container-lowest p-8 rounded-2xl tinted-shadow mb-8">
        <h2 className="font-headline text-2xl font-bold text-[#2C3E50] mb-2">What emotions are you experiencing?</h2>
        <p className="text-[#7F8C8D] mb-6">Select all that apply</p>
        
        <div className="flex flex-wrap gap-3">
          {EMOTIONS.map(emo => {
            const isSelected = selectedEmotions.includes(emo.name);
            return (
              <button
                key={emo.name}
                onClick={() => toggleEmotion(emo.name)}
                className={`px-5 py-2.5 rounded-full font-bold transition-all border-2 ${
                  isSelected 
                    ? 'bg-[#E8F5E9] text-primary border-primary' 
                    : `bg-transparent text-on-surface ${emo.color} hover:bg-surface-container`
                }`}
              >
                {emo.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Activities */}
      <div className="bg-surface-container-lowest p-8 rounded-2xl tinted-shadow mb-8">
        <h2 className="font-headline text-2xl font-bold text-[#2C3E50] mb-6">What activities did you do today?</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ACTIVITIES.map(act => {
            const isSelected = selectedActivities.includes(act.name);
            return (
              <button
                key={act.name}
                onClick={() => toggleActivity(act.name)}
                className={`p-4 rounded-xl flex flex-col items-center justify-center gap-3 transition-all border-2 ${
                  isSelected 
                    ? 'border-primary bg-primary/5 text-primary tinted-shadow' 
                    : 'border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
                }`}
              >
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-white`}
                  style={{ backgroundColor: act.color }}
                >
                  <span className="material-symbols-outlined">{act.icon}</span>
                </div>
                <span className="font-bold text-sm text-center">{act.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      <div className="mb-10">
        <textarea
          placeholder="Add any thoughts or reflections... (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full h-32 bg-[#FFF9F0] border border-[#E8F5E9] rounded-2xl p-6 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none tinted-shadow font-body"
        ></textarea>
      </div>

      {/* Save Button */}
      <Button 
        onClick={handleSave}
        disabled={isSaving}
        className="w-full bg-[#6EAA78] hover:bg-[#27AE60] text-white rounded-full py-8 text-xl font-bold tinted-shadow transition-transform active:scale-95"
      >
        {isSaving ? 'Saving...' : 'Save Mood Entry'}
      </Button>
    </div>
  );
}
