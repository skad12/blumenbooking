import type { Metadata } from "next";
import { AmenitiesCatalogView } from "@/features/amenities/components/amenities-catalog-view";

export const metadata: Metadata = {
  title: "Amenities",
};

export default function AmenitiesPage() {
  return <AmenitiesCatalogView />;
}
