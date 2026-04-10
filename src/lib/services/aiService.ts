import axios from '../api/axios';
import type { AIConversation, ApiResponse } from '@/types';

class AIService {
  async createConversation(title?: string): Promise<AIConversation> {
    const response = await axios.post<ApiResponse<{ conversation: AIConversation }>>(
      '/ai/conversations',
      { title }
    );
    return response.data.data!.conversation;
  }

  async getConversations(params?: { limit?: number; page?: number }): Promise<{
    conversations: AIConversation[];
    pagination: any;
  }> {
    const response = await axios.get<ApiResponse>('/ai/conversations', { params });
    return response.data.data as any;
  }

  async getConversation(conversationId: string): Promise<AIConversation> {
    const response = await axios.get<ApiResponse<{ conversation: AIConversation }>>(
      `/ai/conversations/${conversationId}`
    );
    return response.data.data!.conversation;
  }

  async sendMessage(conversationId: string, message: string): Promise<{
    response: string;
    messageId: string;
    isCrisis: boolean;
  }> {
    const response = await axios.post<ApiResponse>('/ai/chat', {
      conversationId,
      message,
    });
    return response.data.data as any;
  }

  async deleteConversation(conversationId: string): Promise<void> {
    await axios.delete(`/ai/conversations/${conversationId}`);
  }

  async generateJournalInsights(content: string): Promise<string> {
    const response = await axios.post<ApiResponse<{ insights: string }>>(
      '/ai/journal-insights',
      { content }
    );
    return response.data.data!.insights;
  }
}

export const aiService = new AIService();
