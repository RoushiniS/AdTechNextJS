"use client";
import { useEffect, useRef, useState } from "react";

interface Ad {
  adUrl: string;
  ctaUrl: string;
  duration: number;
}

export default function VideoPlayer() {
  const [ad, setAd] = useState<Ad | null>(null);
  const [showAd, setShowAd] = useState(true);
  const [showSkip, setShowSkip] = useState(false);
  const mainVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Fetch ad from API
    fetch("/api/ad")
      .then((res) => res.json())
      .then((data) => {
        setAd(data);
        console.log("Ad loaded:", data);
      });
  }, []);

  const handleAdEnd = () => {
    console.log("Ad Completed");
    setShowAd(false);
    mainVideoRef.current?.play(); // play main video after ad
  };

  const handleAdClick = () => {
    if (ad?.ctaUrl) {
      console.log("Ad Clicked");
      window.open(ad.ctaUrl, "_blank");
    }
  };

  const handleSkip = () => {
    console.log("Ad Skipped");
    setShowAd(false);
    mainVideoRef.current?.play();
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {showAd && ad ? (
        <div style={{ position: "relative" }}>
          <video
            src={ad.adUrl}
            autoPlay
            muted
            playsInline
            controls={false}
            style={{ width: "100%", cursor: "pointer" }}
            onEnded={handleAdEnd}
            onClick={handleAdClick}
            onPlay={() => {
              // Show skip button after 5 seconds
              setTimeout(() => setShowSkip(true), 5000);
            }}
          />
          {showSkip && (
            <button
              onClick={handleSkip}
              style={{
                position: "absolute",
                bottom: "20px",
                right: "20px",
                padding: "8px 12px",
                background: "rgba(0,0,0,0.7)",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Skip Ad
            </button>
          )}
        </div>
      ) : (
        <video
          ref={mainVideoRef}
          src="/videos/sports.mp4"
          controls
          style={{ width: "100%" }}
        />
      )}
    </div>
  );
}
