import type { NFT } from '../../types/nft';
import { Card, CardContent } from '../ui/card';
import { convertIpfsUrl } from '../../lib/utils';

interface NFTCardProps {
  nft: NFT;
  onClick: () => void;
}

export function NFTCard({ nft, onClick }: NFTCardProps) {
  return (
    <Card 
      className="cursor-pointer"
      onClick={onClick}
    >
      <CardContent>
        <div className="aspect-square relative mb-3">
          <img
            src={convertIpfsUrl(nft.metadata.image)}
            alt={nft.metadata.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="space-y-1">
          <h3 className="font-semibold leading-tight">
            {nft.metadata.name}
          </h3>
          <div className="text-xs text-secondary">
            0.0 ETH
          </div>
        </div>
      </CardContent>
    </Card>
  );
}