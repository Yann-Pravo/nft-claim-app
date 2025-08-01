import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { baseSepolia } from 'wagmi/chains';
import { CONTRACT_ADDRESS, ERC1155_ABI, NATIVE_TOKEN_ADDRESS } from '../lib/contract';
import type { ClaimParams } from '../types/nft';

export function useContract() {
  const { address } = useAccount();
  const { writeContract, data: hash, isPending, error, reset } = useWriteContract();
  
  const { 
    isLoading: isConfirming, 
    isSuccess, 
    error: transactionError 
  } = useWaitForTransactionReceipt({
    hash,
    timeout: 60000,
  });

  const claimNFT = (tokenId: string) => {
    if (!address) {
      throw new Error('Wallet not connected');
    }

    const claimParams: ClaimParams = {
      receiver: address,
      tokenId: BigInt(tokenId),
      quantity: BigInt(1),
      currency: NATIVE_TOKEN_ADDRESS,
      pricePerToken: BigInt(0),
      allowlistProof: {
        proof: [],
        quantityLimitPerWallet: BigInt(0),
        pricePerToken: BigInt(0),
        currency: NATIVE_TOKEN_ADDRESS,
      },
      data: '0x' as `0x${string}`,
    };

    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ERC1155_ABI,
      functionName: 'claim',
      chainId: baseSepolia.id,
      args: [
        claimParams.receiver,
        claimParams.tokenId,
        claimParams.quantity,
        claimParams.currency,
        claimParams.pricePerToken,
        claimParams.allowlistProof,
        claimParams.data,
      ],
    });
  };

  return {
    claimNFT,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error: error || transactionError,
    reset,
  };
}