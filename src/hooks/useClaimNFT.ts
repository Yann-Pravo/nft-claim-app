import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAccount, useChainId, useSwitchChain } from 'wagmi';
import { baseSepolia } from 'wagmi/chains';
import { useContract } from './useContract';
import { useEffect } from 'react';
// ContractError type handled inline

export function useClaimNFT() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const { claimNFT: contractClaimNFT, hash, isPending, isConfirming, isSuccess, error, reset: resetContract } = useContract();
  const queryClient = useQueryClient();

  // Invalidate balance queries when transaction succeeds
  useEffect(() => {
    if (isSuccess) {
      // Add a timeout to allow blockchain state to update
      setTimeout(() => {
        queryClient.invalidateQueries({ 
          queryKey: ['readContract']
        });
        // Reset both the claim mutation and contract state
        claimMutation.reset();
        resetContract();
      }, 2000);
    }
  }, [isSuccess, queryClient]);

  const claimMutation = useMutation({
    mutationFn: async (tokenId: string) => {
      // Validate wallet connection
      if (!isConnected || !address) {
        throw new Error('Please connect your wallet first');
      }

      // Check and switch network if needed
      if (chainId !== baseSepolia.id) {
        try {
          await switchChain({ chainId: baseSepolia.id });
        } catch (switchError) {
          throw new Error('Please switch to Base Sepolia network');
        }
      }

      // Execute claim transaction
      contractClaimNFT(tokenId);
      
      return { tokenId, hash };
    },
    onSuccess: () => {
      // Invalidate NFT queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['nfts'] });
    },
  });

  return {
    claimNFT: claimMutation.mutate,
    isLoading: claimMutation.isPending || isPending || isConfirming,
    isSuccess: isSuccess,
    isError: claimMutation.isError || !!error,
    error: claimMutation.error || error,
    hash,
    reset: claimMutation.reset,
  };
}