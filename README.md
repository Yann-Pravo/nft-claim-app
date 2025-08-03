# ERC1155 NFT Claiming dApp

A modern React TypeScript application for claiming free ERC1155 NFTs on Base Sepolia testnet. Built with Wagmi v2, Viem, and Tailwind CSS for a seamless Web3 experience.

![NFT Claiming Interface](https://img.shields.io/badge/React-18.x-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-blue?logo=tailwindcss) ![Wagmi](https://img.shields.io/badge/Wagmi-2.x-purple)

## 🚀 Features

- **🔗 Wallet Integration** - MetaMask and browser extension wallet support
- **🖼️ NFT Gallery** - Browse and view detailed NFT metadata with IPFS image support  
- **⚡ Free Claiming** - One-click NFT claiming with real-time transaction tracking
- **📱 Responsive Design** - Mobile-first UI with Tailwind CSS and shadcn/ui components
- **🔄 Live Balance Updates** - Automatic balance refresh after successful claims
- **🌐 Base Sepolia** - Deployed on Base testnet for fast, low-cost transactions
- **🎨 Modern UI** - Clean interface with Montserrat typography and Sonner notifications

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Web3**: Wagmi v2, Viem, Base Sepolia testnet
- **Styling**: Tailwind CSS, shadcn/ui, Radix UI primitives
- **State Management**: TanStack React Query for server state
- **Notifications**: Sonner for toast messages
- **Icons**: Lucide React
- **Build Tool**: Vite with TypeScript

## 📋 Prerequisites

- Node.js 18+ and npm
- MetaMask or compatible browser extension wallet
- Base Sepolia testnet ETH (for gas fees)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd nft-claim-app
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
VITE_CONTRACT_ADDRESS=0x0d26A64e833f84663b3aaDc311c352b3bb81e9Cf
VITE_API_BASE_URL=https://mint-api-production-7d50.up.railway.app
```

### 3. Development

```bash
# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

### 4. Wallet Setup

1. Install MetaMask browser extension
2. Add Base Sepolia network:
   - Network Name: Base Sepolia
   - RPC URL: https://sepolia.base.org
   - Chain ID: 84532
   - Currency Symbol: ETH
   - Block Explorer: https://sepolia.basescan.org
3. Get testnet ETH from [Base Sepolia faucet](https://faucet.quicknode.com/base/sepolia)

## 🏗️ Build & Deploy

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview

# Type checking
npm run type-check

# Linting
npm run lint
```

The build outputs to the `dist/` directory and can be deployed to any static hosting service.

## 🎮 How to Use

1. **Connect Wallet**: Click "Connect Wallet" and approve MetaMask connection
2. **Switch Network**: App will prompt to switch to Base Sepolia if needed
3. **Browse NFTs**: View available NFTs in the gallery with metadata and images
4. **Claim NFTs**: Click "Claim Now" for any NFT (completely free!)
5. **Track Progress**: Monitor transaction status and balance updates in real-time

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Header, Footer, Layout
│   ├── wallet/             # Wallet connection components
│   └── nft/                # NFT display and claiming components
├── hooks/                  # React Query and Web3 hooks
├── lib/                    # Configuration and utilities
├── types/                  # TypeScript type definitions
└── assets/                 # Static assets (logos, icons)
```

## 🔧 Configuration

### Contract Configuration

The app interacts with an ERC1155 contract deployed on Base Sepolia:

- **Contract Address**: `0x0d26A64e833f84663b3aaDc311c352b3bb81e9Cf`
- **Network**: Base Sepolia (Chain ID: 84532)
- **Functions Used**: `claim()`, `balanceOf()`

### API Endpoints

NFT metadata is fetched from:
- **Base URL**: `https://mint-api-production-7d50.up.railway.app`
- **GET /nfts** - List all available NFTs
- **GET /nfts/:id** - Get specific NFT details

## 🎨 Customization

### Styling

The app uses Tailwind CSS with custom configuration:

- **Font**: Montserrat (loaded from Google Fonts)
- **Components**: shadcn/ui with Radix UI primitives
- **Theme**: Clean, minimal design with responsive breakpoints

### Adding New Features

Key files to modify:
- `src/hooks/` - Add new Web3 or API interactions
- `src/components/nft/` - Modify NFT display and claiming logic
- `src/lib/contract.ts` - Update contract ABI or addresses

## 🔍 Troubleshooting

### Common Issues

1. **Wallet Not Connecting**
   - Ensure MetaMask is installed and unlocked
   - Try refreshing the page
   - Check browser console for errors

2. **Wrong Network**
   - App will prompt to switch to Base Sepolia
   - Add Base Sepolia network manually if needed

3. **Transaction Failing**
   - Ensure you have sufficient ETH for gas
   - Check if NFT is still available for claiming
   - Verify contract address in `.env`

4. **Images Not Loading**
   - IPFS images may take time to load
   - Check network connectivity
   - Some IPFS gateways may be slow

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

## 🌐 Deployment

The app can be deployed to any static hosting service:

- **Vercel**: Connect GitHub repo for automatic deployments
- **Netlify**: Drag and drop `dist/` folder or connect repo
- **GitHub Pages**: Upload `dist/` contents to gh-pages branch
- **IPFS**: For decentralized hosting

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ using React, TypeScript, and Web3 technologies.