"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

export default function QRView({ instagramId }: { instagramId: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const url = `https://ganta.app/@${instagramId}`;

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, url, { width: 200, margin: 2, color: { dark: "#1a0a2e", light: "#ffffff" } });
  }, [url]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "ganta_qr.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  const handleShare = async () => {
    if (navigator.share) await navigator.share({ title: "간따 프로필", text: "내 프로필 보러와요!", url });
    else handleCopy();
  };

  return (
    <div className="h-full overflow-y-auto flex flex-col items-center px-5 pt-6 pb-8 gap-5">
      <div>
        <h2 className="text-white font-bold text-base text-center">내 QR 명함</h2>
        <p className="text-gray-500 text-xs text-center mt-1 leading-relaxed">상대방에게 스캔하게 하면<br />내 프로필이 바로 열려요 📲</p>
      </div>
      <div className="p-4 rounded-2xl border border-purple-400/20" style={{ background: "#fff", boxShadow: "0 0 30px #7c3aed44" }}>
        <canvas ref={canvasRef} className="rounded-xl block" />
      </div>
      <div className="w-full bg-[#13101e] border border-[#2a1a4a] rounded-xl px-4 py-2.5 text-center">
        <p className="text-gray-500 text-xs break-all">{url}</p>
      </div>
      <div className="flex gap-3 w-full">
        <button onClick={handleDownload} className="flex-1 py-3 rounded-xl border border-[#2d1f55] bg-[#16102a] text-purple-300 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" /></svg>
          저장
        </button>
        <button onClick={handleCopy} className="flex-1 py-3 rounded-xl border border-[#2d1f55] bg-[#16102a] text-purple-300 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform">
          {copied ? "✅ 복사됨" : "🔗 링크 복사"}
        </button>
        <button onClick={handleShare} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
          공유
        </button>
      </div>
      <p className="text-gray-700 text-xs text-center leading-relaxed">QR 스캔 시 앱 또는 웹으로<br />바로 연결됩니다</p>
    </div>
  );
}
