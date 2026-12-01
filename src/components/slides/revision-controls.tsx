"use client";

import { Bookmark, Check, Expand, Gauge } from "lucide-react";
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
        <Bookmark className={state.bookmarked ? "fill-current" : ""} />
        <span className="hidden sm:inline">Save</span>
      </Button>
      <Button
        size="sm"
        variant={state.reviewed ? "secondary" : "ghost"}
        onClick={() => update({ reviewed: !state.reviewed })}
        aria-pressed={state.reviewed}
      >
        <Check />
        <span className="hidden sm:inline">Reviewed</span>
      </Button>
      <div className="flex items-center rounded-lg border border-border bg-background/60 p-0.5" aria-label="Confidence">
        <Gauge className="mx-1 size-3.5 text-muted-foreground" aria-hidden="true" />
        {([1, 2, 3] as Confidence[]).map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => update({ confidence: level })}
            className={cn(
              "grid size-6 place-items-center rounded-md text-[0.65rem] font-bold transition",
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
      <Button size="icon-sm" variant="ghost" onClick={toggleFullscreen} aria-label="Enter presentation mode">
        <Expand />
      </Button>
    </div>
  );
}
