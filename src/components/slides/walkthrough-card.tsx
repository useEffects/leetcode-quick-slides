"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import type { WalkthroughStep } from "@/lib/content/schema";
import { stepReducer } from "@/lib/walkthrough";
import { ArrayVisualizer } from "./array-visualizer";
import { SlidePanel } from "./slide-panel";

export function WalkthroughCard({
  caption,
  steps,
}: {
  caption: string;
  steps: WalkthroughStep[];
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useReducedMotion();
  const step = steps[index];

  const dispatch = useCallback(
    (action: Parameters<typeof stepReducer>[1]) => {
      setIndex((current) => stepReducer(current, action, steps.length));
    },
    [steps.length],
  );

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setIndex((current) => {
        if (current === steps.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, reduceMotion ? 1800 : 1300);
    return () => window.clearInterval(timer);
  }, [playing, reduceMotion, steps.length]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, select, textarea, button, a")) return;
      if (event.key === "ArrowRight") dispatch({ type: "next" });
      if (event.key === "ArrowLeft") dispatch({ type: "previous" });
      if (event.key === "Home") dispatch({ type: "first" });
      if (event.key === "End") dispatch({ type: "last" });
      if (event.key === " ") {
        event.preventDefault();
        setPlaying((current) => !current);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dispatch]);

  const progress = useMemo(() => `${index + 1} / ${steps.length}`, [index, steps.length]);

  return (
    <SlidePanel title="Visual walkthrough" eyebrow="← → step · space autoplay" className="flex flex-col">
      <p className="text-xs leading-snug text-muted-foreground">{caption}</p>
      <ArrayVisualizer step={step} />

      <div aria-live="polite" className="min-h-14 rounded-lg border border-surface1 bg-surface0/50 p-2.5">
        <motion.div
          key={step.id}
          initial={reduceMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between gap-2">
            <strong className="text-sm text-text">{step.label}</strong>
            <span className="font-mono text-[0.62rem] text-subtext0">{progress}</span>
          </div>
          <p className="mt-0.5 text-xs leading-snug text-subtext1">{step.description}</p>
          {step.note ? <p className="mt-1 text-[0.68rem] font-semibold text-yellow">{step.note}</p> : null}
        </motion.div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex gap-1">
          {steps.map((candidate, candidateIndex) => (
            <button
              key={candidate.id}
              type="button"
              onClick={() => dispatch({ type: "go", index: candidateIndex })}
              className={`h-1.5 rounded-full transition-all ${
                candidateIndex === index ? "w-6 bg-mauve" : "w-2 bg-surface2 hover:bg-overlay0"
              }`}
              aria-label={`Go to step ${candidateIndex + 1}: ${candidate.label}`}
              aria-current={candidateIndex === index ? "step" : undefined}
            />
          ))}
        </div>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => dispatch({ type: "first" })}
            aria-label="Reset walkthrough"
          >
            <RotateCcw />
          </Button>
          <Button
            variant="outline"
            size="icon-xs"
            onClick={() => dispatch({ type: "previous" })}
            disabled={index === 0}
            aria-label="Previous step"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-xs"
            onClick={() => setPlaying((current) => !current)}
            aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <Button
            variant="outline"
            size="icon-xs"
            onClick={() => dispatch({ type: "next" })}
            disabled={index === steps.length - 1}
            aria-label="Next step"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </SlidePanel>
  );
}
