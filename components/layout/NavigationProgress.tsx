"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function NavigationProgress() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (pathname === prevPathname.current) return;
    prevPathname.current = pathname;

    // Start bar
    setWidth(0);
    setVisible(true);

    // Animate to ~85% quickly
    const raf = requestAnimationFrame(() => {
      setWidth(72);
    });

    // Creep to 90%
    timerRef.current = setTimeout(() => setWidth(90), 300);

    // Complete and hide
    const done = setTimeout(() => {
      setWidth(100);
      setTimeout(() => setVisible(false), 300);
    }, 500);

    return () => {
      cancelAnimationFrame(raf);
      if (timerRef.current) clearTimeout(timerRef.current);
      clearTimeout(done);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${width}%`,
          background: "linear-gradient(90deg, #D97757, rgba(217,119,87,0.70))",
          transition: width === 0
            ? "none"
            : width === 100
            ? "width 200ms ease-out"
            : "width 400ms cubic-bezier(0.4,0,0.2,1)",
          boxShadow: "0 0 8px rgba(217,119,87,0.50)",
          borderRadius: "0 2px 2px 0",
        }}
      />
    </div>
  );
}
