"use client";

import HomeSlider from "@/components/HomeSlider";
import { DEFAULT_PROFILE } from "@/types/profile";

export default function ProfilePage() {
  // Later: fetch profile by id from DB
  const profile = DEFAULT_PROFILE;

  return (
    <main className="relative w-full h-dvh overflow-hidden bg-black">
      <div className="mx-auto h-full max-w-sm relative">
        <HomeSlider profile={profile} />

        <div className="absolute top-4 left-4 z-20">
          <span className="bg-black/30 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur">
            간따 ✨
          </span>
        </div>
      </div>
    </main>
  );
}
