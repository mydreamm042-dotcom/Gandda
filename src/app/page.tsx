"use client";

import { useState } from "react";
import HomeSlider from "@/components/HomeSlider";
import QRModal from "@/components/QRModal";
import { DEFAULT_PROFILE } from "@/types/profile";

export default function HomePage() {
  const [showQR, setShowQR] = useState(false);

  const profileUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/p/${DEFAULT_PROFILE.id}`
      : `https://ganta.app/p/${DEFAULT_PROFILE.id}`;

  return (
    <main className="relative w-full h-dvh overflow-hidden bg-black">
      <div className="mx-auto h-full max-w-sm relative">
        <HomeSlider profile={DEFAULT_PROFILE} />

        {/* QR Button */}
        <button
          onClick={() => setShowQR(true)}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur text-gray-800 font-bold px-6 py-3 rounded-full shadow-xl flex items-center gap-2 active:scale-95 transition-transform z-20"
        >
          <span className="text-lg">⬛</span>
          내 QR 보기
        </button>

        {/* App brand */}
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-black/30 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur">
            간따 ✨
          </span>
        </div>
      </div>

      {showQR && (
        <QRModal url={profileUrl} onClose={() => setShowQR(false)} />
      )}
    </main>
  );
}
