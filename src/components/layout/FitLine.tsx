"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sets the font size so a single line spans its container exactly, measured
 * with the real font. Below md it hands back to CSS, which lets the line wrap.
 */
export function FitLine({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const box = useRef<HTMLParagraphElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    const sp = line.current;
    if (!el || !sp) return;

    const fit = () => {
      if (window.innerWidth < 768) {
        el.style.fontSize = "";
        return;
      }
      el.style.fontSize = "100px";
      const width = sp.getBoundingClientRect().width;
      if (width > 0) el.style.fontSize = `${(100 * el.clientWidth) / width}px`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  return (
    <p ref={box} className={className} aria-label={label}>
      <span ref={line} aria-hidden className="footer-line">
        {children}
      </span>
    </p>
  );
}
