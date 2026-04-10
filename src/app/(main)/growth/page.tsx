'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Award, Target, ChevronRight, Lock, Unlock, CheckCircle2 } from 'lucide-react';

export default function GrowthPage() {
  const pathways = [
    {
      day: 1,
      title: "Awakening Awareness",
      description: "Understand your baseline emotional state and triggers.",
      status: "completed",
    },
    {
      day: 5,
      title: "Grounding Techniques",
      description: "Master the 4-7-8 breathing method and sensory anchoring.",
      status: "active",
    },
    {
      day: 14,
      title: "Cognitive Reframing",
      description: "Identify and pivot away from negative thought spirals.",
      status: "locked",
    },
    {
      day: 21,
      title: "Boundary Setting",
      description: "Learn to protect your energy across professional and personal vectors.",
      status: "locked",
    },
    {
      day: 30,
      title: "Resilience Integration",
      description: "Synthesize your toolkit into an authentic, sustainable lifestyle.",
      status: "locked",
    }
  ];

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto pt-20 md:pt-24 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-[#2C3E50] mb-3 flex items-center gap-3">
            <TrendingUp className="w-10 h-10 text-primary" /> Growth Pathways
          </h1>
          <p className="text-on-surface-variant text-lg max-w-xl">
            Your personalized 30-day journey toward emotional resilience, generated from your initial assessment.
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline/10 p-4 rounded-2xl flex items-center gap-4 tinted-shadow shrink-0 shadow-sm">
          <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 border-2 border-amber-200">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <div className="text-sm font-bold text-on-surface-variant uppercase tracking-wide">Current Streak</div>
            <div className="text-2xl font-black text-on-surface">6 Days</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Timeline Vector */}
        <div className="lg:col-span-2 relative">
          <div className="absolute left-[39px] top-6 bottom-6 w-1 bg-surface-variant rounded-full z-0 pointer-events-none"></div>
          
          <div className="space-y-8 relative z-10 w-full overflow-hidden px-1">
            {pathways.map((node, index) => (
              <div key={index} className={`flex gap-6 ${node.status === 'locked' ? 'opacity-60 grayscale' : ''}`}>
                <div className="relative shrink-0">
                  <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-bold relative z-10 shadow-sm transition-all duration-300 ${
                    node.status === 'completed' 
                      ? 'bg-primary text-white scale-95 shadow-lg shadow-primary/30' 
                      : node.status === 'active'
                      ? 'bg-white border-4 border-primary text-primary scale-110 shadow-xl'
                      : 'bg-surface-variant text-on-surface-variant border border-outline/20'
                  }`}>
                    {node.status === 'completed' ? (
                      <CheckCircle2 className="w-8 h-8" />
                    ) : (
                      <>
                        <span className="text-xs uppercase tracking-widest opacity-80">Day</span>
                        <span className="text-2xl font-black leading-none">{node.day}</span>
                      </>
                    )}
                  </div>
                </div>

                <Card className={`flex-1 p-6 rounded-2xl transition-all duration-300 border-none ${
                  node.status === 'active' ? 'bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-l-primary tinted-shadow' : 'bg-surface-container-low border border-outline/5'
                }`}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className={`font-headline text-2xl font-bold ${node.status === 'active' ? 'text-primary' : 'text-on-surface'}`}>
                      {node.title}
                    </h3>
                    {node.status === 'locked' && <Lock className="w-5 h-5 text-on-surface-variant opacity-50" />}
                    {node.status === 'active' && <Unlock className="w-5 h-5 text-primary animate-pulse" />}
                  </div>
                  <p className="text-on-surface-variant text-lg mb-6 leading-relaxed">
                    {node.description}
                  </p>
                  
                  {node.status === 'active' && (
                    <div className="flex gap-4">
                      <Button className="bg-primary hover:bg-primary-container text-white font-bold rounded-full px-6 transition-all group">
                        Start Module <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                      <Button variant="outline" className="rounded-full font-bold">
                        Read Context
                      </Button>
                    </div>
                  )}
                  {node.status === 'completed' && (
                    <Button variant="ghost" className="text-primary font-bold px-0 hover:bg-transparent hover:text-primary-container">
                      Review Module Materials
                    </Button>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-secondary p-8 rounded-2xl text-on-secondary border-none tinted-shadow">
            <Target className="w-12 h-12 mb-6 opacity-80" />
            <h3 className="font-headline text-2xl font-bold mb-4">Your Focus Areas</h3>
            <div className="space-y-3">
              <div className="bg-white/10 px-4 py-3 rounded-xl font-bold backdrop-blur-sm border border-white/20">
                1. Navigating Work Anxiety
              </div>
              <div className="bg-white/10 px-4 py-3 rounded-xl font-bold backdrop-blur-sm border border-white/20">
                2. Perfecting Sleep Hygiene
              </div>
              <div className="bg-white/10 px-4 py-3 rounded-xl font-bold backdrop-blur-sm border border-white/20">
                3. Building Empathic Boundaries
              </div>
            </div>
            <Button variant="secondary" className="w-full mt-6 bg-white text-secondary hover:bg-slate-100 font-bold rounded-full">
              Edit Focus Alignment
            </Button>
          </Card>

          <Card className="bg-surface-container-lowest p-8 rounded-2xl border border-outline/10 shadow-sm">
            <h3 className="font-headline text-xl font-bold mb-4 opacity-80">Weekly Engagement</h3>
            <div className="flex items-end gap-2 h-32 mb-4">
              {[40, 70, 45, 90, 60, 20, 100].map((height, i) => (
                <div key={i} className="flex-1 bg-surface-variant rounded-t-sm relative group overflow-hidden">
                  <div 
                    className="absolute bottom-0 w-full bg-primary/80 group-hover:bg-primary transition-colors" 
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs font-bold text-on-surface-variant uppercase">
              <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
