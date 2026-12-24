"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import type { Srs } from "@/data/srs";
import { EASE_OUT, SPRING_PANEL } from "@/lib/ease";
import { cn } from "@/lib/utils";

/** Steps through one job in order; the bar fills up to the current step. */
export const SrsFlow = ({ steps }: { steps: Srs["flow"] }) => {
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();
  const isLast = current === steps.length - 1;

  return (
    <div>
      <div className="bg-muted h-1 overflow-hidden rounded-full">
        <motion.div
          className="bg-primary h-full origin-left rounded-full"
          initial={false}
          animate={{ scaleX: (current + 1) / steps.length }}
          transition={reduce ? { duration: 0 } : SPRING_PANEL}
        />
      </div>
      <ol className="mt-3 grid gap-1 sm:auto-cols-fr sm:grid-flow-col">
        {steps.map(({ title }, index) => (
          <li key={title}>
            <button
              type="button"
              aria-current={index === current ? "step" : undefined}
              onClick={() => setCurrent(index)}
              className={cn(
                "min-h-9 w-full rounded-lg py-1.5 pr-2 text-left text-xs leading-snug font-medium transition-colors",
                index === current
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {index + 1}. {title}
            </button>
          </li>
        ))}
      </ol>
      <div
        aria-live="polite"
        className="bg-muted/60 mt-4 min-h-24 overflow-hidden rounded-2xl p-5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={current}
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="text-sm leading-relaxed sm:text-base"
          >
            {steps[current]?.text}
          </motion.p>
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => setCurrent(isLast ? 0 : current + 1)}
        className="border-border hover:bg-accent mt-4 min-h-9 rounded-full border px-4 text-xs font-medium transition-[background-color,scale] active:scale-95"
      >
        {isLast ? "Start again" : "Next step"}
      </button>
    </div>
  );
};
