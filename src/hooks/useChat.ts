'use client';

import { useEffect, useState } from 'react';
import { useChatStore } from '@/store/chatStore';
import { aiService } from '@/lib/services/aiService';

export function useChat(conversationId?: string) {
  const {
    currentConversation,
    messages,
    isLoading,
    setCurrentConversation,
    setMessages,
    addMessage,
    setLoading,
  } = useChatStore();

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (conversationId) {
      loadConversation(conversationId);
    }
  }, [conversationId]);

  const loadConversation = async (id: string) => {
    try {
      setLoading(true);
      const conversation = await aiService.getConversation(id);
      setCurrentConversation(conversation);
      setMessages(conversation.messages || []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load conversation');
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (content: string) => {
    // For local UI demonstration when no backend is connected
    const tempId = `temp-${Date.now()}`;
    const userMessage = {
      _id: tempId,
      conversation_id: currentConversation?._id || 'demo-conv',
      role: 'USER' as const,
      content,
      createdAt: new Date().toISOString(),
    };
    addMessage(userMessage);

    setLoading(true);

    try {
      if (currentConversation?._id) {
        const response = await aiService.sendMessage(currentConversation._id, content);
        const aiMessage = {
          _id: response.messageId,
          conversation_id: currentConversation._id,
          role: 'ASSISTANT' as const,
          content: response.response,
          createdAt: new Date().toISOString(),
        };
        addMessage(aiMessage);
        return response;
      } else {
        // Fallback simulated response
        return new Promise<any>((resolve) => {
          setTimeout(() => {
            const aiMessage = {
              _id: `temp-ai-${Date.now()}`,
              conversation_id: 'demo-conv',
              role: 'ASSISTANT' as const,
              content: "I'm here for you. Tell me more about how you're feeling.",
              createdAt: new Date().toISOString(),
            };
            addMessage(aiMessage);
            resolve({ response: aiMessage.content, messageId: aiMessage._id, isCrisis: false });
          }, 1000);
        });
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send message');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    conversation: currentConversation,
    messages,
    isLoading,
    error,
    sendMessage,
    loadConversation,
  };
}
