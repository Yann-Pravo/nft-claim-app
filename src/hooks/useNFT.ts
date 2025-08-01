import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import type { NFT } from '../types/nft';

export function useNFT(id: string | undefined) {
  return useQuery<NFT, Error>({
    queryKey: ['nft', id],
    queryFn: () => apiClient.getNFT(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
  });
}