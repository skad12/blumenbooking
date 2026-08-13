import type { Metadata } from "next";
import { PropertyDetailView } from "@/features/apartments/components/property-detail-view";

export const metadata: Metadata = {
  title: "Property details",
};

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PropertyDetailView propertyId={id} />;
}
