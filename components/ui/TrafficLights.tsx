"use client";

import { X, Minus, Maximize2 } from "lucide-react";

export default function TrafficLights({
  onMaximize,
  size = "sm",
}: {
  onMaximize?: () => void;
  size?: "sm" | "md";
}) {
  const dot = size === "sm" ? "w-2.5 h-2.5" : "w-3 h-3";
  const iconSize = size === "sm" ? 7 : 8;

  return (
    <div className="flex items-center gap-1.5 group/lights">
      <span
        className={`${dot} rounded-full bg-[#FF5F57] flex items-center justify-center ring-1 ring-black/10`}
      >
        <X
          size={iconSize}
          strokeWidth={3}
          className="text-[#4d0000] opacity-0 group-hover/lights:opacity-70 transition-opacity"
        />
      </span>
      <span
        className={`${dot} rounded-full bg-[#FEBC2E] flex items-center justify-center ring-1 ring-black/10`}
      >
        <Minus
          size={iconSize}
          strokeWidth={3}
          className="text-[#5c4400] opacity-0 group-hover/lights:opacity-70 transition-opacity"
        />
      </span>
      <button
        type="button"
        onClick={onMaximize}
        aria-label={onMaximize ? "Expand" : undefined}
        className={`${dot} rounded-full bg-[#28C840] flex items-center justify-center ring-1 ring-black/10 ${
          onMaximize ? "cursor-pointer" : "cursor-default"
        }`}
      >
        <Maximize2
          size={iconSize - 1}
          strokeWidth={3}
          className="text-[#003d0a] opacity-0 group-hover/lights:opacity-70 transition-opacity"
        />
      </button>
    </div>
  );
}
