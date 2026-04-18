"use client";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#141414] to-[#0a0a0a]" />
  ),
});

const ContactMesh = dynamic(() => import("./ContactMesh"), {
  ssr: false,
  loading: () => null,
});

export function R3FHero() {
  return (
    <div className="absolute inset-0 z-0">
      <HeroScene />
    </div>
  );
}

export function R3FContactCorner() {
  return (
    <div className="pointer-events-none absolute -bottom-20 -right-20 z-0 h-[520px] w-[520px] opacity-60">
      <ContactMesh />
    </div>
  );
}
