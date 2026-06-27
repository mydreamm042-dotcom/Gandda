"use client";

import { useEffect, useState } from "react";
import HomeSlider from "@/components/HomeSlider";
import QRView from "@/components/QRView";
import EditView from "@/components/EditView";
import { Profile, loadProfile } from "@/types/profile";

type Tab = "home" | "qr" | "edit";

export default function HomePage() {
  const [tab, setTab] = useState<Tab>("home");
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
  }, []);

  if (!profile) return null;

  return (
    <main
      className="flex flex-col items-center justify-start min-h-dvh"
      style={{ background: "#0a0a0f" }}
    >
      <div className="w-full max-w-sm flex items-center justify-between px-5 py-4">
        <span
          className="text-xl font-bold"
          style={{
            background: "linear-gradient(90deg, #c084fc, #f472b6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          간따
        </span>
        <div className="flex gap-2">
          <TabChip active={tab !== "edit"} onClick={() => setTab("home")}>
            내 프로필
          </TabChip>
          <TabChip active={tab === "edit"} onClick={() => setTab("edit")}>
            편집
          </TabChip>
        </div>
      </div>

      <div
        className="w-[340px] relative"
        style={{
          height: 620,
          background: "#0f0f18",
          borderRadius: 36,
          border: "2px solid #2a1a4a",
          overflow: "hidden",
          boxShadow: "0 0 40px #7c3aed22, 0 0 0 1px #7c3aed33",
        }}
      >
        <div className="absolute inset-0 bottom-[60px] overflow-hidden">
          {tab === "home" && <HomeSlider profile={profile} />}
          {tab === "qr" && <QRView instagramId={profile.instagramId} />}
          {tab === "edit" && (
            <EditView
              profile={profile}
              onSave={(p) => {
                setProfile(p);
                setTab("qr");
              }}
            />
          )}
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-[60px] flex items-center justify-around"
          style={{ background: "#0c0c18", borderTop: "1px solid #1e1a30" }}
        >
          <NavBtn
            active={tab === "home"}
            onClick={() => setTab("home")}
            label="홈"
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={tab === "home" ? 2.5 : 1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            }
          />
          <button
            onClick={() => setTab("qr")}
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-2xl -mt-4 active:scale-95 transition-transform"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #ec4899)",
              boxShadow: "0 4px 20px #7c3aed66",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path strokeLinecap="round" d="M14 14h2m3 0h1M14 17v1m0 3h1m3-4v4m-3 0h3" />
            </svg>
            <span className="text-white text-[10px] font-bold">QR</span>
          </button>
          <NavBtn
            active={tab === "edit"}
            onClick={() => setTab("edit")}  
            label="편집"
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={tab === "edit" ? 2.5 : 1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            }
          />
        </div>
      </div>

      <p className="text-gray-700 text-xs mt-4">간단하게 번호따자 ✨</p>
    </main>
  );
}

function TabChip({
  active, onClick, children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="text-xs px-3 py-1 rounded-full border transition-all"
      style={{
        borderColor: active ? "#c084fc" : "#333",
        background: active ? "#1a0a2e" : "transparent",
        color: active ? "#c084fc" : "#666",
      }}
    >
      {children}
    </button>
  );
}

function NavBtn({
  active, onClick, label, icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors"
      style={{ color: active ? "#c084fc" : "#555" }}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
