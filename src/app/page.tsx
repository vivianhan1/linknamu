import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-12 px-7 py-16">
      <Profile {...profile} />
      <LinkList links={links} />
    </main>
  );
}
