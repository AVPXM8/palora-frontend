'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageSquare, Users, Shield, ArrowLeft, Heart, MessageCircle, ArrowUp } from 'lucide-react';
import Footer from '@/components/Footer';

export default function CommunityPage() {
  const trendingTopics = [
    { title: "Processing Burnout in Corporate Environments", participants: 124, active: true },
    { title: "Navigating Grief During Holidays", participants: 89, active: false },
    { title: "Living with High-Functioning Anxiety", participants: 256, active: true },
  ];

  const posts = [
    {
      author: "Anonymous Bear",
      time: "2h ago",
      title: "How do you stop the 'Sunday Scaries'?",
      body: "Every Sunday around 4 PM, my chest tightens and I can't stop thinking about the work week. I've tried the 4-7-8 breathing method but it doesn't seem to last. Does anyone have evening routines that help?",
      upvotes: 45,
      replies: 12,
      tags: ["Anxiety", "Work/Life"]
    },
    {
      author: "Anonymous Owl",
      time: "5h ago",
      title: "Finally set a boundary with my parents.",
      body: "It took 6 months of therapy on Palora, but I finally told them I can't fly home for every single minor holiday. Feeling guilty, but mostly incredibly relieved. Just wanted to share a win.",
      upvotes: 210,
      replies: 34,
      tags: ["Boundaries", "Wins"]
    }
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
            <Link href="/signup">
              <Button className="bg-primary hover:bg-primary-container text-white rounded-full px-6 font-bold shadow-sm">
                Join Community
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col lg:flex-row gap-8 flex-1 animate-in fade-in slide-in-from-bottom-8 duration-700">
        
        {/* Main Feed */}
        <div className="flex-1">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-widest mb-4">
              <Shield className="w-4 h-4" /> Strictly Anonymous Space
            </div>
            <h1 className="font-headline text-4xl font-extrabold text-[#112A28] mb-2">Anonymous Forums</h1>
            <p className="text-lg text-teal-900/60">Share your experiences and find solidarity without the anxiety of identity.</p>
          </div>

          <div className="bg-white p-4 rounded-full border border-outline/20 tinted-shadow mb-8 flex items-center justify-between cursor-pointer hover:border-primary/40 transition-colors group">
            <div className="flex items-center gap-4 pl-4">
              <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center font-bold text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary transition-colors">You</div>
              <span className="text-slate-400 font-medium">Share what's on your mind...</span>
            </div>
            <Button className="rounded-full bg-primary font-bold">Post</Button>
          </div>

          <div className="space-y-6">
            {posts.map((post, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-outline/10 tinted-shadow hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center font-bold text-indigo-700">
                      {post.author.charAt(9)}
                    </div>
                    <div>
                      <div className="font-bold text-on-surface">{post.author}</div>
                      <div className="text-xs text-on-surface-variant">{post.time}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="bg-surface-variant text-on-surface-variant text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="font-headline text-xl font-bold mb-2 text-on-surface">{post.title}</h3>
                <p className="text-on-surface-variant leading-relaxed mb-6">{post.body}</p>

                <div className="flex items-center gap-6 border-t border-outline/10 pt-4">
                  <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold">
                    <ArrowUp className="w-5 h-5" /> {post.upvotes}
                  </button>
                  <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold">
                    <MessageCircle className="w-5 h-5" /> {post.replies} Replies
                  </button>
                  <button className="flex items-center gap-2 text-on-surface-variant hover:text-red-500 transition-colors font-bold ml-auto">
                    <Heart className="w-5 h-5" /> Support
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 shrink-0 space-y-6">
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline/10 tinted-shadow">
            <h3 className="font-headline text-lg font-bold mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" /> Active Discussions
            </h3>
            <div className="space-y-4">
              {trendingTopics.map((topic, i) => (
                <div key={i} className="group cursor-pointer">
                  <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors mb-1 text-sm leading-tight">{topic.title}</h4>
                  <div className="flex items-center gap-2 text-xs font-bold text-on-surface-variant">
                    {topic.active && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>}
                    {topic.participants} participating
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-primary font-bold hover:bg-primary/5">View all groups</Button>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-6 rounded-2xl border border-teal-100 tinted-shadow">
            <Users className="w-8 h-8 text-teal-600 mb-4" />
            <h3 className="font-headline text-lg font-bold text-teal-900 mb-2">Therapist-Led Groups</h3>
            <p className="text-sm text-teal-800/80 mb-4 leading-relaxed">Join live audio rooms moderated by Palora professionals on targeted clinical topics.</p>
            <Button className="w-full bg-teal-700 hover:bg-teal-800 text-white rounded-full font-bold">
              View Schedule
            </Button>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
