"use client";

type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onRecordClick: () => void;
};

export default function LinkCard({ title, url, count, onRecordClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onRecordClick}
      onAuxClick={(event) => {
        if (event.button === 1) onRecordClick(); // 휠 클릭
      }}
      className="grid min-h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/40 px-6 py-4 text-center font-semibold tracking-tight shadow-[0_8px_24px_-8px_rgb(45_85_150/0.18),inset_0_1px_0_rgb(255_255_255/0.8)] backdrop-blur-xl transition-colors duration-300 hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-700"
    >
      <span className="col-start-2">{title}</span>
      <span className="justify-self-end text-xs font-normal whitespace-nowrap text-slate-600 tabular-nums">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
