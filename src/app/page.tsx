"use client";

import { useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle } from "@capacitor/haptics";

export default function Home() {
  const [count, setCount] = useState(0);

  const updateCount = async (
    next: number | ((c: number) => number),
    style: ImpactStyle
  ) => {
    setCount(next);
    if (Capacitor.isNativePlatform()) {
      await Haptics.impact({ style });
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-950 p-6 text-zinc-100">
      <h1 className="text-2xl font-semibold tracking-tight">Counter App</h1>

      <div className="text-6xl font-bold tabular-nums">{count}</div>

      <div className="flex gap-4">
        <button
          onClick={() => updateCount((c) => c - 1, ImpactStyle.Light)}
          className="min-h-12 min-w-16 rounded-xl bg-zinc-800 px-6 py-3 text-xl font-semibold active:scale-95"
        >
          -
        </button>
        <button
          onClick={() => updateCount(0, ImpactStyle.Heavy)}
          className="min-h-12 rounded-xl border border-zinc-700 px-5 py-3 text-sm font-medium active:scale-95"
        >
          Reset
        </button>
        <button
          onClick={() => updateCount((c) => c + 1, ImpactStyle.Light)}
          className="min-h-12 min-w-16 rounded-xl bg-blue-600 px-6 py-3 text-xl font-semibold active:scale-95"
        >
          +
        </button>
      </div>
    </main>
  );
}