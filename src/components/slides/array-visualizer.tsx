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
                  placed && "border-green/50 bg-green/12 text-green",
                  active && "border-peach bg-peach/15 text-peach ring-2 ring-peach/20",
                  !placed && !active && "border-surface1 bg-surface0/65",
                )}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={`${index}-${value}`}
                    className={cn(
                      active && "text-peach",
                      placed && !active && "text-green",
                      !active && !placed && "text-text",
                    )}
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
            className="rounded-md border border-blue/30 bg-blue/10 px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-blue"
          >
            {label} → {index}
          </span>
        ))}
        {step.swap ? (
          <span className="rounded-md border border-mauve/30 bg-mauve/10 px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-mauve">
            swap({step.swap[0]}, {step.swap[1]})
          </span>
        ) : null}
      </div>
    </div>
  );
}
