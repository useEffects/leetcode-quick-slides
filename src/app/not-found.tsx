import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-4 text-center">
      <div>
        <h1 className="text-xl font-semibold">Slide not found</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          This content slug is missing or has not been published.
        </p>
        <Button className="mt-4" render={<Link href="/" />} nativeButton={false}>
          Open catalog
        </Button>
      </div>
    </main>
  );
}
