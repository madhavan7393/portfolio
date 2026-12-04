import React from "react";
import type { Metadata } from "next";
import { PaintingHomeClient } from "@/components/PaintingHomeClient";

export const metadata: Metadata = {
  title: "Madhavan: Painted Fresco Edition",
  description:
    "7 years of shipping products across e-learning, POS, AI, and government: illustrated limestone fresco prototype.",
};

export default function PaintingPage() {
  return <PaintingHomeClient />;
}
