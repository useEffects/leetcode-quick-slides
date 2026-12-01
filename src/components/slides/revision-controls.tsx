"use client";

import { Button } from "@/components/ui/button";
import { useRevisionState, type Confidence } from "@/lib/revision-state";
import { cn } from "@/lib/utils";

export function RevisionControls({ slug }: { slug: string }) {
  const { state, update } = useRevisionState(slug);

  async function toggleFullscreen() {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      <Button
        size="sm"
        variant={state.bookmarked ? "secondary" : "ghost"}
        onClick={() => update({ bookmarked: !state.bookmarked })}
        aria-pressed={state.bookmarked}
      >
        Save
      </Button>
      <Button
        size="sm"
        variant={state.reviewed ? "secondary" : "ghost"}
        onClick={() => update({ reviewed: !state.reviewed })}
        aria-pressed={state.reviewed}
      >
        Reviewed
      </Button>
      <div className="flex items-center border border-border bg-background/60 p-0.5" aria-label="Confidence">
        {([1, 2, 3] as Confidence[]).map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => update({ confidence: level })}
            className={cn(
              "grid size-6 place-items-center text-[0.65rem] font-bold transition",
              state.confidence === level
                ? "bg-blue text-crust"
                : "text-muted-foreground hover:bg-muted",
            )}
            aria-label={`Confidence ${level} of 3`}
            aria-pressed={state.confidence === level}
          >
            {level}
          </button>
        ))}
      </div>
      <Button size="sm" variant="ghost" onClick={toggleFullscreen} aria-label="Enter presentation mode">
        Full
      </Button>
    </div>
  );
}
