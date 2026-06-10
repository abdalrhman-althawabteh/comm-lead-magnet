"use client";

import { useApp } from "@/components/LanguageProvider";
import { Icon } from "@/components/ui/Icons";

const stepIcons = ["discover", "build", "launch"] as const;

export function BrowserMock() {
  const { t } = useApp();
  const m = t.hero.mockup;

  return (
    <div className="rounded-3xl bg-white ring-2 ring-ink/12 shadow-soft overflow-hidden">
      {/* browser chrome */}
      <div className="flex items-center gap-3 border-b border-ink/10 bg-cream/60 px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="font-mono-tech mx-auto rounded-md bg-white px-3 py-1 text-xs text-ink/55 ring-1 ring-ink/10">
          {m.title}
        </span>
      </div>

      {/* step cards */}
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {m.steps.map((step, i) => {
          const active = i === 1;
          return (
            <div
              key={step}
              className={`flex flex-col gap-3 rounded-2xl p-4 ring-1 transition-colors ${
                active ? "bg-orange-soft ring-orange/30" : "bg-cream/50 ring-ink/8"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl ${
                    active ? "bg-orange text-white" : "bg-white text-ink ring-1 ring-ink/12"
                  }`}
                >
                  <Icon name={stepIcons[i]} size={20} />
                </span>
                <span className="font-mono-tech text-xs text-ink/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="text-sm font-700 leading-snug text-ink/85">{step}</p>
              <div className="mt-auto flex flex-col gap-1.5">
                <span className="h-1.5 w-full rounded-full bg-ink/8" />
                <span className="h-1.5 w-2/3 rounded-full bg-ink/8" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
