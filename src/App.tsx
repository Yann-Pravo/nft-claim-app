import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { config } from './lib/wagmi';
import { Layout } from './components/layout/Layout';
import { NFTDetail } from './components/nft/NFTDetail';
import { NFTGallery } from './components/nft/NFTGallery';
import { Toaster } from 'sonner';
import { useNFTs } from './hooks/useNFTs';
import type { NFT } from './types/nft';
import { Loader2, AlertCircle } from 'lucide-react';

const queryClient = new QueryClient();

function NFTApp() {
  const { data: nfts, isLoading, error } = useNFTs();
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);

  // Set the first NFT as selected when data loads
  if (nfts && nfts.length > 0 && !selectedNFT) {
    setSelectedNFT(nfts[0]);
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading NFTs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-2">Failed to load NFTs</p>
          <p className="text-gray-600 text-sm">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!nfts || nfts.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-600">No NFTs available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {selectedNFT && (
        <>
          <NFTDetail nft={selectedNFT} />
          <NFTGallery
            nfts={nfts}
            currentNFTId={selectedNFT.id}
            onNFTSelect={setSelectedNFT}
          />
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <Layout>
          <NFTApp />
        </Layout>
        <Toaster />
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;