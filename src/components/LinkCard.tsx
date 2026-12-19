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
      className="flex min-h-16 w-full items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-4 text-center font-medium transition-colors hover:border-green-700 hover:bg-green-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
    >
      {title}
    </a>
  );
}
