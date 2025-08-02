import { useAccount } from 'wagmi';
import { Button } from '../ui/button';
import { useClaimNFT } from '../../hooks/useClaimNFT';
import { Loader2, Check } from 'lucide-react';
import { useEffect, useCallback } from 'react';
import { toast } from 'sonner';

interface ClaimButtonProps {
  tokenId: string;
  disabled?: boolean;
}

export function ClaimButton({ tokenId, disabled }: ClaimButtonProps) {
  const { isConnected } = useAccount();
  const { claimNFT, isLoading, isSuccess, isError, error, hash, reset } = useClaimNFT();
  
  // Show transaction hash when confirming
  const showTransactionLink = hash && !isSuccess && !isError;

  const showSuccessToast = useCallback(() => {
    if (hash) {
      toast.success("NFT Claimed Successfully!", {
        description: `Transaction confirmed! Hash: ${hash.slice(0, 10)}...`,
      });
      // Reset after 3 seconds
      setTimeout(() => {
        reset();
      }, 3000);
    }
  }, [hash, reset]);

  const showErrorToast = useCallback(() => {
    if (error) {
      toast.error("Claim Failed", {
        description: error.message || "Something went wrong while claiming the NFT",
      });
    }
  }, [error]);

  useEffect(() => {
    if (isSuccess) {
      showSuccessToast();
    }
  }, [isSuccess, showSuccessToast]);

  useEffect(() => {
    if (isError) {
      showErrorToast();
    }
  }, [isError, showErrorToast]);

  const handleClaim = () => {
    if (!isConnected) {
      toast.error("Wallet not connected", {
        description: "Please connect your wallet to claim this NFT",
      });
      return;
    }
    claimNFT(tokenId);
  };

  if (isSuccess) {
    return (
      <Button disabled className="w-full">
        <Check className="w-4 h-4 mr-2" />
        Claimed!
      </Button>
    );
  }

  if (isError) {
    return (
      <Button 
        onClick={handleClaim}
        variant="destructive"
        disabled={disabled}
        className="w-full"
      >
        Try Again
      </Button>
    );
  }

  return (
    <div className="space-y-2">
      <Button 
        onClick={handleClaim}
        disabled={!isConnected || isLoading || disabled}
        className="w-full"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            {hash ? 'Confirming...' : 'Claiming...'}
          </>
        ) : (
          'Claim Now'
        )}
      </Button>
      
      {showTransactionLink && (
        <div className="text-xs text-gray-600">
          <p>Transaction submitted!</p>
          <a 
            href={`https://sepolia.basescan.org/tx/${hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            View on BaseScan: {hash.slice(0, 10)}...
          </a>
          <p className="mt-1">Waiting for confirmation...</p>
        </div>
      )}
    </div>
  );
}