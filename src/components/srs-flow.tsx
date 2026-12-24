import { useState } from "react";

import type { Srs } from "@/data/srs";
import { cn } from "@/lib/utils";

/** Steps through one job in order; everything up to the current step is marked. */
export const SrsFlow = ({ steps }: { steps: Srs["flow"] }) => {
  const [current, setCurrent] = useState(0);
  const isLast = current === steps.length - 1;

  return (
    <div>
      <ol className="grid gap-1.5 sm:auto-cols-fr sm:grid-flow-col">
        {steps.map(({ title }, index) => (
          <li key={title} className="flex">
            <button
              type="button"
              aria-current={index === current ? "step" : undefined}
              onClick={() => setCurrent(index)}
              className={cn(
                "min-h-11 w-full border-t-4 pt-2.5 pr-2 text-left leading-snug transition-colors",
                index <= current ? "border-marker" : "border-line",
                index === current ? "font-bold" : "text-soft hover:text-ink"
              )}
            >
              {index + 1}. {title}
            </button>
          </li>
        ))}
      </ol>
      <p
        aria-live="polite"
        className="mt-6 min-h-[5.25rem] max-w-[60ch] text-lg leading-relaxed"
      >
        {steps[current]?.text}
      </p>
      <button
        type="button"
        onClick={() => setCurrent(isLast ? 0 : current + 1)}
        className="border-line hover:border-ink mt-2 min-h-11 rounded-md border px-4 font-medium transition-colors"
      >
        {isLast ? "Start again" : "Next step"}
      </button>
    </div>
  );
};
