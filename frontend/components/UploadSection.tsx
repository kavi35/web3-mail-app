"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { UploadCloud, SendHorizonal } from "lucide-react";
import { getWriteContract } from "@/lib/contract";
import { toHttpGatewayUri } from "@/lib/utils";
import { TransactionProgress } from "@/components/TransactionProgress";
import { TxProgressState } from "@/types";

interface UploadSectionProps {
  sender: string;
  canSend: boolean;
  onSent: (txHash: string) => void;
}

export function UploadSection({ sender, canSend, onSent }: UploadSectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [receiver, setReceiver] = useState("");
  const [subject, setSubject] = useState("New NFT Mail");
  const [pinataReady, setPinataReady] = useState<boolean | null>(null);
  const [progress, setProgress] = useState<TxProgressState>({
    status: "idle",
    message: "",
  });

  useEffect(() => {
    const checkPinataConfig = async () => {
      try {
        const res = await fetch("/api/pinata", { method: "GET" });
        const json = await res.json();
        setPinataReady(Boolean(json.configured));
      } catch {
        setPinataReady(false);
      }
    };

    checkPinataConfig();
  }, []);

  const onDrop = useCallback((accepted: File[]) => {
    if (!accepted.length) return;
    const nextFile = accepted[0];
    setFile(nextFile);
    setPreview(URL.createObjectURL(nextFile));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
  });

  const buttonDisabled = useMemo(() => {
    return (
      !file ||
      !receiver ||
      !canSend ||
      pinataReady === false ||
      progress.status === "uploading" ||
      progress.status === "minting" ||
      progress.status === "confirming"
    );
  }, [file, receiver, canSend, pinataReady, progress.status]);

  const handleMintAndSend = async () => {
    if (!file) return toast.error("Please upload an image");
    if (!receiver) return toast.error("Enter a receiver address");
    if (pinataReady === false) {
      return toast.error(
        "Pinata is not configured. Add PINATA_JWT in frontend/.env.local and restart dev server.",
        { id: "pinata-missing" },
      );
    }

    try {
      setProgress({
        status: "uploading",
        message: "Uploading image and metadata to IPFS...",
      });

      const fd = new FormData();
      fd.append("file", file);
      fd.append("receiver", receiver);
      fd.append("sender", sender);
      fd.append("subject", subject);

      const uploadRes = await fetch("/api/pinata", {
        method: "POST",
        body: fd,
      });

      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok) {
        throw new Error(uploadJson.error || "IPFS upload failed");
      }

      setProgress({
        status: "minting",
        message: "Minting NFT and sending to wallet...",
      });

      const contract = await getWriteContract();
      const tx = await contract.sendNFTMail(
        receiver,
        uploadJson.metadataURI,
        subject,
      );

      setProgress({
        status: "confirming",
        message: "Waiting for Base confirmation...",
        txHash: tx.hash,
      });

      await tx.wait();

      setProgress({
        status: "success",
        message: "NFT Mail sent successfully",
        txHash: tx.hash,
      });

      toast.success("NFT Mail sent");
      onSent(tx.hash);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to send NFT mail";
      setProgress({ status: "error", message });
      toast.error(message, {
        id: message.includes("Pinata") ? "pinata-missing" : "mint-error",
      });
    }
  };

  return (
    <section className="mx-auto mt-8 w-full max-w-7xl px-6 md:px-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-2xl md:p-10">
        <h2 className="text-3xl font-bold text-white">Upload and Send</h2>
        <p className="mt-2 text-sm text-slate-300">
          Drag an image, set a receiver, and mint-deliver in one flow.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div
            {...getRootProps()}
            className={`cursor-pointer rounded-2xl border border-dashed p-8 text-center transition ${
              isDragActive
                ? "border-cyan-300 bg-cyan-400/10"
                : "border-white/20 bg-black/20"
            }`}
          >
            <input {...getInputProps()} />
            <UploadCloud className="mx-auto h-9 w-9 text-cyan-300" />
            <p className="mt-3 text-sm text-slate-200">
              {isDragActive
                ? "Drop image here"
                : "Drag and drop image or click to upload"}
            </p>
          </div>

          <div className="space-y-4">
            <input
              value={receiver}
              onChange={(e) => setReceiver(e.target.value.trim())}
              placeholder="Receiver wallet address (0x...)"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none ring-cyan-300/40 placeholder:text-slate-400 focus:ring"
            />

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none ring-cyan-300/40 placeholder:text-slate-400 focus:ring"
            />

            <button
              onClick={handleMintAndSend}
              disabled={buttonDisabled}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SendHorizonal className="h-4 w-4" /> Mint and Send NFT
            </button>

            <p className="text-xs text-slate-400">
              {canSend
                ? "Wallet connected and ready"
                : "Connect wallet to continue"}
            </p>

            {pinataReady === false && (
              <p className="text-xs text-amber-300">
                Pinata JWT missing. Set PINATA_JWT in frontend/.env.local then
                restart.
              </p>
            )}
          </div>
        </div>

        {preview && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-3">
            <p className="mb-2 text-xs uppercase tracking-widest text-cyan-200">
              NFT Preview
            </p>
            <img
              src={toHttpGatewayUri(preview, "")}
              alt="Preview"
              className="h-60 w-full rounded-xl object-cover"
            />
          </div>
        )}

        <TransactionProgress state={progress} />
      </div>
    </section>
  );
}
