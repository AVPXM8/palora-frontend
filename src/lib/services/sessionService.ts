import axios from '../api/axios';
import type { ApiResponse } from '@/types';

class SessionService {
  async requestSession(data: {
    category: string;
    sessionType: 'TEXT_CHAT' | 'VOICE_CALL' | 'VIDEO_CALL';
  }): Promise<{
    sessionId: string;
    waitingForMatch: boolean;
  }> {
    const response = await axios.post<ApiResponse>('/sessions/request', data);
    return response.data.data as any;
  }

  async getSessionStatus(sessionId: string): Promise<{
    status: string;
    professional?: any;
    shouldFallbackToAI: boolean;
  }> {
    const response = await axios.get<ApiResponse>(`/sessions/${sessionId}/status`);
    return response.data.data as any;
  }

  async getSessions(): Promise<any[]> {
    const response = await axios.get<ApiResponse<{ sessions: any[] }>>('/sessions');
    return response.data.data!.sessions;
  }

  async endSession(sessionId: string): Promise<void> {
    await axios.post(`/sessions/${sessionId}/end`);
  }

  async rateSession(sessionId: string, data: {
    rating: number;
    review?: string;
    wouldRecommend: boolean;
  }): Promise<void> {
    await axios.post(`/sessions/${sessionId}/rate`, data);
  }
}

export const sessionService = new SessionService();
