"use client";
import { useRef, type ReactNode } from "react";

/** Native <details> menu that closes itself after a link is tapped. */
export function MobileMenu({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="relative md:hidden">
      <summary aria-label={label} className="grid size-10 cursor-pointer list-none place-items-center rounded-full bg-cream text-cocoa [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="flex flex-col gap-1">
          <span className="block h-0.5 w-4 bg-current" />
          <span className="block h-0.5 w-4 bg-current" />
        </span>
      </summary>
      <nav onClick={() => ref.current?.removeAttribute("open")} className="glass-dark absolute right-0 top-12 flex w-52 flex-col gap-1 rounded-2xl p-2 text-cream">
        {children}
      </nav>
    </details>
  );
}
