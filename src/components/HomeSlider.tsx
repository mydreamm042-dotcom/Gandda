"use client";

import { useState, useEffect, useRef } from "react";
import { Profile } from "@/types/profile";

interface HomeSliderProps {
  profile: Profile;
}

const slides = (profile: Profile) => [
  {
    id: "greeting",
    bg: "from-rose-500 to-pink-600",
    content: (
      <div className="flex flex-col items-center justify-center h-full gap-6 px-8 text-center">
        <div className="text-7xl animate-bounce">😮</div>
        <h1 className="text-white text-3xl font-bold leading-snug whitespace-pre-line drop-shadow-lg">
          {profile.greeting}
        </h1>
        <p className="text-pink-100 text-sm mt-4 animate-pulse">
          아래로 스크롤해보세요 👇
        </p>
      </div>
    ),
  },
  {
    id: "catchphrase",
    bg: "from-fuchsia-500 to-purple-600",
    content: (
      <div className="flex flex-col items-center justify-center h-full gap-6 px-8 text-center">
        <div className="text-7xl">🥹</div>
        <h2 className="text-white text-3xl font-bold leading-snug">
          {profile.catchphrase}
        </h2>
        <p className="text-purple-200 text-lg">
          그래서 용기내어 인사드려요
        </p>
      </div>
    ),
  },
  {
    id: "intro",
    bg: "from-violet-500 to-indigo-600",
    content: (
      <div className="flex flex-col items-center justify-center h-full gap-5 px-8 text-center">
        <div className="text-5xl">👋</div>
        <h2 className="text-white text-2xl font-bold">저를 소개할게요</h2>
        <div className="bg-white/20 backdrop-blur rounded-2xl p-5 w-full max-w-xs space-y-3">
          <InfoRow label="이름" value={profile.name} />
          <InfoRow label="나이" value={`${profile.age}살`} />
          {profile.mbti && <InfoRow label="MBTI" value={profile.mbti} />}
          {profile.job && <InfoRow label="직업" value={profile.job} />}
        </div>
      </div>
    ),
  },
  {
    id: "hobbies",
    bg: "from-blue-500 to-cyan-500",
    content: (
      <div className="flex flex-col items-center justify-center h-full gap-5 px-8 text-center">
        <div className="text-5xl">🎯</div>
        <h2 className="text-white text-2xl font-bold">취미 & 관심사</h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {profile.hobbies.map((h) => (
            <span
              key={h}
              className="bg-white/30 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur"
            >
              {h}
            </span>
          ))}
        </div>
        <h2 className="text-white text-2xl font-bold mt-2">저의 매력 포인트</h2>
        <div className="space-y-2 w-full max-w-xs">
          {profile.charms.map((c) => (
            <div
              key={c}
              className="bg-white/20 text-white px-4 py-2 rounded-xl text-sm backdrop-blur"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "contact",
    bg: "from-emerald-500 to-teal-600",
    content: (
      <div className="flex flex-col items-center justify-center h-full gap-6 px-8 text-center">
        <div className="text-7xl">💌</div>
        <h2 className="text-white text-2xl font-bold">관심 있으시면</h2>
        <p className="text-emerald-100 text-lg">DM 주세요 🙏</p>
        <a
          href={`https://instagram.com/${profile.instagramId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-emerald-600 font-bold text-xl px-8 py-4 rounded-2xl shadow-lg active:scale-95 transition-transform"
        >
          @{profile.instagramId}
        </a>
        <p className="text-emerald-200 text-xs mt-2">
          인스타그램으로 이동해요 ✨
        </p>
      </div>
    ),
  },
];

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-white text-sm">
      <span className="text-white/70">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

export default function HomeSlider({ profile }: HomeSliderProps) {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const slideData = slides(profile);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const index = Math.round(container.scrollTop / container.clientHeight);
      setCurrent(index);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* Scroll container */}
      <div
        ref={containerRef}
        className="w-full h-full overflow-y-scroll snap-y snap-mandatory"
        style={{ scrollbarWidth: "none" }}
      >
        {slideData.map((slide) => (
          <div
            key={slide.id}
            className={`snap-start w-full h-full flex-shrink-0 bg-gradient-to-br ${slide.bg}`}
            style={{ minHeight: "100%" }}
          >
            {slide.content}
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
        {slideData.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              containerRef.current?.scrollTo({
                top: i * (containerRef.current?.clientHeight ?? 0),
                behavior: "smooth",
              });
            }}
            className={`w-2 rounded-full transition-all duration-300 ${
              i === current ? "h-6 bg-white" : "h-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
