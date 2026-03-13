# NFT Mail Frontend

## Commands

```bash
npm run dev
npm run build
npm run start
```

## Environment

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_CHAIN_MODE=base-sepolia
NEXT_PUBLIC_BASE_RPC=https://sepolia.base.org
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYOUR_DEPLOYED_CONTRACT
PINATA_JWT=your_pinata_jwt
```

## Notes

- Wallet interactions use Ethers.js BrowserProvider.
- `/api/pinata` uploads image + metadata to IPFS via Pinata.
- Contract integration expects `NFTMail` deployed on Base.
