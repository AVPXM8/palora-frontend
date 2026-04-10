import axios from '../api/axios';
import type { ApiResponse } from '@/types';

export interface JournalEntry {
  _id: string;
  user_id: string;
  content: string;
  mood_score?: number;
  tags: string[];
  sentiment: string;
  createdAt: string;
  updatedAt: string;
}

class JournalService {
  async create(data: { content: string; moodScore?: number; tags?: string[] }): Promise<JournalEntry> {
    const response = await axios.post<ApiResponse<{ entry: JournalEntry }>>('/journal', data);
    return response.data.data!.entry;
  }

  async getAll(): Promise<JournalEntry[]> {
    const response = await axios.get<ApiResponse<{ entries: JournalEntry[] }>>('/journal');
    return response.data.data!.entries;
  }

  async getById(id: string): Promise<JournalEntry> {
    const response = await axios.get<ApiResponse<{ entry: JournalEntry }>>(`/journal/${id}`);
    return response.data.data!.entry;
  }

  async delete(id: string): Promise<void> {
    await axios.delete(`/journal/${id}`);
  }
}

export const journalService = new JournalService();
