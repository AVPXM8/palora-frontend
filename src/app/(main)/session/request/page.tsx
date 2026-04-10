'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, Video, Phone, MessageSquare } from 'lucide-react';

export default function SessionRequest() {
  const router = useRouter();
  const [topic, setTopic] = useState('');
  const [type, setType] = useState('video');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 2000);
  };

  return (
    <div className="p-8 max-w-3xl mx-auto pt-24">
      <h1 className="font-headline text-4xl font-extrabold text-[#2C3E50] mb-2">Request a Session</h1>
      <p className="text-on-surface-variant mb-8">We'll algorithmically match you with the best available professional.</p>

      <Card className="bg-surface-container-lowest tinted-shadow p-8 rounded-2xl border-none">
        <div className="space-y-8">
          <div>
            <label className="block font-bold text-on-surface mb-2">Primary Consultation Topic</label>
            <Select onValueChange={setTopic}>
              <SelectTrigger className="w-full bg-surface-container-low border-transparent p-6 text-lg font-medium">
                <SelectValue placeholder="Select an area of focus" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="anxiety">Anxiety & Stress Management</SelectItem>
                <SelectItem value="depression">Depression & Lethargy</SelectItem>
                <SelectItem value="relationships">Relationship Dynamics</SelectItem>
                <SelectItem value="career">Career & Burnout</SelectItem>
                <SelectItem value="grief">Grief Counseling</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block font-bold text-on-surface mb-4">Preferred Modality</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div 
                onClick={() => setType('video')}
                className={`flex flex-col items-center p-6 border-2 rounded-xl cursor-pointer transition-all ${type === 'video' ? 'border-primary bg-primary/5 text-primary' : 'border-outline/20 hover:border-primary/30 text-on-surface-variant'}`}
              >
                <Video className="w-8 h-8 mb-2" />
                <span className="font-bold">Video Call</span>
              </div>
              <div 
                onClick={() => setType('voice')}
                className={`flex flex-col items-center p-6 border-2 rounded-xl cursor-pointer transition-all ${type === 'voice' ? 'border-primary bg-primary/5 text-primary' : 'border-outline/20 hover:border-primary/30 text-on-surface-variant'}`}
              >
                <Phone className="w-8 h-8 mb-2" />
                <span className="font-bold">Voice Call</span>
              </div>
              <div 
                onClick={() => setType('text')}
                className={`flex flex-col items-center p-6 border-2 rounded-xl cursor-pointer transition-all ${type === 'text' ? 'border-primary bg-primary/5 text-primary' : 'border-outline/20 hover:border-primary/30 text-on-surface-variant'}`}
              >
                <MessageSquare className="w-8 h-8 mb-2" />
                <span className="font-bold">Live Text Chat</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button 
              onClick={handleSubmit} 
              disabled={isLoading || !topic}
              className="w-full bg-primary text-white py-8 text-xl font-bold rounded-full tinted-shadow hover:bg-primary-container transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? <span className="material-symbols-outlined animate-spin">refresh</span> : <Clock className="w-5 h-5" />}
              {isLoading ? 'Matching...' : 'Request Match Now'}
            </Button>
            <p className="text-center text-sm text-on-surface-variant mt-4">Average matching time: ~2.4 minutes</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
