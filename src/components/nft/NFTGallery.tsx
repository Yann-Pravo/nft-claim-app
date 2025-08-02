import type { NFT } from '../../types/nft';
import { NFTCard } from './NFTCard';

interface NFTGalleryProps {
  nfts: NFT[];
  currentNFTId: string;
  onNFTSelect: (nft: NFT) => void;
}

export function NFTGallery({ nfts, currentNFTId, onNFTSelect }: NFTGalleryProps) {
  // Filter out the currently displayed NFT and show only first 4
  const availableNFTs = nfts
    .filter(nft => nft.id !== currentNFTId)
    .slice(0, 4);

  if (availableNFTs.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">More from this collection</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {availableNFTs.map((nft) => (
          <NFTCard
            key={nft.id}
            nft={nft}
            onClick={() => onNFTSelect(nft)}
          />
        ))}
      </div>
    </div>
  );
}