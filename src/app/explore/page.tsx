'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Headphones, BookOpen, Search, Leaf, Sparkles, PlayCircle, ArrowLeft } from 'lucide-react';
import Footer from '@/components/Footer';

export default function ExplorePage() {
  const categories = [
    { title: "Meditation Audio", icon: Headphones, color: "bg-blue-100 text-blue-600" },
    { title: "Clinical Insights", icon: BookOpen, color: "bg-amber-100 text-amber-600" },
    { title: "Breathing Exercises", icon: Leaf, color: "bg-emerald-100 text-emerald-600" },
    { title: "Sleep Stories", icon: Sparkles, color: "bg-purple-100 text-purple-600" },
  ];

  const articles = [
    { title: "Understanding Cognitive Distortions", readTime: "5 min", category: "Psychology" },
    { title: "The Neurobiology of Deep Rest", readTime: "8 min", category: "Science" },
    { title: "Setting Boundaries with Family", readTime: "12 min", category: "Relationships" },
  ];

  const meditations = [
    { title: "SOS Anxiety Release", duration: "3 min", image: "bg-gradient-to-br from-blue-300 to-indigo-900" },
    { title: "Morning Grounding", duration: "10 min", image: "bg-gradient-to-br from-amber-200 to-orange-500" },
    { title: "Deep Sleep Transition", duration: "25 min", image: "bg-gradient-to-br from-slate-700 to-black" },
    { title: "Focus Restoration", duration: "15 min", image: "bg-gradient-to-br from-emerald-300 to-teal-800" },
  ];

  return (
    <div className="bg-surface min-h-screen text-on-surface flex flex-col">
      <nav className="w-full z-50 bg-teal-50/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm dark:shadow-none h-20 px-4 md:px-8 border-b border-white/20 sticky top-0 shrink-0">
        <div className="max-w-7xl mx-auto h-full flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 font-bold text-teal-800 hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back to Sanctuary
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost" className="font-bold text-teal-800 hover:text-primary transition-colors text-sm uppercase tracking-wide">
                Log in
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 flex-1 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="font-headline text-5xl font-extrabold text-[#112A28] mb-4">Explore Mindful Resources</h1>
          <p className="text-xl text-teal-900/60 mb-8">Curated clinical articles, guided meditations, and psychoeducation modules to support your unique journey.</p>
          
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search for 'sleep', 'anxiety', 'grief'..." 
              className="w-full pl-12 pr-4 py-4 rounded-full bg-white border border-outline/20 tinted-shadow focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {categories.map(c => (
            <div key={c.title} className="bg-surface-container-low p-6 rounded-2xl border border-outline/10 text-center hover:bg-white tinted-shadow transition-all cursor-pointer group">
              <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 ${c.color} group-hover:scale-110 transition-transform`}>
                <c.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-on-surface">{c.title}</h3>
            </div>
          ))}
        </div>

        {/* Featured Audio */}
        <div className="mb-20">
          <div className="flex justify-between items-end mb-6">
            <h2 className="font-headline text-3xl font-bold flex items-center gap-2"><Headphones className="w-8 h-8 text-primary" /> Audio Sanctuary</h2>
            <Button variant="ghost" className="text-primary font-bold">View All</Button>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x">
            {meditations.map(m => (
              <div key={m.title} className="snap-start shrink-0 w-[280px] group cursor-pointer">
                <div className={`w-full h-[280px] rounded-3xl ${m.image} mb-4 flex justify-end flex-col p-6 text-white relative overflow-hidden tinted-shadow group-hover:shadow-2xl transition-all`}>
                  <PlayCircle className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all backdrop-blur-sm rounded-full" />
                  <div className="relative z-10">
                     <h3 className="font-headline font-bold text-xl drop-shadow-md leading-tight">{m.title}</h3>
                  </div>
                </div>
                <div className="flex justify-between items-center px-2">
                  <span className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">{m.duration}</span>
                  <span className="text-xs font-bold bg-surface-variant px-2 py-1 rounded text-on-surface-variant">Guided</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Reading */}
        <div>
          <div className="flex justify-between items-end mb-6">
            <h2 className="font-headline text-3xl font-bold flex items-center gap-2"><BookOpen className="w-8 h-8 text-secondary" /> Clinical Reading</h2>
            <Button variant="ghost" className="text-secondary font-bold">More Articles</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((a, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-outline/10 tinted-shadow hover:border-secondary/30 transition-all cursor-pointer group">
                <div className="text-xs font-bold text-secondary bg-secondary/10 w-fit px-3 py-1 rounded-full uppercase tracking-wider mb-4">{a.category}</div>
                <h3 className="font-headline text-xl font-bold mb-8 group-hover:text-secondary transition-colors">{a.title}</h3>
                <div className="flex justify-between items-center text-sm font-bold text-on-surface-variant">
                  <span>Palora Clinical Team</span>
                  <span>{a.readTime} read</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
