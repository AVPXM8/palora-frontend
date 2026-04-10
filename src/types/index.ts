export interface User {
  _id: string;
  email: string;
  name: string;
  role: 'SEEKER' | 'PROFESSIONAL' | 'ADMIN';
  avatar_url?: string;
  is_verified: boolean;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiResponse<T = any> {
  status: 'success' | 'fail' | 'error';
  data?: T;
  message?: string;
}

export interface AIConversation {
  _id: string;
  user_id: string;
  title: string;
  last_message_at: string;
  is_archived: boolean;
  createdAt: string;
  messages?: AIMessage[];
}

export interface AIMessage {
  _id: string;
  conversation_id: string;
  role: 'USER' | 'ASSISTANT' | 'SYSTEM';
  content: string;
  model_used?: string;
  createdAt: string;
}
