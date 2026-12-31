"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  compact?: boolean;
  className?: string;
  liveUrl?: string | null;
  regionOverride?: AmazonStoreRegion;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  compact = false,
  className = "",
  liveUrl,
  regionOverride,
}: AmazonButtonProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("ccemf-region-change", onChange);
    return () => window.removeEventListener("ccemf-region-change", onChange);
  }, []);

  const region = regionOverride || detectedRegion;
  const href =
    region === "ES" && liveUrl
      ? liveUrl
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeName = region === "ES" ? "Amazon España" : "Amazon USA/Latam";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#261811] font-extrabold text-[#fbf4ec] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3d281e] ${
        compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-xs sm:text-sm"
      } ${className}`}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#efb98b] text-[10px] font-black text-[#261811]">
        →
      </span>
      <span>{label || `Ver precio en ${storeName}`}</span>
    </a>
  );
}
