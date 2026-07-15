"use client";

import { useEffect, useState } from "react";

export default function ResumeCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/resume-count")
      .then((r) => r.json())
      .then((d) => setCount(d.count))
      .catch(() => {});
  }, []);

  if (count === null) return null;

  return (
    <p className="font-mono text-[10px] text-white/30 mt-2">
      Resume viewed {count}+ time{count === 1 ? "" : "s"}
    </p>
  );
}
