import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/catalog-client";
import { getContentIndex } from "@/lib/content/loader";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Search and filter algorithm revision slides by pattern, difficulty, status, and topic.",
};

export default function CatalogPage() {
  const { patterns, problems } = getContentIndex();
  return <CatalogClient patterns={patterns} problems={problems} />;
}
