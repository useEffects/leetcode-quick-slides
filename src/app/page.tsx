import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/catalog-client";
import { getContentIndex } from "@/lib/content/loader";

export const metadata: Metadata = {
  title: "Algorithm Revision Catalog",
  description: "Search compact algorithm pattern and problem revision sheets.",
};

export default function Home() {
  const { patterns, problems } = getContentIndex();
  return <CatalogClient patterns={patterns} problems={problems} />;
}
