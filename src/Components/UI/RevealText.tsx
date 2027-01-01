import React from "react";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  delay?: number;
}

// Always immediately visible and unclipped so anchor jumps, rapid scrolling,
// and screenshots never land on hidden or half-sliced heading words.
export default function RevealText({ text, as = "h2", className = "" }: RevealTextProps) {
  return React.createElement(as, { className }, text);
}
