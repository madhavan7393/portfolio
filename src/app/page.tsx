import React, { Suspense } from "react";
import { HomeClient } from "@/components/HomeClient";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center font-mono-tech text-xs text-[var(--fg-muted)]">
          Loading portfolio…
        </div>
      }
    >
      <HomeClient />
    </Suspense>
  );
}
