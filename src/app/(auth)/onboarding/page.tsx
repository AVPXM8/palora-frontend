'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Leaf, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [goals, setGoals] = useState<string[]>([]);

  const handleGoalToggle = (goal: string) => {
    setGoals(prev => 
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else router.push('/dashboard');
  };

  const goalsList = [
    "Manage Anxiety or Stress",
    "Improve Sleep Quality",
    "Navigate Relationship Issues",
    "Build Self-Confidence",
    "Work/Life Balance",
    "Grief and Loss"
  ];

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-8">
      <div className="absolute top-8 left-8 flex items-center gap-2 text-primary font-bold text-xl">
        <Leaf className="w-6 h-6" /> Palora
      </div>
      
      <div className="max-w-xl w-full">
        {/* Progress Bar */}
        <div className="flex gap-2 mb-12">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-2 flex-1 rounded-full ${step >= i ? 'bg-primary' : 'bg-surface-variant'}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="font-headline text-4xl font-bold mb-4">Welcome to your sanctuary</h1>
            <p className="text-on-surface-variant text-lg mb-8">Before we begin, let's tailor Palora to your specific needs. What brings you here today?</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {goalsList.map(g => (
                <div 
                  key={g}
                  onClick={() => handleGoalToggle(g)}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${goals.includes(g) ? 'border-primary bg-primary/10 text-primary font-bold' : 'border-outline/30 hover:border-primary/50 text-on-surface-variant'}`}
                >
                  {g}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="font-headline text-4xl font-bold mb-4">How do you prefer to communicate?</h1>
            <p className="text-on-surface-variant text-lg mb-8">We can match you with an AI companion or professional that fits your style.</p>
            <div className="space-y-4">
              {['Direct & Solution Focused', 'Warm & Empathetic', 'Analytical & Reflective'].map((style, idx) => (
                <label key={style} className="flex items-center gap-4 p-4 border border-outline/30 rounded-xl cursor-pointer hover:bg-surface-container-lowest">
                  <input type="radio" name="comm-style" className="w-5 h-5 text-primary" defaultChecked={idx===1} />
                  <span className="font-bold text-lg text-on-surface">{style}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center py-12">
            <span className="material-symbols-outlined text-[80px] text-tertiary mb-6 animate-bounce">check_circle</span>
            <h1 className="font-headline text-4xl font-bold mb-4">Your personalized space is ready.</h1>
            <p className="text-on-surface-variant text-lg mb-8">We've configured your dashboard based on your goals. Let's start the healing journey.</p>
          </div>
        )}

        <div className="flex justify-between mt-12">
          {step > 1 ? (
            <Button variant="outline" onClick={() => setStep(step - 1)} className="rounded-full px-8 py-6 text-lg">
              <ArrowLeft className="w-5 h-5 mr-2" /> Back
            </Button>
          ) : <div />}
          <Button onClick={handleNext} className="bg-primary text-white rounded-full px-8 py-6 text-lg font-bold">
            {step === 3 ? 'Enter Platform' : 'Continue'} <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
