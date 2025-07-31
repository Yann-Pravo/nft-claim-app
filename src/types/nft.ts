export interface NFT {
  chainId: number;
  id: string;
  metadata: {
    name: string;
    description: string;
    image: string;
    attributes: {
      trait_type: string;
      value: string;
    }[];
  };
  tokenAddress: string;
  tokenURI: string;
  type: string;
}

export interface ClaimParams {
  receiver: `0x${string}`;
  tokenId: bigint;
  quantity: bigint;
  currency: `0x${string}`;
  pricePerToken: bigint;
  allowlistProof: {
    proof: `0x${string}`[];
    quantityLimitPerWallet: bigint;
    pricePerToken: bigint;
    currency: `0x${string}`;
  };
  data: `0x${string}`;
}