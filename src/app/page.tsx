import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="flex min-h-[calc(100dvh-2rem)] w-full max-w-md flex-col items-center gap-10 rounded-[2.5rem] border-2 border-stone-800 bg-white px-6 py-14 sm:min-h-[46rem] sm:px-14">
        <Profile {...profile} />
        <LinkList links={links} />
      </div>
    </main>
  );
}
