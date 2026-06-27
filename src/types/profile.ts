export interface Profile {
  id: string;
  name: string;
  age: number;
  mbti?: string;
  job?: string;
  hobbies: string[];
  charms: string[];
  greeting: string;
  catchphrase: string;
  instagramId: string;
  photoUrl?: string;
  bgColor: string;
}

export const DEFAULT_PROFILE: Profile = {
  id: "demo",
  name: "김민준",
  age: 25,
  mbti: "ENFJ",
  job: "디자이너",
  hobbies: ["카페 투어", "영화 감상", "요리"],
  charms: ["잘 웃어요 😄", "연락 잘 해요 💬", "약속 잘 지켜요 ⏰"],
  greeting: "놀랐죠?\n저도 당신을 보고 놀랐어요",
  catchphrase: "제 이상형을 마주쳤거든요 🥹",
  instagramId: "ganta_user",
  bgColor: "#FF6B6B",
};
