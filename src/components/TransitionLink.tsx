"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useCurtain } from "@/components/Curtain";

/**
 * A normal prefetching link that plays the curtain transition on plain
 * left-clicks. Modified clicks (new tab, download, middle click) fall through
 * to the browser untouched.
 */
export default function TransitionLink({
  href,
  children,
  className = "",
  cursorLabel,
  onFocus,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  onFocus?: () => void;
}) {
  const { navigate } = useCurtain();

  return (
    <Link
      href={href}
      className={className}
      data-cursor={cursorLabel ?? ""}
      onFocus={onFocus}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </Link>
  );
}
