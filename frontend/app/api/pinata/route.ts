import { NextRequest, NextResponse } from "next/server";

const PINATA_BASE = "https://api.pinata.cloud";

export async function GET() {
  const jwt = process.env.PINATA_JWT || process.env.NEXT_PUBLIC_PINATA_JWT;
  return NextResponse.json({ configured: Boolean(jwt) });
}

export async function POST(req: NextRequest) {
  const jwt = process.env.PINATA_JWT || process.env.NEXT_PUBLIC_PINATA_JWT;
  if (!jwt) {
    return NextResponse.json(
      {
        error:
          "Missing Pinata JWT. Set PINATA_JWT in frontend/.env.local and restart the dev server.",
      },
      { status: 500 },
    );
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const receiver = (formData.get("receiver") as string) || "";
  const sender = (formData.get("sender") as string) || "";
  const subject = (formData.get("subject") as string) || "NFT Mail";

  if (!file) {
    return NextResponse.json({ error: "Missing image file" }, { status: 400 });
  }

  if (!receiver) {
    return NextResponse.json(
      { error: "Missing receiver wallet address" },
      { status: 400 },
    );
  }

  try {
    const imageData = new FormData();
    imageData.append("file", file);

    const imagePinataRes = await fetch(`${PINATA_BASE}/pinning/pinFileToIPFS`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
      body: imageData,
    });

    if (!imagePinataRes.ok) {
      const errText = await imagePinataRes.text();
      return NextResponse.json(
        { error: `Pinata image upload failed: ${errText}` },
        { status: 502 },
      );
    }

    const imageJson = await imagePinataRes.json();
    const imageHash = imageJson.IpfsHash;
    const imageURI = `ipfs://${imageHash}`;

    const metadata = {
      name: `NFT Mail: ${subject}`,
      description: `Image NFT mail from ${sender} to ${receiver}`,
      image: imageURI,
      attributes: [
        {
          trait_type: "Receiver",
          value: receiver,
        },
        {
          trait_type: "Sender",
          value: sender,
        },
        {
          trait_type: "Protocol",
          value: "NFT Mail",
        },
      ],
    };

    const metadataRes = await fetch(`${PINATA_BASE}/pinning/pinJSONToIPFS`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify({
        pinataContent: metadata,
      }),
    });

    if (!metadataRes.ok) {
      const errText = await metadataRes.text();
      return NextResponse.json(
        { error: `Pinata metadata upload failed: ${errText}` },
        { status: 502 },
      );
    }

    const metadataJson = await metadataRes.json();
    const metadataHash = metadataJson.IpfsHash;

    return NextResponse.json({
      metadataURI: `ipfs://${metadataHash}`,
      imageURI,
      imageHash,
      metadataHash,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unexpected Pinata upload failure",
      },
      { status: 500 },
    );
  }
}
