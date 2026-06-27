"use client";

import { useState } from "react";
import { Profile, saveProfile } from "@/types/profile";

export default function EditView({ profile, onSave }: { profile: Profile; onSave: (p: Profile) => void }) {
  const [form, setForm] = useState({
    name: profile.name,
    age: profile.age,
    job: profile.job,
    mbti: profile.mbti,
    instagramId: profile.instagramId,
    charms: profile.charms.join(","),
    greeting: profile.greeting.replace(/\n/g, " "),
  });
  const [saved, setSaved] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSave = () => {
    const updated: Profile = {
      ...profile,
      name: form.name, age: form.age, job: form.job, mbti: form.mbti,
      instagramId: form.instagramId.replace("@", ""),
      charms: form.charms.split(",").map((t) => t.trim()).filter(Boolean),
      greeting: form.greeting,
    };
    saveProfile(updated);
    onSave(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="h-full overflow-y-auto px-5 pt-5 pb-8 flex flex-col gap-4">
      <Section label="기본 정보">
        <Field label="이름" value={form.name} onChange={set("name")} placeholder="이름" />
        <Field label="나이 · 지역" value={form.age} onChange={set("age")} placeholder="26살 · 서울" />
        <Field label="직업" value={form.job} onChange={set("job")} placeholder="직업" />
        <Field label="MBTI" value={form.mbti} onChange={set("mbti")} placeholder="ENFP" />
      </Section>
      <Section label="인스타 아이디">
        <Field label="@ 핸들" value={form.instagramId} onChange={set("instagramId")} placeholder="instagram_id" />
      </Section>
      <Section label="장점 태그">
        <Field label="쉼표(,)로 구분" value={form.charms} onChange={set("charms")} placeholder="유머있음 😄,요리잘함 🍳" />
        <div className="flex flex-wrap gap-1.5 mt-1">
          {form.charms.split(",").filter(Boolean).map((c, i) => (
            <span key={i} className="text-xs px-3 py-1 rounded-xl bg-[#1e1040] border border-[#3d2080] text-purple-300">{c.trim()}</span>
          ))}
        </div>
      </Section>
      <Section label="첫 화면 인사말">
        <div className="flex flex-col gap-1">
          <label className="text-gray-500 text-xs">슬라이드 1 문구</label>
          <textarea className="bg-[#16102a] border border-[#2d1f55] rounded-xl px-3 py-2 text-white text-sm outline-none resize-none focus:border-purple-400 transition-colors" rows={3} value={form.greeting} onChange={set("greeting")} placeholder="놀랐죠? 저도 당신 보고 놀랐어요" />
        </div>
      </Section>
      <button onClick={handleSave} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold text-sm active:scale-95 transition-transform mt-1">
        {saved ? "✅ 저장됐어요!" : "저장하고 QR 업데이트"}
      </button>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-purple-400 text-xs font-bold tracking-widest uppercase">{label}</p>
      {children}
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-gray-500 text-xs">{label}</label>
      <input className="bg-[#16102a] border border-[#2d1f55] rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-purple-400 transition-colors" value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );
}
