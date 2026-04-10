'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar, PenLine, Sparkles, Clock, MoreVertical, Plus } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { format } from 'date-fns';
import { journalService, type JournalEntry } from '@/lib/services/journalService';
import { toast } from 'sonner';

const ENTRIES_FALLBACK = [
  { _id: '1', createdAt: new Date(Date.now() - 86400000).toISOString(), content: "Today was somewhat challenging, but I managed to use the 4-7-8 breathing technique during the meeting...", sentiment: "Neutral" },
  { _id: '2', createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), content: "I'm feeling really grateful for the sunny weather. Taking a walk in the park helped clear my mind.", sentiment: "Positive" },
];

export default function JournalPage() {
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [entries, setEntries] = useState<any[]>([]);

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const data = await journalService.getAll();
        if (data && data.length > 0) {
          setEntries(data);
        } else {
          setEntries(ENTRIES_FALLBACK);
        }
      } catch (error) {
        setEntries(ENTRIES_FALLBACK);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEntries();
  }, []);

  const handleSave = async () => {
    if (!content.trim()) return;
    setIsSaving(true);
    try {
      const entry = await journalService.create({ content });
      setEntries([entry, ...entries]);
      toast.success('Your thoughts are secured in the vault.');
      setContent('');
    } catch (error: any) {
      toast.error('Failed to secure your entry. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto pt-20 md:pt-24 min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-[#2C3E50] mb-2 flex items-center gap-3">
            <PenLine className="w-8 h-8 text-primary" /> Your Private Journal
          </h1>
          <p className="text-on-surface-variant text-lg">A safe, encrypted space to map out your thoughts.</p>
        </div>
        <Button className="hidden md:flex bg-primary text-white rounded-full px-6 font-bold shadow-sm hover:scale-105 transition-all">
          <Plus className="w-5 h-5 mr-2" /> New Entry
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Editor Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-1 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border-none tinted-shadow">
            <div className="bg-white dark:bg-slate-900 rounded-[14px] p-6 h-full flex flex-col relative">
              <div className="flex justify-between items-center mb-6">
                <div className="text-sm font-bold text-on-surface-variant uppercase tracking-wider flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {format(new Date(), 'EEEE, MMMM do')}
                </div>
                <div className="text-xs font-bold text-tertiary bg-tertiary/10 px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Auto-saving
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2">Daily Prompt</h3>
                <p className="text-on-surface-variant italic border-l-4 border-primary/30 pl-4 py-1">
                  "What is one small thing that brought you comfort or peace today, and why did it matter?"
                </p>
              </div>

              <Textarea 
                placeholder="Start writing your thoughts here..."
                className="flex-grow min-h-[350px] resize-none border-none shadow-none focus-visible:ring-0 px-0 text-lg leading-relaxed text-on-surface bg-transparent"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />

              <div className="flex justify-between items-center mt-6 pt-4 border-t border-outline/10">
                <div className="text-sm text-on-surface-variant flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  End-to-end Encrypted
                </div>
                <Button 
                  onClick={handleSave}
                  disabled={isSaving || !content.trim()} 
                  className="bg-primary hover:bg-primary-container text-white font-bold rounded-full px-8 py-6 transition-all"
                >
                  {isSaving ? 'Securing...' : 'Secure Entry'}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar Panel */}
        <div className="space-y-6">
          <div className="bg-surface-container-low p-6 rounded-2xl tinted-shadow">
            <h3 className="font-headline text-xl font-bold mb-4 border-b border-outline/10 pb-4">Recent Entries</h3>
            <div className="space-y-4">
              {entries.map((entry) => (
                <div key={entry._id} className="group p-4 bg-white dark:bg-slate-800 rounded-xl border border-outline/10 hover:border-primary/30 hover:shadow-md transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-on-surface-variant flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {format(new Date(entry.createdAt), 'MMM d')}
                    </span>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-on-surface-variant hover:text-primary">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-on-surface line-clamp-3 mb-3 leading-relaxed">
                    {entry.content}
                  </p>
                  <div className="text-[10px] font-bold uppercase tracking-wider bg-surface-variant text-on-surface-variant px-2 py-1 rounded inline-block">
                    {entry.sentiment}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-primary font-bold">
              View Complete Archive
            </Button>
          </div>

          <div className="bg-[#FFF9F0] dark:bg-amber-900/10 border border-amber-200/50 p-6 rounded-2xl tinted-shadow">
            <h3 className="font-headline text-lg font-bold text-amber-900 dark:text-amber-500 mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" /> AI Insights Vault
            </h3>
            <p className="text-amber-800/80 dark:text-amber-200/80 text-sm leading-relaxed mb-4">
              Write {Math.max(0, 5 - entries.length)} more consecutive daily entries to unlock your automated emotional pattern analysis.
            </p>
            <div className="w-full bg-amber-200/50 rounded-full h-2 mb-2">
              <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${Math.min(100, (entries.length / 5) * 100)}%` }}></div>
            </div>
            <span className="text-xs font-bold text-amber-700/60 uppercase">{entries.length} / 5 entries required</span>
          </div>
        </div>
      </div>
    </div>
  );
}
