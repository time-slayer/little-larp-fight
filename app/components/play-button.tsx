"use client";

import { useRouter } from "next/navigation";

export default function PlayButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/game")}
      className="py-3 px-10 text-xl font-bold tracking-widest text-white rounded-md border-2 border-emerald-700 bg-emerald-600 transition-all duration-75 shadow-[0_6px] shadow-emerald-700 hover:bg-emerald-500 active:translate-y-1.5 active:shadow-none"
    >
      PLAY
    </button>
  );
}
