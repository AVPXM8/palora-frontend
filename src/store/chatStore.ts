import { create } from 'zustand';
import type { AIConversation, AIMessage } from '@/types';

interface ChatState {
  conversations: AIConversation[];
  currentConversation: AIConversation | null;
  messages: AIMessage[];
  isLoading: boolean;
  
  setConversations: (conversations: AIConversation[]) => void;
  setCurrentConversation: (conversation: AIConversation | null) => void;
  setMessages: (messages: AIMessage[]) => void;
  addMessage: (message: AIMessage) => void;
  setLoading: (isLoading: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  conversations: [],
  currentConversation: null,
  messages: [],
  isLoading: false,

  setConversations: (conversations) => set({ conversations }),
  setCurrentConversation: (conversation) => set({ currentConversation: conversation }),
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setLoading: (isLoading) => set({ isLoading }),
}));
