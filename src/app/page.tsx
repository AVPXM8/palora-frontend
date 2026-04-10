'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { 
  Sparkles, Shield, ArrowRight, Brain, Target, 
  Activity, Users, MessageCircle, BarChart, 
  Video, Leaf, Lock, CheckCircle2 
} from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import Footer from '@/components/Footer';

export default function LandingPage() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [chatTyping, setChatTyping] = useState(false);
  
  // Simulated chat sequence for the hero mockup
  const [chatMessages, setChatMessages] = useState([
    { id: 1, role: 'ai', text: "Hi there. I noticed you checked in with some anxiety today. How are you processing that?" }
  ]);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setChatMessages(prev => [...prev, { id: 2, role: 'user', text: "Just feeling overwhelmed with work deadlines right now." }]);
      setChatTyping(true);
    }, 2000);

    const timer2 = setTimeout(() => {
      setChatTyping(false);
      setChatMessages(prev => [...prev, { id: 3, role: 'ai', text: "I hear you. Deadlines can be incredibly heavy. Let's try a quick 1-minute grounding breath together. Want to start?" }]);
    }, 4500);

    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, []);

  const moodData = [
    { name: 'Mon', value: 3 }, { name: 'Tue', value: 4 },
    { name: 'Wed', value: 2 }, { name: 'Thu', value: 5 },
    { name: 'Fri', value: 6 }, { name: 'Sat', value: 8 },
    { name: 'Sun', value: 7 },
  ];

  return (
    <div className="bg-surface min-h-screen text-on-surface overflow-x-hidden selection:bg-primary/20">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-teal-50/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm dark:shadow-none h-20 px-4 md:px-8 border-b border-white/20">
        <div className="max-w-7xl mx-auto h-full flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-2xl font-black text-teal-900 dark:text-teal-50 tracking-tighter">
            <Leaf className="w-6 h-6 text-primary" /> Palora
          </Link>
          <div className="hidden md:flex items-center space-x-10 bg-white/50 dark:bg-black/20 px-8 py-3 rounded-full border border-white/20 shadow-sm">
            <Link href="#features" className="font-headline tracking-wide font-bold uppercase text-xs text-teal-800 hover:text-primary transition-all">Platform</Link>
            <Link href="/professionals" className="font-headline tracking-wide font-bold uppercase text-xs text-teal-800 hover:text-primary transition-all">Professionals</Link>
            <Link href="/journal" className="font-headline tracking-wide font-bold uppercase text-xs text-teal-800 hover:text-primary transition-all">Journal</Link>
            <Link href="/explore" className="font-headline tracking-wide font-bold uppercase text-xs text-teal-800 hover:text-primary transition-all">Explore</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="hidden sm:block font-bold text-teal-800 hover:text-primary transition-colors text-sm uppercase tracking-wide">
              Log in
            </Link>
            <Link href="/signup">
              <Button className="bg-primary hover:bg-primary-container text-white rounded-full px-6 py-5 font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                Enter Sanctuary
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Ambient background blurs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-[-100px] w-[600px] h-[600px] bg-teal-400/10 rounded-full blur-[150px] -z-10 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 bg-amber-100/50 text-amber-800 border border-amber-200 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest w-fit backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-amber-500" /> Redefining Digital Therapy
            </div>
            
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-[#112A28] leading-[1.05] tracking-tight">
              Therapy that feels like <span className="text-primary italic relative">
                breathing.
                <svg className="absolute w-full h-4 -bottom-1 left-0 text-amber-400/40" viewBox="0 0 200 20" preserveAspectRatio="none">
                  <path d="M0 15 Q 100 0, 200 15" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            
            <p className="font-body text-xl text-teal-900/70 leading-relaxed max-w-lg mt-2 font-medium">
              Palora is a clinical-grade mental wellness ecosystem. We seamlessly blend empathetic AI companionship with elite human professionals for 24/7 care.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-4">
              <Link href="/signup">
                <Button className="bg-tertiary hover:bg-tertiary-container text-white px-8 py-7 rounded-full font-bold text-lg shadow-xl shadow-tertiary/20 hover:translate-y-[-2px] transition-all flex items-center gap-2">
                  Start Your Journey <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" className="px-8 py-7 rounded-full font-bold text-lg border-2 hover:bg-teal-50 bg-white/50 backdrop-blur-sm">
                View Pathways
              </Button>
            </div>
            
            <div className="flex items-center gap-6 mt-6 opacity-70">
              <div className="flex gap-2 items-center text-sm font-bold"><Shield className="w-4 h-4" /> HIPAA Compliant</div>
              <div className="flex gap-2 items-center text-sm font-bold"><Lock className="w-4 h-4" /> E2E Encryption</div>
            </div>
          </motion.div>

          {/* Hero Interactive Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[600px] flex items-center justify-center pointer-events-none perspective-1000"
          >
            {/* The Floating UI Glass Panel */}
            <div className="w-full max-w-md bg-white/70 backdrop-blur-2xl rounded-[32px] border border-white/60 p-6 shadow-2xl shadow-teal-900/10 rotate-[-2deg] hover:rotate-0 transition-transform duration-700">
              
              {/* Header */}
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-teal-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center relative">
                    <Brain className="w-5 h-5 text-primary" />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-teal-900 text-sm">Palora AI Core</h3>
                    <p className="text-xs text-teal-600">Active • Highly Secure</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                </div>
              </div>

              {/* Simulated Chat Area */}
              <div className="space-y-4 mb-6 relative">
                {chatMessages.map(msg => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    key={msg.id} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white rounded-br-sm' 
                        : 'bg-white border border-teal-50 text-teal-900 rounded-bl-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                
                {chatTyping && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="bg-white border border-teal-50 p-4 rounded-2xl rounded-bl-sm shadow-sm flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce"></div>
                      <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce delay-75"></div>
                      <div className="w-2 h-2 rounded-full bg-primary/80 animate-bounce delay-150"></div>
                    </div>
                  </motion.div>
                )}
                
                {/* Floating Growth Stub over the chat */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 2.5 }}
                  className="absolute -right-12 bottom-12 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 flex gap-4 items-center w-64"
                >
                  <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-teal-800 uppercase">Growth Pathway</div>
                    <div className="text-sm font-bold text-teal-900">Anxiety Grounding</div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1">
                      <div className="w-[60%] bg-amber-500 h-full rounded-full"></div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Chat Input Area Mock */}
              <div className="bg-slate-50/50 border border-slate-100 p-3 rounded-full flex items-center justify-between">
                <span className="text-slate-400 text-sm ml-4 font-medium">Type your thoughts...</span>
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-sm">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Complete Functionality Showcase Section */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-[#112A28] mb-6">
              Everything you need for your mind, in one sanctuary.
            </h2>
            <p className="text-xl text-teal-900/60 font-medium">
              We eliminated separate apps. Chat, mood analytics, journaling, and professional telehealth perfectly integrated.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Feature 1: Mood Tracker */}
            <div className="bg-surface-container-low p-8 rounded-3xl tinted-shadow relative overflow-hidden group border border-transparent hover:border-primary/20 transition-colors">
              <div className="mb-8 relative z-10">
                <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mb-6">
                  <Activity className="w-7 h-7" />
                </div>
                <h3 className="font-headline text-2xl font-bold mb-3">Mood Analytics</h3>
                <p className="text-teal-900/70 leading-relaxed">
                  Log your emotions daily with our fluid slider. Watch your emotional landscape materialize through AI-generated psychological charts.
                </p>
              </div>
              <div className="h-40 bg-white rounded-2xl p-4 shadow-sm border border-slate-100 relative z-10 group-hover:translate-y-[-5px] transition-transform">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={moodData}>
                    <Line type="monotone" dataKey="value" stroke="#00685f" strokeWidth={4} dot={{ r: 4, fill: '#00685f', strokeWidth: 2, stroke:'#fff' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Feature 2: Professionals */}
            <div className="bg-surface-container-low p-8 rounded-3xl tinted-shadow relative overflow-hidden group border border-transparent hover:border-secondary/20 transition-colors">
              <div className="mb-8 relative z-10">
                <div className="w-14 h-14 bg-blue-100 text-secondary rounded-2xl flex items-center justify-center mb-6">
                  <Users className="w-7 h-7" />
                </div>
                <h3 className="font-headline text-2xl font-bold mb-3">Vetted Professionals</h3>
                <p className="text-teal-900/70 leading-relaxed">
                  Bypass months of waitlists. Connect instantly with licensed therapists available via video, voice, or live text modalities.
                </p>
              </div>
              <div className="space-y-3 relative z-10 group-hover:translate-y-[-5px] transition-transform">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/10 text-secondary font-bold rounded-lg flex items-center justify-center text-sm">Dr.{i}</div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div className="text-sm font-bold">Dr. Sarah Jenkins</div>
                        <div className="text-xs font-bold text-amber-500">★ 4.9</div>
                      </div>
                      <div className="text-xs text-slate-500">Clinical Psychologist</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature 3: Journaling */}
            <div className="bg-surface-container-low p-8 rounded-3xl tinted-shadow relative overflow-hidden group border border-transparent hover:border-tertiary/20 transition-colors">
              <div className="mb-8 relative z-10">
                <div className="w-14 h-14 bg-amber-100 text-tertiary rounded-2xl flex items-center justify-center mb-6">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <h3 className="font-headline text-2xl font-bold mb-3">Encrypted Journal</h3>
                <p className="text-teal-900/70 leading-relaxed">
                  Your private, impenetrable vault. Palora analyzes your journal entries to unlock "AI Insights" into your subconscious narrative.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 relative z-10 group-hover:translate-y-[-5px] transition-transform h-32 overflow-hidden">
                <div className="text-xs font-bold text-slate-400 mb-2 uppercase">Today's Entry</div>
                <div className="w-full h-2 bg-slate-100 rounded-full mb-3"></div>
                <div className="w-3/4 h-2 bg-slate-100 rounded-full mb-3"></div>
                <div className="w-5/6 h-2 bg-slate-100 rounded-full"></div>
                <div className="absolute bottom-3 right-3 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <Lock className="w-3 h-3" /> SECURED
                </div>
              </div>
            </div>

            {/* Feature 4: Full-width Chat Focus */}
            <div className="lg:col-span-3 bg-gradient-to-r from-teal-900 to-slate-900 p-8 md:p-12 rounded-3xl shadow-2xl overflow-hidden relative flex flex-col md:flex-row gap-12 items-center">
              <div className="relative z-10 flex-1">
                <div className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-3 py-1 rounded-full font-bold text-xs uppercase tracking-widest mb-6">
                  <Brain className="w-4 h-4" /> Always Awake
                </div>
                <h3 className="font-headline text-3xl md:text-5xl font-bold text-white mb-4">
                  The ultimate AI companion.
                </h3>
                <p className="text-teal-100/70 text-lg leading-relaxed mb-8 max-w-xl">
                  Palora's AI model is fine-tuned on empathetic CBT frameworks. It detects potential crises automatically, seamlessly offering a lifeline to human professionals when needed.
                </p>
                <div className="flex gap-4">
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                    <BarChart className="w-6 h-6 text-teal-300 mb-2" />
                    <div className="text-white font-bold">Emotion Mapping</div>
                  </div>
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                    <Shield className="w-6 h-6 text-emerald-300 mb-2" />
                    <div className="text-white font-bold">Crisis Detection</div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-[400px] h-[300px] bg-[#0A1A18] rounded-2xl border border-white/10 shadow-2xl relative z-10 p-6 flex flex-col">
                <div className="flex gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-primary/40"></div>
                  <div className="space-y-2 flex-1">
                    <div className="w-3/4 h-4 rounded bg-slate-800"></div>
                    <div className="w-1/2 h-4 rounded bg-slate-800"></div>
                  </div>
                </div>
                <div className="flex gap-3 flex-row-reverse mb-6">
                  <div className="w-8 h-8 rounded-full bg-teal-600"></div>
                  <div className="space-y-2 flex-1 flex flex-col items-end">
                    <div className="w-1/2 h-4 rounded bg-teal-800"></div>
                  </div>
                </div>
                <div className="mt-auto bg-slate-800 p-3 rounded-full border border-white/5 flex justify-between items-center text-slate-500 text-sm">
                  <span>How can I help you today?</span>
                  <div className="w-6 h-6 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust & Proof Section */}
      <section className="py-20 bg-surface border-t border-outline/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-outline/10">
          <div>
            <div className="text-4xl md:text-5xl font-black text-[#112A28] mb-2">12k+</div>
            <div className="text-sm font-bold text-teal-600 uppercase tracking-wider">Active Users</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-black text-[#112A28] mb-2">98%</div>
            <div className="text-sm font-bold text-teal-600 uppercase tracking-wider">Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-black text-[#112A28] mb-2">&lt;2m</div>
            <div className="text-sm font-bold text-teal-600 uppercase tracking-wider">Therapist Match Time</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-black text-[#112A28] mb-2">24/7</div>
            <div className="text-sm font-bold text-teal-600 uppercase tracking-wider">Always Available</div>
          </div>
        </div>
      </section>

      {/* Massive CTA Section */}
      <section className="py-24 relative overflow-hidden bg-primary px-4 md:px-8">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/noise.png')]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10 text-white">
          <Leaf className="w-16 h-16 mx-auto mb-8 text-teal-200" />
          <h2 className="font-headline text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Stop waiting. Start healing.
          </h2>
          <p className="text-xl md:text-2xl text-teal-100/80 mb-12 max-w-2xl mx-auto font-medium">
            Join the digital sanctuary redefining how we approach mental wellness. Completely free to start.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-white hover:bg-slate-50 text-primary rounded-full px-12 py-8 text-xl font-black shadow-2xl transition-transform hover:scale-105 active:scale-95">
              Enter The Sanctuary Now
            </Button>
          </Link>
          <div className="mt-8 text-teal-200/60 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> No Credit Card Required
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
