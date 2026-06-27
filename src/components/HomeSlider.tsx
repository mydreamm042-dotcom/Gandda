"use client";

import { useEffect, useRef, useState } from "react";
import { Profile } from "@/types/profile";

export default function HomeSlider({ profile }: { profile: Profile }) {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => setCurrent(Math.round(el.scrollTop / el.clientHeight));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (i: number) => {
    containerRef.current?.scrollTo({ top: i * (containerRef.current.clientHeight), behavior: "smooth" });
  };

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full overflow-y-scroll snap-y snap-mandatory">
        <Slide bg="radial-gradient(ellipse at 50% 30%, #1a0a2e 0%, #0f0f18 70%)">
          <div className="text-6xl mb-5 animate-bounce">😲</div>
          <h1 className="text-white text-2xl font-bold leading-relaxed whitespace-pre-line text-center">{profile.greeting}</h1>
          <p className="text-purple-300/60 text-xs mt-6">아래로 내려보세요 👇</p>
          <ScrollHint />
        </Slide>

        <Slide bg="radial-gradient(ellipse at 50% 60%, #120820 0%, #0f0f18 70%)">
          <NeonTag>✦ 고백</NeonTag>
          <h2 className="text-white text-3xl font-bold leading-snug text-center mt-3">제 <GradText>이상형</GradText>을<br />마주쳤거든요!</h2>
          <p className="text-purple-200/70 text-sm mt-4 text-center leading-relaxed">처음 봤는데 왜 이렇게<br />눈길이 가는 거죠? 😅<br />조금만 더 읽어봐 주세요.</p>
          <ScrollHint />
        </Slide>

        <Slide bg="#0f0f18" justify="start" pt="pt-8">
          <p className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-3">✦ 제 소개</p>
          <div className="w-full bg-[#16102a] border border-[#2d1f55] rounded-2xl p-5">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-2xl border-2 border-purple-400/30 shrink-0">🐱</div>
              <div>
                <div className="text-white font-bold text-lg">{profile.name}</div>
                <div className="text-purple-400 text-xs mt-0.5 font-medium">{profile.age}</div>
                <div className="text-gray-500 text-xs mt-0.5">{profile.job}</div>
              </div>
            </div>
            <Divider />
            <p className="text-purple-400 text-xs font-bold tracking-wider uppercase mb-2">✦ 제 장점</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {profile.charms.map((c) => (<span key={c} className="text-xs px-3 py-1 rounded-xl bg-[#1e1040] border border-[#3d2080] text-purple-300">{c}</span>))}
            </div>
            <Divider />
            <span className="inline-flex items-center gap-2 text-xs font-bold text-pink-400 bg-[#1f0d1f] border border-pink-400/20 rounded-xl px-3 py-1.5">⚡ {profile.mbti}</span>
          </div>
          <ScrollHint pos="relative" mt="mt-4" />
        </Slide>

        <Slide bg="radial-gradient(ellipse at 50% 40%, #1a0530 0%, #0f0f18 70%)">
          <div className="text-5xl mb-4">💜</div>
          <h2 className="text-white text-xl font-bold text-center leading-relaxed mb-2">관심 있으시면<br />DM 주세요!</h2>
          <p className="text-gray-500 text-xs mb-6">기다리고 있을게요 🙂</p>
          <a href={`https://instagram.com/${profile.instagramId}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold text-sm px-7 py-3 rounded-2xl active:scale-95 transition-transform">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            인스타 DM 보내기
          </a>
          <p className="text-purple-400 text-lg font-bold mt-4">@{profile.instagramId}</p>
        </Slide>
      </div>

      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 z-10">
        {[0,1,2,3].map((i) => (
          <button key={i} onClick={() => scrollTo(i)} className={`w-1.5 rounded-full transition-all duration-300 ${i === current ? "h-5 bg-purple-400" : "h-1.5 bg-white/20"}`} />
        ))}
      </div>
    </div>
  );
}

function Slide({ children, bg, justify = "center", pt = "" }: { children: React.ReactNode; bg: string; justify?: "center"|"start"; pt?: string }) {
  return (
    <div className={`snap-start w-full h-full shrink-0 flex flex-col items-center ${justify==="center"?"justify-center":"justify-start"} px-6 pb-6 ${pt} relative overflow-y-auto`} style={{ minHeight: "100%", background: bg }}>
      {children}
    </div>
  );
}

function NeonTag({ children }: { children: React.ReactNode }) {
  return <span className="text-pink-400 text-xs font-bold tracking-widest border border-pink-400/30 rounded-full px-4 py-1">{children}</span>;
}

function GradText({ children }: { children: React.ReactNode }) {
  return <span style={{ background: "linear-gradient(90deg, #c084fc, #f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{children}</span>;
}

function Divider() {
  return <div className="h-px bg-[#2a1a4a] my-3" />;
}

function ScrollHint({ pos = "absolute", mt = "" }: { pos?: string; mt?: string }) {
  return (
    <div className={`${pos==="absolute"?"absolute bottom-6":""} ${mt} flex flex-col items-center gap-1`}>
      <svg className="w-4 h-4 text-gray-600 animate-bounce" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}
