"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BarChart3,
  Building2,
  CalendarCheck,
  CalendarPlus,
  Car,
  CreditCard,
  DoorOpen,
  FolderOpen,
  Gift,
  Package,
  Receipt,
  Shield,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MetricKey, WidgetKey } from "@blumen/role-dashboards";
import { getRoleDashboard } from "@blumen/role-dashboards";
import { useDashboard } from "@/features/dashboard/hooks/use-dashboard";
import { useAuth } from "@/contexts/auth-context";
import { PageHeader } from "@/components/shared/page-header";
import {
  MetricCard,
  MetricCardSkeleton,
} from "@/components/shared/metric-card";
import { ChartCard } from "@/components/shared/chart-card";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Can } from "@/components/shared/can";
import { formatCurrency, formatPercent } from "@/lib/utils";
import type { DashboardData, DashboardMetrics } from "@/types/dashboard";
import type { Permission } from "@/types/auth";

const QUICK_ICONS: Record<string, LucideIcon> = {
  CalendarPlus,
  Users,
  Wrench,
  Gift,
  Sparkles,
  UserCheck,
  CreditCard,
  Receipt,
  Wallet,
  BarChart3,
  CalendarCheck,
  Package,
  DoorOpen,
  FolderOpen,
  Car,
  Shield,
  Building2,
};

function metricValue(
  key: MetricKey,
  m: DashboardMetrics,
): {
  label: string;
  value: number | string;
  format?: "number" | "currency" | "percent" | "raw";
  hint?: string;
  icon: LucideIcon;
} {
  switch (key) {
    case "occupancy":
      return {
        label: "Occupancy",
        value: m.occupancyRate,
        format: "percent",
        hint: `${m.occupiedUnits} in-house units`,
        icon: Building2,
      };
    case "adr":
      return {
        label: "ADR",
        value: m.adr,
        format: "currency",
        hint: "Average daily rate",
        icon: TrendingUp,
      };
    case "revpar":
      return {
        label: "RevPAR",
        value: m.revpar,
        format: "currency",
        hint: "Revenue per available room",
        icon: TrendingUp,
      };
    case "arrivalsToday":
      return {
        label: "Arrivals today",
        value: m.arrivalsToday,
        format: "number",
        icon: CalendarCheck,
      };
    case "departuresToday":
      return {
        label: "Departures today",
        value: m.departuresToday,
        format: "number",
        icon: DoorOpen,
      };
    case "inHouse":
      return {
        label: "In-house guests",
        value: m.inHouseGuests,
        format: "number",
        icon: Users,
      };
    case "vacantUnits":
      return {
        label: "Vacant units",
        value: m.vacantUnits,
        format: "number",
        icon: DoorOpen,
      };
    case "pendingMaintenance":
      return {
        label: "Open work orders",
        value: m.pendingMaintenance,
        format: "number",
        icon: Wrench,
      };
    case "hkBacklog":
      return {
        label: "HK backlog",
        value: m.hkBacklog,
        format: "number",
        icon: Sparkles,
      };
    case "revenue":
      return {
        label: "Revenue (MTD)",
        value: m.revenue,
        format: "currency",
        icon: Wallet,
      };
    case "outstandingRent":
      return {
        label: "Outstanding",
        value: m.outstandingRent,
        format: "currency",
        icon: AlertTriangle,
      };
    case "collectionRate":
      return {
        label: "Collection rate",
        value: m.collectionRate,
        format: "percent",
        icon: CreditCard,
      };
    case "todaysVisitors":
      return {
        label: "Visitors today",
        value: m.todaysVisitors,
        format: "number",
        icon: UserCheck,
      };
    case "activePasses":
      return {
        label: "Active passes",
        value: m.activeVisitorPasses,
        format: "number",
        icon: UserCheck,
      };
    case "paymentsDue":
      return {
        label: "Payments due",
        value: m.paymentsDue,
        format: "number",
        icon: CreditCard,
      };
    case "openInvoices":
      return {
        label: "Open invoices",
        value: m.openInvoices,
        format: "number",
        icon: Receipt,
      };
    case "myStayNights":
      return {
        label: "Nights remaining",
        value: 18,
        format: "number",
        hint: "Unit 12B · long stay",
        icon: CalendarCheck,
      };
    case "assignedJobs":
      return {
        label: "Assigned jobs",
        value: m.assignedJobs,
        format: "number",
        icon: Wrench,
      };
    default:
      return { label: key, value: "—", format: "raw", icon: Building2 };
  }
}

