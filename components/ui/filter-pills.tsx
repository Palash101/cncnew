"use client";

import { cn } from "@/lib/utils";

/**
 * A row of toggle buttons for filtering a list ("All" plus one per group). One scrollable row on
 * phones. The active button is announced with aria-pressed.
 */
export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: { id: T; label: string; count: number }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0",
        className,
      )}
    >
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand",
              active
                ? "border-c-ink bg-c-ink text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-c-ink",
            )}
          >
            {o.label}
            <span
              className={cn(
                "font-mono text-[11px]",
                active ? "text-sky-300" : "text-slate-400",
              )}
            >
              {o.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
