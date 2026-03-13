import { NextRequest, NextResponse } from "next/server";

const ALCHEMY_BASE_MAINNET = "https://base-mainnet.g.alchemy.com";
const ALCHEMY_BASE_SEPOLIA = "https://base-sepolia.g.alchemy.com";

type ChainMode = "base-mainnet" | "base-sepolia";

function resolveChainMode(input: string | null): ChainMode {
  if (input === "base-mainnet") return "base-mainnet";
  if (input === "base-sepolia") return "base-sepolia";

  const configured = process.env.NEXT_PUBLIC_CHAIN_MODE;
  return configured === "base-mainnet" ? "base-mainnet" : "base-sepolia";
}

function resolveAlchemyBase(chain: ChainMode) {
  return chain === "base-mainnet" ? ALCHEMY_BASE_MAINNET : ALCHEMY_BASE_SEPOLIA;
}

function getAlchemyApiKey() {
  return (
    process.env.ALCHEMY_API_KEY || process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || ""
  );
}

export async function GET(req: NextRequest) {
  const apiKey = getAlchemyApiKey();

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Missing Alchemy API key. Set ALCHEMY_API_KEY in frontend/.env.local and restart dev server.",
      },
      { status: 500 },
    );
  }

  const { searchParams } = new URL(req.url);
  const owner = (searchParams.get("owner") || "").trim();
  const pageKey = (searchParams.get("pageKey") || "").trim();
  const withMetadata = (searchParams.get("withMetadata") || "true").trim();
  const chain = resolveChainMode(searchParams.get("chain"));

  if (!owner) {
    return NextResponse.json(
      { error: "Missing owner query param. Example: /api/nft?owner=0x..." },
      { status: 400 },
    );
  }

  const baseUrl = resolveAlchemyBase(chain);
  const upstream = new URL(`${baseUrl}/nft/v3/${apiKey}/getNFTsForOwner`);
  upstream.searchParams.set("owner", owner);
  upstream.searchParams.set("withMetadata", withMetadata);
  upstream.searchParams.set("pageSize", "100");
  if (pageKey) upstream.searchParams.set("pageKey", pageKey);

  try {
    const res = await fetch(upstream.toString(), {
      method: "GET",
      headers: {
        accept: "application/json",
      },
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        {
          error: data?.error || "Alchemy NFT API request failed",
          details: data,
        },
        { status: res.status },
      );
    }

    const ownedNfts = Array.isArray(data.ownedNfts) ? data.ownedNfts : [];
    const nfts = ownedNfts.map((nft: any) => ({
      contractAddress: nft?.contract?.address || "",
      tokenId: nft?.tokenId || "",
      tokenType: nft?.tokenType || "",
      name: nft?.name || nft?.raw?.metadata?.name || "Untitled NFT",
      image:
        nft?.image?.cachedUrl ||
        nft?.image?.thumbnailUrl ||
        nft?.image?.pngUrl ||
        nft?.raw?.metadata?.image ||
        "",
      description: nft?.description || nft?.raw?.metadata?.description || "",
      balance: nft?.balance || "1",
      raw: nft,
    }));

    return NextResponse.json({
      chain,
      owner,
      totalCount: data.totalCount || nfts.length,
      pageKey: data.pageKey || null,
      nfts,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unexpected API failure",
      },
      { status: 500 },
    );
  }
}
