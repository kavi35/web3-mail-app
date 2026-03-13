# NFT Mail

NFT Mail is a Web3 dApp that lets users send images on-chain as ERC721 NFTs to another wallet address, like decentralized visual email.

## Stack

- Solidity + Hardhat
- OpenZeppelin ERC721
- Next.js (App Router) + React + TypeScript
- Tailwind CSS + Framer Motion
- Ethers.js
- Pinata (IPFS)
- Base Sepolia (test) and Base Mainnet (production)

## Project Structure

```txt
mail app/
├─ contracts/
│  └─ NFTMail.sol
├─ scripts/
│  └─ deploy.js
├─ hardhat.config.js
├─ package.json
├─ .env.example
└─ frontend/
   ├─ app/
   │  ├─ api/
   │  │  └─ pinata/route.ts
   │  ├─ globals.css
   │  ├─ layout.tsx
   │  └─ page.tsx
   ├─ components/
   │  ├─ AnimatedBackground.tsx
   │  ├─ Footer.tsx
   │  ├─ GallerySection.tsx
   │  ├─ HeroSection.tsx
   │  ├─ HowItWorksSection.tsx
   │  ├─ LiveTransactionsSection.tsx
   │  ├─ TransactionProgress.tsx
   │  └─ UploadSection.tsx
   ├─ hooks/
   │  └─ useWallet.ts
   ├─ lib/
   │  ├─ constants.ts
   │  ├─ contract.ts
   │  └─ utils.ts
   ├─ types/
   │  └─ index.ts
   ├─ .env.example
   └─ package.json
```

## Smart Contract Features

`NFTMail.sol`:

- ERC721 NFT contract
- `sendNFTMail(receiver, metadataURI, subject)` mints directly to receiver
- Stores mail metadata in struct and mappings
- Tracks sent and received token IDs by wallet
- Emits `NFTMailSent` event for live feed

## Setup

### 1. Install dependencies

At project root:

```bash
npm install
```

At frontend:

```bash
cd frontend
npm install
```

### 2. Environment files

Root `.env` (copy from `.env.example`):

```env
PRIVATE_KEY=your_wallet_private_key_without_0x
ALCHEMY_API_KEY=your_alchemy_key
BASESCAN_API_KEY=your_basescan_key
NEXT_PUBLIC_CONTRACT_ADDRESS=
NEXT_PUBLIC_BASE_SEPOLIA_RPC=https://sepolia.base.org
NEXT_PUBLIC_PINATA_JWT=
NEXT_PUBLIC_PINATA_GATEWAY=https://gateway.pinata.cloud
```

Frontend `.env.local` (copy from `frontend/.env.example`):

```env
NEXT_PUBLIC_CHAIN_MODE=base-sepolia
NEXT_PUBLIC_BASE_RPC=https://sepolia.base.org
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYOUR_DEPLOYED_CONTRACT
PINATA_JWT=your_pinata_jwt
```

## Deploy To Base Sepolia

1. Fund deployer wallet with Base Sepolia ETH.
2. Compile contract:

```bash
npm run compile
```

3. Deploy:

```bash
npm run deploy:sepolia
```

4. Copy deployed contract address into:

- `frontend/.env.local` => `NEXT_PUBLIC_CONTRACT_ADDRESS`

5. Verify manually (if not auto-verified):

```bash
npm run verify:sepolia -- <DEPLOYED_CONTRACT_ADDRESS>
```

## Deploy To Base Mainnet

1. Set production keys in root `.env`.
2. Set frontend chain mode:

```env
NEXT_PUBLIC_CHAIN_MODE=base-mainnet
NEXT_PUBLIC_BASE_RPC=https://mainnet.base.org
```

3. Deploy:

```bash
npm run deploy:mainnet
```

4. Verify:

```bash
npm run verify:mainnet -- <DEPLOYED_CONTRACT_ADDRESS>
```

5. Update `frontend/.env.local` with mainnet contract address.

## Run Frontend

```bash
cd frontend
npm run dev
```

Open `http://localhost:3000`.

## UX Features Included

- Futuristic hero with animated background
- Wallet connect + network targeting for Base
- Drag-drop image upload with NFT preview
- IPFS upload via server API route
- Mint-and-send transaction flow
- Progress bar and toast notifications
- Sent and received NFT galleries
- Live transfer feed with BaseScan links
- Responsive glassmorphism interface
