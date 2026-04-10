'use client';
import Link from 'next/link';
import { Leaf, ArrowLeft } from 'lucide-react';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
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
      
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-20 flex-1 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <h1 className="font-headline text-5xl font-extrabold text-[#112A28] mb-6">Privacy Policy</h1>
        <p className="text-xl text-teal-900/60 mb-12">Your data is solely yours. Understand exactly how we protect your end-to-end encrypted sanctuary.</p>
        
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-outline/10 tinted-shadow hover:shadow-lg transition-shadow duration-500">
          <div className="prose prose-teal max-w-none space-y-6 text-on-surface-variant leading-relaxed">
            <p>Welcome to the official Privacy Policy page for Palora.</p>
            <p>This is a simulated page for the demonstration of the Palora digital therapeutic ecosystem. In a production environment, this page would contain comprehensive details, interactive components, and legally vetted prose relevant to Privacy Policy.</p>
            <div className="w-24 h-1 bg-surface-variant rounded-full my-8"></div>
            <p>At Palora, we prioritize absolute transparency, clinical efficacy, and uncompromising privacy. We operate securely within all compliance structures to guarantee your digital sanctuary remains unequivocally yours.</p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
