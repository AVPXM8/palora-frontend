'use client';

import { useState, useEffect } from 'react';
import { Search, Star, MessageCircle, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { professionalService, type Professional } from '@/lib/services/professionalService';

const FILTERS = [
  'All Professionals',
  'Career Coaching',
  'Relationships',
  'Anxiety & Stress',
  'Depression',
  'Family Therapy',
  'Personal Growth'
];

const PROFESSIONALS_FALLBACK = [
  {
    _id: '1',
    name: 'Dr. Sarah Johnson',
    role: 'Clinical Psychologist, Licensed Therapist',
    avatar_url: 'https://i.pravatar.cc/150?img=47',
    rating: 4.9,
    reviews_count: 124,
    specialties: ['Anxiety', 'Career Coaching', 'CBT'],
    experience_years: 12,
    languages: ['English', 'Hindi'],
    hourly_rate: 1500,
    is_available: true
  },
  {
    _id: '2',
    name: 'Dr. Ramesh Kumar',
    role: 'Counseling Psychologist',
    avatar_url: 'https://i.pravatar.cc/150?img=11',
    rating: 4.8,
    reviews_count: 89,
    specialties: ['Depression', 'Relationships', 'Trauma'],
    experience_years: 8,
    languages: ['English', 'Hindi', 'Tamil'],
    hourly_rate: 1200,
    is_available: false,
    next_available_slot: 'Tomorrow 2pm'
  },
  {
    _id: '3',
    name: 'Priya Sharma, LCSW',
    role: 'Licensed Clinical Social Worker',
    avatar_url: 'https://i.pravatar.cc/150?img=44',
    rating: 4.7,
    reviews_count: 56,
    specialties: ['Family Therapy', 'Personal Growth'],
    experience_years: 5,
    languages: ['English', 'Punjabi'],
    hourly_rate: 1000,
    is_available: true
  }
];

export default function ProfessionalsDirectory() {
  const [activeFilter, setActiveFilter] = useState('All Professionals');
  const [searchQuery, setSearchQuery] = useState('');
  const [professionals, setProfessionals] = useState<any[]>(PROFESSIONALS_FALLBACK);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfessionals = async () => {
      setIsLoading(true);
      try {
        const data = await professionalService.getAll(
          activeFilter === 'All Professionals' ? undefined : activeFilter,
          searchQuery || undefined
        );
        if (data && data.length > 0) {
          setProfessionals(data);
        } else {
          setProfessionals(PROFESSIONALS_FALLBACK);
        }
      } catch (error) {
        console.error('Failed to fetch professionals', error);
        setProfessionals(PROFESSIONALS_FALLBACK);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(fetchProfessionals, 500); // Debounce search
    return () => clearTimeout(timer);
  }, [activeFilter, searchQuery]);

  const handleBooking = (name: string) => {
    toast.success(`Booking session with ${name}...`);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto pb-24 md:pb-10 pt-20">
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-[#2C3E50] mb-4">Find Your Perfect Match</h1>
        <p className="text-on-surface-variant text-lg">Verified mental health professionals ready to support you.</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-10 sticky top-0 z-20 bg-surface/90 backdrop-blur-md pt-4 pb-4 border-b border-surface-container">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            type="text"
            placeholder="Search by name or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-surface-container rounded-full py-4 pl-12 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm font-body"
          />
        </div>

        <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
          {FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold text-sm transition-all flex-shrink-0 ${
                activeFilter === filter 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-white border border-surface-container text-on-surface hover:bg-surface-container-low'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Professional List */}
      <div className="space-y-6">
        {professionals.map((pro: Professional) => (
          <div key={pro._id} className="bg-surface-container-lowest p-6 md:p-8 rounded-2xl tinted-shadow flex flex-col md:flex-row gap-6 md:gap-8 group hover:-translate-y-1 transition-transform">
            
            {/* Avatar Column */}
            <div className="flex-shrink-0 flex justify-center md:justify-start">
              <div className="relative">
                <img src={pro.avatar_url} alt={pro.name} className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-surface" />
                <div className="absolute bottom-0 right-0 bg-white rounded-full p-0.5 shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-primary fill-primary/20" />
                </div>
              </div>
            </div>

            {/* Info Column */}
            <div className="flex-grow flex flex-col justify-center">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-headline text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">{pro.name}</h2>
                  <p className="text-on-surface-variant font-medium">{pro.role}</p>
                </div>
                <div className="text-left md:text-right">
                  <div className="font-headline text-2xl font-bold text-on-surface">₹{pro.hourly_rate}/hour</div>
                  <div className="flex items-center gap-1.5 md:justify-end mt-1">
                    {pro.is_available ? (
                      <>
                        <div className="w-2.5 h-2.5 bg-[#27AE60] rounded-full"></div>
                        <span className="text-[#27AE60] text-sm font-bold">Available now</span>
                      </>
                    ) : (
                      <>
                        <div className="w-2.5 h-2.5 bg-[#F39C12] rounded-full"></div>
                        <span className="text-[#F39C12] text-sm font-bold">Next: {pro.next_available_slot || 'Soon'}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Badges/Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                <div className="flex items-center gap-1 bg-[#FFF9F0] text-[#D4AC0D] px-3 py-1 rounded-full text-sm font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#F7DC6F]" />
                  {pro.rating} 
                  <span className="text-[#7F8C8D] font-normal ml-0.5">({pro.reviews_count})</span>
                </div>
                <div className="bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  {pro.experience_years}y exp
                </div>
                {pro.specialties.map((spec: string, idx: number) => (
                  <span key={spec} className={`px-3 py-1 rounded-full text-sm font-medium ${
                    idx === 0 ? 'bg-[#E8F5E9] text-[#27AE60]' : idx === 1 ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
                  }`}>
                    {spec}
                  </span>
                ))}
              </div>

              {/* Action Area */}
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between border-t border-surface-container pt-6">
                <div className="text-sm text-on-surface-variant">
                  <strong>Languages:</strong> {pro.languages.join(', ')}
                </div>
                <Button 
                  onClick={() => handleBooking(pro.name)}
                  className={`rounded-full px-8 py-6 font-bold text-base transition-colors ${
                    pro.is_available 
                      ? 'bg-[#6EAA78] hover:bg-[#27AE60] text-white tinted-shadow' 
                      : 'bg-white text-[#2C3E50] border-2 border-surface-container hover:border-[#6EAA78] hover:text-[#6EAA78]'
                  }`}
                >
                  {pro.is_available ? 'Book Session Now' : 'Schedule Later'}
                </Button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
