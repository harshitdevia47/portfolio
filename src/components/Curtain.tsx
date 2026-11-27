"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

type Phase = "idle" | "in" | "out";

const CurtainContext = createContext<{ navigate: (href: string) => void }>({
  navigate: () => {},
});

export const useCurtain = () => useContext(CurtainContext);

/**
 * Page transition (module 02): an accent curtain sweeps up over the page, the
 * route changes behind it, then it leaves upward. No white flash and no scroll
 * jump. Under reduced motion it is a plain navigation.
 */
export default function CurtainProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const pending = useRef<string | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const navigate = useCallback(
    (href: string) => {
      if (href === pathname) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }

      pending.current = href;
      setPhase("in");
      timers.current.push(
        setTimeout(() => {
          router.push(href);
        }, 560),
      );
    },
    [pathname, router],
  );

  useEffect(() => {
    if (phase !== "in" || pending.current === null || pending.current !== pathname) return;

    pending.current = null;
    window.scrollTo({ top: 0, behavior: "auto" });
    setPhase("out");
    timers.current.push(setTimeout(() => setPhase("idle"), 640));
  }, [pathname, phase]);

  useEffect(() => clearTimers, []);

  return (
    <CurtainContext.Provider value={{ navigate }}>
      {children}
      <div className="curtain" data-phase={phase} aria-hidden="true" />
    </CurtainContext.Provider>
  );
}
