"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Celebration() {
  const [size, setSize] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  if (!size) return null;

  return (
    <Confetti
      {...size}
      recycle={false}
      numberOfPieces={size.width < 600 ? 65 : 140}
      colors={["#ffb300", "#3679ed", "#ff7040", "#48bda3", "#9378ee"]}
      onConfettiComplete={() => setSize(null)}
      style={{ position: "fixed", pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}
