import { useAccount, useReadContract } from 'wagmi';
import { CONTRACT_ADDRESS, ERC1155_ABI } from '../lib/contract';

export function useNFTBalance(tokenId: string) {
  const { address, isConnected } = useAccount();

  const { data: balance, isLoading, error } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ERC1155_ABI,
    functionName: 'balanceOf',
    args: [address || '0x0000000000000000000000000000000000000000', BigInt(tokenId)],
    query: {
      enabled: isConnected && !!address && !!tokenId,
    },
  });

  return {
    balance: isConnected && balance ? Number(balance) : 0,
    isLoading,
    error,
  };
}