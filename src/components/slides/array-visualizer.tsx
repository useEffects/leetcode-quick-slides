"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { WalkthroughStep } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export function ArrayVisualizer({ step }: { step: WalkthroughStep }) {
  const reduceMotion = useReducedMotion();
  const pointerEntries = Object.entries(step.pointers);

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center">
      <div
        className="mx-auto grid w-full max-w-4xl gap-1.5"
        style={{ gridTemplateColumns: `repeat(${step.array.length}, minmax(0, 1fr))` }}
        aria-label={`Array state: ${step.array.join(", ")}`}
      >
        {step.array.map((value, index) => {
          const active = step.activeIndices.includes(index);
          const placed = step.placedIndices.includes(index);
          return (
            <motion.div
              key={index}
              layout
              animate={reduceMotion ? undefined : { y: active ? -4 : 0 }}
              className="min-w-0 text-center"
            >
              <div
                className={cn(
                  "relative grid aspect-square min-h-9 place-items-center rounded-lg border font-mono text-sm font-bold transition-colors sm:text-base md:text-2xl",
                  placed && "border-border bg-muted text-foreground",
                  active && "border-foreground bg-accent text-foreground ring-1 ring-foreground/20",
                  !placed && !active && "border-border bg-background",
                )}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={`${index}-${value}`}
                    className="text-foreground"
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.65 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 1.25 }}
                  >
                    {value}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="mt-1 block font-mono text-[0.58rem] text-muted-foreground">
                {index}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-3 flex min-h-6 flex-wrap justify-center gap-1.5">
        {pointerEntries.map(([label, index]) => (
          <span
            key={label}
            className="rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-secondary-foreground"
          >
            {label} → {index}
          </span>
        ))}
        {step.swap ? (
          <span className="rounded-md border border-border bg-primary px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-primary-foreground">
            swap({step.swap[0]}, {step.swap[1]})
          </span>
        ) : null}
      </div>
    </div>
  );
}
