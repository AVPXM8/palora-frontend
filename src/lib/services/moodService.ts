import axios from '../api/axios';
import type { ApiResponse } from '@/types';

export interface MoodEntry {
  _id: string;
  user_id: string;
  mood_score: number;
  emotions: string[];
  activities: string[];
  notes?: string;
  ai_insights?: string;
  entry_date: string;
  createdAt: string;
}

export interface MoodAnalytics {
  averageMood: number;
  trendDirection: 'improving' | 'declining' | 'neutral';
  topEmotions: Array<{ emotion: string; count: number }>;
  topActivities: Array<{ activity: string; count: number }>;
  totalEntries: number;
}

class MoodService {
  async logMood(data: {
    moodScore: number;
    emotions: string[];
    activities: string[];
    notes?: string;
  }): Promise<MoodEntry> {
    const response = await axios.post<ApiResponse<{ entry: MoodEntry }>>('/mood', data);
    return response.data.data!.entry;
  }

  async getMoodHistory(days: number = 30): Promise<MoodEntry[]> {
    const response = await axios.get<ApiResponse<{ entries: MoodEntry[] }>>('/mood', {
      params: { days },
    });
    return response.data.data!.entries;
  }

  async getAnalytics(days: number = 30): Promise<MoodAnalytics> {
    const response = await axios.get<ApiResponse<{ analytics: MoodAnalytics }>>(
      '/mood/analytics',
      { params: { days } }
    );
    return response.data.data!.analytics;
  }
}

export const moodService = new MoodService();
