import axios from '../api/axios';
import type { ApiResponse } from '@/types';

export interface Professional {
  _id: string;
  name: string;
  role: string;
  avatar_url: string;
  rating: number;
  reviews_count: number;
  specialties: string[];
  experience_years: number;
  languages: string[];
  hourly_rate: number;
  bio: string;
  is_available: boolean;
  next_available_slot?: string;
  createdAt: string;
}

class ProfessionalService {
  async getAll(filter?: string, search?: string): Promise<Professional[]> {
    const response = await axios.get<ApiResponse<{ professionals: Professional[] }>>('/professionals', {
      params: { filter, search },
    });
    return response.data.data!.professionals;
  }

  async getById(id: string): Promise<Professional> {
    const response = await axios.get<ApiResponse<{ professional: Professional }>>(`/professionals/${id}`);
    return response.data.data!.professional;
  }
}

export const professionalService = new ProfessionalService();
