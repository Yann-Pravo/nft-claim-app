export const CONTRACT_ADDRESS = '0x0d26A64e833f84663b3aaDc311c352b3bb81e9Cf' as const;

export const ERC1155_ABI = [
  {
    type: 'function',
    name: 'claim',
    stateMutability: 'payable',
    inputs: [
      {
        type: 'address',
        name: '_receiver',
      },
      {
        type: 'uint256',
        name: '_tokenId',
      },
      {
        type: 'uint256',
        name: '_quantity',
      },
      {
        type: 'address',
        name: '_currency',
      },
      {
        type: 'uint256',
        name: '_pricePerToken',
      },
      {
        type: 'tuple',
        name: '_allowlistProof',
        components: [
          {
            type: 'bytes32[]',
            name: 'proof',
          },
          {
            type: 'uint256',
            name: 'quantityLimitPerWallet',
          },
          {
            type: 'uint256',
            name: 'pricePerToken', 
          },
          {
            type: 'address',
            name: 'currency',
          },
        ],
      },
      {
        type: 'bytes',
        name: '_data',
      },
    ],
    outputs: [],
  },
  {
    type: 'function',
    name: 'balanceOf',
    stateMutability: 'view',
    inputs: [
      {
        type: 'address',
        name: 'account',
      },
      {
        type: 'uint256',
        name: 'id',
      },
    ],
    outputs: [
      {
        type: 'uint256',
        name: '',
      },
    ],
  },
] as const;

export const NATIVE_TOKEN_ADDRESS = '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee' as const;