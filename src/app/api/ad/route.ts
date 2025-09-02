import { NextResponse } from "next/server";

export async function GET() {
  // Mock ad + main video data
  const adData = {
    adUrl: "/videos/ad.mp4", // place a short ad video in public/videos
    mainUrl: "/videos/sports.mp4", // main sports video
    ctaUrl: "https://example.com", // call-to-action (ad click redirect)
  };

  return NextResponse.json(adData);
}

