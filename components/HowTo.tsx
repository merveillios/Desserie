"use client";
import { useState } from "react";

export function HowTo({ tabs, steps, photo }: { tabs: string[]; steps: [string, [string, string]][]; photo: string | null }) {
  const [tab, setTab] = useState(0);
  return (
    <>
      <div role="tablist" className="mx-auto mb-10 flex w-fit gap-1 rounded-full bg-card p-1">
        {tabs.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={tab === i}
            onClick={() => setTab(i)}
            className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${tab === i ? "bg-cocoa text-cream" : "text-cocoa hover:bg-surface"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="relative overflow-clip rounded-[26px] bg-[#c9b8a4] px-3 pb-3 pt-[120px] md:rounded-[32px] md:p-12">
        {photo && <img src={photo} alt="" loading="lazy" decoding="async" className="scroll-zoom absolute inset-0 h-full w-full object-cover" />}
        <ol role="tabpanel" className="glass relative grid grid-cols-2 rounded-[20px] md:grid-cols-4 md:rounded-[28px]">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-white/60 px-4 py-5 max-md:even:border-l max-md:[&:nth-child(n+3)]:border-t md:border-l md:px-8 md:py-9 md:first:border-l-0">
              <span className="font-serif text-3xl text-cherry md:text-5xl">{i + 1}</span>
              <h3 className="mt-2 font-medium md:mt-4">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-cocoa-700 md:text-sm">{text[tab]}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
