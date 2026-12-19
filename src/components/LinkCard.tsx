"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  // 페이지를 떠나도 전송되며, 실패해도 링크 이동을 막지 않습니다.
  const recordClick = () => {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick(); // 휠 클릭
      }}
      className="flex min-h-16 w-full items-center justify-center rounded-3xl border border-white/70 bg-white/40 px-6 py-4 text-center font-semibold tracking-tight shadow-[0_8px_24px_-8px_rgb(45_85_150/0.18),inset_0_1px_0_rgb(255_255_255/0.8)] backdrop-blur-xl transition-colors duration-300 hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-700"
    >
      {title}
    </a>
  );
}
