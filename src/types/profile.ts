export interface Profile {
  id: string;
  name: string;
  age: string;
  mbti: string;
  job: string;
  charms: string[];
  greeting: string;
  instagramId: string;
}

export const DEFAULT_PROFILE: Profile = {
  id: "demo",
  name: "김민준",
  age: "26살 · 서울",
  mbti: "ENFP",
  job: "UX 디자이너",
  charms: ["유머있음 😄", "요리잘함 🍳", "운동매일 💪", "잘들어줌 👂"],
  greeting: "놀랐죠?\n저도 당신 보고\n놀랐어요",
  instagramId: "_minjun.kr",
};

const STORAGE_KEY = "ganta_profile";

export function loadProfile(): Profile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: Profile): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}
