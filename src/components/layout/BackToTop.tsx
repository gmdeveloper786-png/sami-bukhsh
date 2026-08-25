"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

type ProgressStyle = CSSProperties & {
  "--scroll-progress": string;
};

export function BackToTop() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = scrollableHeight > 0
        ? Math.min(100, Math.max(0, Math.round((window.scrollY / scrollableHeight) * 100)))
        : 0;

      setProgress(nextProgress);
      frame = 0;
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const style: ProgressStyle = { "--scroll-progress": `${progress}%` };

  return (
    <button
      type="button"
      className={`back-to-top${progress > 2 ? " back-to-top--visible" : ""}`}
      style={style}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={`Back to top. Page scroll progress ${progress}%`}
      title="Back to top"
    >
      <span>{progress}%</span>
    </button>
  );
}