function StayList({
  title,
  items,
}: {
  title: string;
  items: DashboardData["arrivals"];
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-3 border-b border-border/60 pb-3 last:border-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{item.guestName}</p>
              <p className="truncate text-xs text-muted-foreground">
                {item.unitLabel} · {item.timeLabel}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <Badge variant="secondary">{item.status}</Badge>
              {item.stayType ? (
                <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  {item.stayType.replace("_", " ")}
                </span>
              ) : null}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function renderWidget(
  key: WidgetKey,
  data: DashboardData,
  config: ReturnType<typeof getRoleDashboard>,
) {
  switch (key) {
    case "quickActions":
      return (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {config.quickActions.map((action, i) => {
            const Icon = QUICK_ICONS[action.icon] ?? CalendarPlus;
            const card = (
              <motion.div
                key={action.href + action.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ y: -2 }}
              >
                <Button
                  variant="outline"
                  asChild
                  className="h-auto w-full justify-start gap-3 rounded-xl border-border/80 bg-card/90 px-4 py-3 shadow-sm shadow-primary/[0.03] backdrop-blur-sm"
                >
                  <Link href={action.href}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-left">
                      <span className="block text-sm font-semibold">
                        {action.label}
                      </span>
                      <span className="block text-xs font-normal text-muted-foreground">
                        Open workspace
                      </span>
                    </span>
                  </Link>
                </Button>
              </motion.div>
            );
            if (action.permission) {
              return (
                <Can key={action.label} permission={action.permission as Permission}>
                  {card}
                </Can>
              );
            }
            return <span key={action.label}>{card}</span>;
          })}
        </div>
      );
    case "arrivalsBoard":
      return (
        <StayList
          title="Arrivals today (incl. marketplace)"
          items={data.arrivals}
        />
      );
    case "departuresBoard":
      return <StayList title="Departures today" items={data.departures} />;
    case "housekeepingBoard":
      return (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Housekeeping board</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.housekeepingBoard.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-3 border-b border-border/60 pb-3 last:border-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium">{row.unitLabel}</p>
                  <p className="text-xs text-muted-foreground">
                    {row.cadence.replace("_", " ")} · {row.dueLabel}
                  </p>
                </div>
                <Badge
                  variant={
                    row.status === "clean" || row.status === "inspected"
                      ? "success"
                      : row.status === "in_progress"
                        ? "warning"
                        : "danger"
                  }
                >
                  {row.status.replace("_", " ")}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      );
    case "occupancyGauge":
      return (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">House status</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold tracking-tight">
              {formatPercent(data.metrics.occupancyRate)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {data.metrics.occupiedUnits} occupied · {data.metrics.vacantUnits}{" "}
              vacant · {data.metrics.inHouseGuests} guests in-house
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${data.metrics.occupancyRate * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>
      );
    case "revenueSparkline":
      return (
        <ChartCard title="Revenue trend" description="Last 6 months">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.revenueTrend}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={48} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--chart-1)"
                  fill="url(#revFill)"
                  strokeWidth={2}
                  animationDuration={700}
                  animationBegin={80}
                  isAnimationActive
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      );
    case "portfolioCharts":
      return (
        <ChartCard title="Occupancy by building" description="Units occupied vs vacant">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.occupancyByBuilding}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={32} />
                <Tooltip />
                <Bar
                  dataKey="occupied"
                  fill="var(--chart-1)"
                  radius={[4, 4, 0, 0]}
                  animationDuration={650}
                  animationBegin={60}
                />
                <Bar
                  dataKey="vacant"
                  fill="var(--chart-2)"
                  radius={[4, 4, 0, 0]}
                  animationDuration={650}
                  animationBegin={120}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      );
    case "maintenanceQueue":
      return (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Maintenance queue</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="font-semibold">{data.metrics.pendingMaintenance}</span>{" "}
              open work orders ·{" "}
              <span className="font-semibold">{data.metrics.assignedJobs}</span>{" "}
              assigned to you
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/maintenance">View work orders</Link>
            </Button>
          </CardContent>
        </Card>
      );
    case "visitorPasses":
      return (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Visitor passes</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="mb-3">
              {data.metrics.activeVisitorPasses} active passes ·{" "}
              {data.metrics.todaysVisitors} visitors today
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/visitors">Open visitors</Link>
            </Button>
          </CardContent>
        </Card>
      );
    case "parkingBoard":
      return (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Parking</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="mb-3">Monitor bay assignments and visitor parking.</p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/parking">Open parking</Link>
            </Button>
          </CardContent>
        </Card>
      );
    case "folioAging":
      return (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Folio & AR</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              Outstanding {formatCurrency(data.metrics.outstandingRent)} ·{" "}
              {data.metrics.openInvoices} open invoices ·{" "}
              {data.metrics.paymentsDue} payments due
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href="/invoices">Invoices</Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/payments">Payments</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      );
    case "tenantStay":
      return (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Your stay</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="font-medium">Unit 12B · Tower A</p>
            <p className="mt-1 text-muted-foreground">
              Long-stay · check-out in 18 nights · weekly housekeeping
            </p>
          </CardContent>
        </Card>
      );
    case "vendorJobs":
      return (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Your jobs</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="mb-3">
              {data.metrics.assignedJobs} jobs assigned · review inventory needs
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/maintenance">Open jobs</Link>
            </Button>
          </CardContent>
        </Card>
      );
    case "recentActivity":
      return (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.recentActivities.map((act) => (
              <div key={act.id} className="flex gap-3">
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <div className="min-w-0">
                  <p className="text-sm font-medium">{act.title}</p>
                  <p className="text-xs text-muted-foreground">{act.description}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {formatDistanceToNow(new Date(act.timestamp), {
                      addSuffix: true,
                    })}
                    {act.actorName ? ` · ${act.actorName}` : ""}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      );
    default:
      return null;
  }
}

export function RoleHomeView() {
  const { user } = useAuth();
  const { data, isLoading, isError, refetch } = useDashboard();
  const config = getRoleDashboard(user?.role ?? "company_admin");

  if (isError) {
    return (
      <ErrorState
        title="Dashboard unavailable"
        description="We couldn’t load your operational metrics."
        onRetry={() => void refetch()}
      />
    );
  }

  const boardWidgets = config.widgets.filter((w) => w !== "quickActions");
  const hasQuick = config.widgets.includes("quickActions");

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-card to-card px-4 py-5 sm:px-6">
        <PageHeader
          className="mb-0"
          eyebrow="Workspace"
          display
          title={config.title}
          description={
            user
              ? `${config.subtitle} Welcome back, ${user.firstName}.`
              : config.subtitle
          }
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {isLoading
          ? Array.from({ length: Math.min(config.metrics.length, 6) }).map(
              (_, i) => <MetricCardSkeleton key={i} />,
            )
          : data
            ? config.metrics.slice(0, 6).map((key, i) => {
                const m = metricValue(key, data.metrics);
                return (
                  <MetricCard
                    key={key}
                    title={m.label}
                    value={m.value}
                    format={m.format ?? "raw"}
                    description={m.hint}
                    icon={m.icon}
                    index={i}
                  />
                );
              })
            : null}
      </div>

      {hasQuick && data ? (
        <div>
          <p className="mb-3 text-sm font-medium text-muted-foreground">
            Quick actions
          </p>
          {renderWidget("quickActions", data, config)}
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-full rounded-xl" />
            ))
          : data
            ? boardWidgets.map((key) => (
                <div
                  key={key}
                  className={
                    key === "portfolioCharts" || key === "revenueSparkline"
                      ? "xl:col-span-1 lg:col-span-1"
                      : undefined
                  }
                >
                  {renderWidget(key, data, config)}
                </div>
              ))
            : null}
      </div>
    </motion.div>
  );
}

/** @deprecated Use RoleHomeView */
export const DashboardView = RoleHomeView;
