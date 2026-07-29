"use client";

import { useRouter } from "next/navigation";
import PlayButton from "@/components/play-button";

export default function Home() {
  const router = useRouter();
  return (
    <main className="h-full flex-1 flex flex-col items-center justify-center gap-4">
      <PlayButton />
    </main>
  );
}
