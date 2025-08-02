import type { NFT } from '../../types/nft';
import { Card, CardContent } from '../ui/card';
import { AttributeList } from './AttributeList';
import { ClaimButton } from './ClaimButton';
import { convertIpfsUrl } from '../../lib/utils';
import { useNFTBalance } from '../../hooks/useNFTBalance';
import priceSvg from '../../assets/price.svg';
import { CompanyInfo } from './CompanyInfo';

interface NFTDetailProps {
  nft: NFT;
}

export function NFTDetail({ nft }: NFTDetailProps) {
  const { balance } = useNFTBalance(nft.id);
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="space-y-6 mb-6">
        <Card>
          <CardContent>
            <div className="aspect-square relative">
              <img
                src={convertIpfsUrl(nft.metadata.image)}
                alt={nft.metadata.name}
                className="w-full h-full object-cover"
              />
            </div>
          </CardContent>
        </Card>
        
        <CompanyInfo />
      </div>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">
            {nft.metadata.name}
          </h1>
          <p className="text-sm text-secondary mb-6">
            You own {balance}
          </p>
          <p className="text-secondary leading-relaxed">
            {nft.metadata.description}
          </p>
        </div>

        <AttributeList attributes={nft.metadata.attributes} />

        <div className='h-[1px] w-full my-6 bg-neutral-200' />
          <div className='space-y-2'>
            <div className="inline-flex text-xs bg-primary text-primary-foreground py-[3px] px-[9px]">Free Mint</div>
            <div className='flex items-center space-x-2'>
              <img
                src={priceSvg}
                alt="Price ETH"
                className="h-[17px] w-auto"
              />
              <div className="text-2xl font-semibold text-primary">0 ETH</div>
            </div>
          </div>
          
          <ClaimButton tokenId={nft.id} />
      </div>
    </div>
  );
}