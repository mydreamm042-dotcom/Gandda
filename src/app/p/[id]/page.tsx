"use client";

import { useEffect, useState } from "react";
import HomeSlider from "@/components/HomeSlider";
import { Profile, DEFAULT_PROFILE } from "@/types/profile";
import { use } from "react";

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ganta_profile");
      if (raw) {
        const saved = JSON.parse(raw) as Profile;
        if (saved.instagramId === id || saved.id === id) {
          setProfile(saved);
          return;
        }
      }
    } catch { /* ignore */ }
    setProfile({ ...DEFAULT_PROFILE, instagramId: id, id });
  }, [id]);

  if (!profile) return null;

  return (
    <main
      className="flex flex-col items-center justify-center min-h-dvh"
      style={{ background: "#0a0a0f" }}
    >
      <div
        className="w-full max-w-sm relative"
        style={{ height: "100dvh", maxHeight: 700 }}
      >
        <div className="absolute top-4 left-4 z-20">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: "#0f0f1899", color: "#c084fc", border: "1px solid #2a1a4a" }}
          >
            간따 ✨
          </span>
        </div>
        <HomeSlider profile={profile} />
      </div>
    </main>
  );
}
