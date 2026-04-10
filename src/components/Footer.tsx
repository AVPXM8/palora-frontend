import Link from 'next/link';
import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0b1715] text-white pt-20 pb-10 px-8 w-full mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
        <div className="md:col-span-1">
          <div className="text-2xl font-black text-white flex items-center gap-2 mb-4">
            <Leaf className="w-6 h-6 text-primary" /> Palora
          </div>
          <p className="text-white/50 text-sm leading-relaxed mb-6 pr-4">
            Architecting the future of clinical psychological care through design, empathy, and artificial intelligence.
          </p>
        </div>
        <div>
          <h4 className="font-bold uppercase tracking-wider text-xs text-white/40 mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li><Link href="/chat" className="hover:text-primary transition-colors">AI Sanctuary</Link></li>
            <li><Link href="/professionals" className="hover:text-primary transition-colors">Find a Therapist</Link></li>
            <li><Link href="/mood" className="hover:text-primary transition-colors">Mood Tracking</Link></li>
            <li><Link href="/growth" className="hover:text-primary transition-colors">Growth Pathways</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold uppercase tracking-wider text-xs text-white/40 mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
            <li><Link href="/press" className="hover:text-primary transition-colors">Press</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold uppercase tracking-wider text-xs text-white/40 mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            <li><Link href="/hipaa" className="hover:text-primary transition-colors">HIPAA Compliance</Link></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto text-xs text-white/30 font-bold uppercase tracking-widest gap-4">
        <div>© 2026 PALORA HEALTH INC.</div>
        <div className="flex gap-4">
          <span>Breathe</span>
          <span>Reflect</span>
          <span>Grow</span>
        </div>
      </div>
    </footer>
  );
}
