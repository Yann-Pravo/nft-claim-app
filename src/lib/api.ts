import type { NFT } from '../types/nft';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://mint-api-production-7d50.up.railway.app';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`);
      
      if (!response.ok) {
        throw new ApiError(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(`Network error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getNFTs(): Promise<NFT[]> {
    return this.request<NFT[]>('/nfts');
  }

  async getNFT(id: string): Promise<NFT> {
    return this.request<NFT>(`/nfts/${id}`);
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

class ApiError extends Error {
  status?: number;
  code?: string;
  
  constructor(message: string, status?: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export { ApiError };