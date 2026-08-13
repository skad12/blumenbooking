"use client";

import { useAuth } from "@/contexts/auth-context";
import { ROLE_LABELS } from "@/constants";
import { PageHeader } from "@/components/shared/page-header";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProfileView() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Your account details and workspace membership."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Profile" }]}
      />

      <Card className="max-w-2xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <UserAvatar
              name={user.fullName}
              src={user.avatarUrl}
              className="h-14 w-14"
            />
            <div>
              <CardTitle className="text-xl">{user.fullName}</CardTitle>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Info label="Role" value={ROLE_LABELS[user.role] ?? user.role} />
          <Info label="Company" value={user.companyName} />
          <Info label="Phone" value={user.phone ?? "—"} />
          <Info
            label="Status"
            value={
              <Badge variant={user.isActive ? "default" : "secondary"}>
                {user.isActive ? "Active" : "Inactive"}
              </Badge>
            }
          />
          <div className="sm:col-span-2">
            <p className="text-sm text-muted-foreground">Permissions</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {user.permissions.slice(0, 12).map((permission) => (
                <Badge key={permission} variant="outline">
                  {permission}
                </Badge>
              ))}
              {user.permissions.length > 12 ? (
                <Badge variant="secondary">
                  +{user.permissions.length - 12} more
                </Badge>
              ) : null}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="mt-1 text-sm font-medium">{value}</div>
    </div>
  );
}
