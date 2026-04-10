'use client';

import Link from 'next/link';
import { Leaf, ArrowLeft, Linkedin, Target, Shield, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="bg-surface min-h-screen text-on-surface flex flex-col">
      <nav className="w-full z-50 bg-teal-50/80 backdrop-blur-xl shadow-sm h-20 px-4 md:px-8 border-b border-white/20 sticky top-0 shrink-0">
        <div className="max-w-7xl mx-auto h-full flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 font-bold text-teal-800 hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </Link>
          <div className="flex flex-col items-center">
             <Leaf className="w-6 h-6 text-primary" />
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-16 md:py-24 flex-1 animate-in fade-in slide-in-from-bottom-8 duration-700">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-6">
          <h1 className="font-headline text-5xl md:text-6xl font-extrabold text-[#112A28] mb-6 leading-tight">
            Democratizing <span className="text-primary relative inline-block">
              Sanctuary.
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-amber-400/40" viewBox="0 0 200 20" preserveAspectRatio="none">
                <path d="M0 15 Q 100 0, 200 15" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="text-xl text-teal-900/70 font-medium leading-relaxed">
            We built Palora because mental health support shouldn't be a luxury, and therapy shouldn't feel like a sterile clinic. It should feel like an extension of your own resilience.
          </p>
        </div>

        {/* Mission & Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white p-8 rounded-3xl border border-outline/10 tinted-shadow text-center group hover:scale-[1.02] transition-transform">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-xl mb-3">Our Mission</h3>
            <p className="text-teal-900/60 text-sm leading-relaxed">To fuse empathetic AI architecture with world-class human psychological care, making 24/7 mental wellness accessible to anyone with a smartphone.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-outline/10 tinted-shadow text-center group hover:scale-[1.02] transition-transform">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Shield className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-xl mb-3">Our Promise</h3>
            <p className="text-teal-900/60 text-sm leading-relaxed">Uncompromising data sovereignty. Your thoughts, your journals, and your trajectory belong strictly to you, secured by end-to-end clinical encryption.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-outline/10 tinted-shadow text-center group hover:scale-[1.02] transition-transform">
            <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-pink-600 group-hover:text-white transition-colors">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-xl mb-3">Our Impact</h3>
            <p className="text-teal-900/60 text-sm leading-relaxed">Over 10,000+ active sessions processed without delay. We measure success by the quiet victories of our users finding their center every day.</p>
          </div>
        </div>

        {/* Founder Profile */}
        <div className="bg-gradient-to-br from-[#0b1715] to-[#122e2a] p-8 md:p-16 rounded-[-50px] rounded-3xl shadow-2xl flex flex-col md:flex-row gap-12 items-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-white/10 shrink-0 overflow-hidden relative z-10 bg-slate-800 flex items-center justify-center">
            {/* Using a highly professional placeholder vector or abstract until an image is supplied */}
            <div className="text-6xl font-black text-white/30">VK</div>
          </div>
          
          <div className="relative z-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white font-bold px-3 py-1 rounded-full text-xs uppercase tracking-widest mb-4 border border-white/20">
              Founder & Architect
            </div>
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold mb-2">Vivek Kumar</h2>
            <p className="text-teal-200/80 mb-6 text-lg">Architecting algorithms for the human soul.</p>
            
            <p className="text-white/70 leading-relaxed mb-8 max-w-xl">
              Vivek recognized a fundamental flaw in the modern healthcare apparatus: the barrier to entry for mental wellness was too high, too slow, and too clinical. By orchestrating a design-first engineering methodology, Vivek built Palora to exist exactly where people need it most—in their pockets, beautifully crafted, and instantaneously available.
            </p>

            <Link href="https://linkedin.com/in/vivek33pal" target="_blank" rel="noopener noreferrer">
              <Button className="bg-[#0A66C2] hover:bg-[#004182] text-white rounded-full font-bold px-8 shadow-xl hover:-translate-y-1 transition-transform flex gap-2">
                <Linkedin className="w-5 h-5" /> Connect with Vivek
              </Button>
            </Link>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
