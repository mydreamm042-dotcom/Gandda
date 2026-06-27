"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

interface QRModalProps {
  url: string;
  onClose: () => void;
}

export default function QRModal({ url, onClose }: QRModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, url, {
        width: 240,
        margin: 2,
        color: { dark: "#1a1a2e", light: "#ffffff" },
      });
    }
  }, [url]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-6 max-w-xs w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-center text-gray-800 font-bold text-xl mb-1">
          내 간따 QR
        </h2>
        <p className="text-center text-gray-400 text-xs mb-5">
          마음에 드는 이성에게 찍으라고 해보세요 😉
        </p>

        <div className="flex justify-center mb-5">
          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 shadow-inner">
            <canvas ref={canvasRef} className="rounded-lg" />
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-3 rounded-2xl mb-3 active:scale-95 transition-transform"
        >
          {copied ? "✅ 복사됨!" : "🔗 링크 복사"}
        </button>

        <button
          onClick={onClose}
          className="w-full text-gray-400 text-sm py-2"
        >
          닫기
        </button>
      </div>
    </div>
  );
}
