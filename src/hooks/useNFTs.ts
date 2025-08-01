import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import type { NFT } from '../types/nft';

export function useNFTs() {
  return useQuery<NFT[], Error>({
    queryKey: ['nfts'],
    queryFn: () => apiClient.getNFTs(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: true,
    retry: 3,
  });
}