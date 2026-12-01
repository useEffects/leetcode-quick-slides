"use client";

import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid flex-1 place-items-center px-4 text-center">
      <div>
        <AlertCircle className="mx-auto mb-4 size-10 text-red" />
        <h1 className="text-2xl font-bold">The slide could not load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Content validation prevents incomplete slides from rendering.
        </p>
        <Button className="mt-5" onClick={reset}>
          <RotateCcw /> Try again
        </Button>
      </div>
    </main>
  );
}
