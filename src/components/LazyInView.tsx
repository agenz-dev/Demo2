"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** CSS selector-style margin used by IntersectionObserver to pre-mount before entering viewport. */
  rootMargin?: string;
  /** Optional className for the wrapping div (passes through positioning). */
  className?: string;
  /** Optional fallback to render before the children mount. */
  fallback?: ReactNode;
};

/**
 * Mounts its children only while the wrapper is near the viewport.
 * Used to keep heavy WebGL shaders from running off-screen.
 */
export default function LazyInView({
  children,
  rootMargin = "200px",
  className,
  fallback = null,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className}>
      {visible ? children : fallback}
    </div>
  );
}
