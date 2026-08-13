import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

interface ModulePlaceholderProps {
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  icon: LucideIcon;
  actionLabel?: string;
}

export function ModulePlaceholder({
  title,
  description,
  breadcrumbs,
  icon,
  actionLabel = "Coming in next phase",
}: ModulePlaceholderProps) {
  return (
    <div>
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[{ label: "Home", href: "/" }, ...breadcrumbs]}
        actions={
          <Button variant="outline" disabled>
            {actionLabel}
          </Button>
        }
      />
      <EmptyState
        icon={icon}
        title={`${title} module is scaffolded`}
        description="Routes, permissions, and shell are ready. Feature tables, forms, and API hooks will be built next while reusing shared components."
      />
    </div>
  );
}
