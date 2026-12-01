import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid flex-1 place-items-center px-4 text-center">
      <div>
        <FileQuestion className="mx-auto mb-4 size-10 text-mauve" />
        <h1 className="text-2xl font-bold">Slide not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This content slug is missing or has not been published yet.
        </p>
        <Button className="mt-5" render={<Link href="/catalog" />} nativeButton={false}>
          Open catalog
        </Button>
      </div>
    </main>
  );
}
