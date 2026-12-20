"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Counts = Record<string, number>;

// 응답이 뒤바뀌어 도착해도 숫자가 줄어들지 않도록 큰 값을 남깁니다.
function mergeCounts(prev: Counts, next: Counts): Counts {
  const merged = { ...prev };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Counts) => setCounts((prev) => mergeCounts(prev, data)))
      .catch((error) => {
        if (!controller.signal.aborted) console.error("클릭 수 조회 실패:", error);
      });
    return () => controller.abort();
  }, []);

  const recordClick = async (id: string) => {
    try {
      // keepalive: 페이지를 떠나도 요청이 끝까지 전송됩니다.
      const res = await fetch(`/api/clicks/${encodeURIComponent(id)}`, {
        method: "POST",
        keepalive: true,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { count }: { count: number } = await res.json();
      setCounts((prev) => mergeCounts(prev, { [id]: count }));
    } catch (error) {
      console.error("클릭 수 저장 실패:", error); // 링크 이동은 막지 않습니다.
    }
  };

  return (
    <ul className="flex w-full flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onRecordClick={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
