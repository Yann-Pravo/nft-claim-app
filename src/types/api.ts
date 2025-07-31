import type { NFT } from './nft';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface NFTListResponse extends ApiResponse<NFT[]> {}

export interface NFTDetailResponse extends ApiResponse<NFT> {}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}