import Image from "next/image";

type ProfileProps = { name: string; bio: string; image: string };

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={176}
        height={176}
        preload
        className="size-36 rounded-full object-cover shadow-[0_20px_40px_-12px_rgb(45_85_150/0.45),0_4px_10px_rgb(45_85_150/0.12)] ring-4 ring-white/80"
      />
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-balance text-slate-600">{bio}</p>
    </header>
  );
}
