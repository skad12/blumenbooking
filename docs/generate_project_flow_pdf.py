#!/usr/bin/env python3
"""Generate Blumen Booking project flow breakdown PDF."""

from __future__ import annotations

from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parents[1]
PDF_PATH = ROOT / "docs" / "Blumen_Booking_Project_Flow_Breakdown.pdf"

TEAL = (15, 118, 110)
TEAL_DARK = (11, 31, 28)
STONE = (15, 28, 26)
MUTED = (91, 111, 107)
LIGHT = (244, 247, 246)
WHITE = (255, 255, 255)
BORDER = (213, 224, 221)


class ProjectFlowPDF(FPDF):
    def __init__(self) -> None:
        super().__init__(format="A4", unit="mm")
        self.set_auto_page_break(auto=True, margin=22)
        self.set_margins(20, 20, 20)

    def header(self) -> None:
        if self.page_no() == 1:
            return
        self.set_font("Helvetica", "B", 8)
        self.set_text_color(*TEAL)
        self.cell(0, 6, "Blumen Booking  |  Project Flow Breakdown", align="L")
        self.set_draw_color(*BORDER)
        self.line(20, 12, 190, 12)
        self.ln(8)

    def footer(self) -> None:
        self.set_y(-15)
        self.set_draw_color(*BORDER)
        self.line(20, self.get_y(), 190, self.get_y())
        self.set_y(-12)
        self.set_font("Helvetica", "", 8)
        self.set_text_color(*MUTED)
        self.cell(0, 8, f"Internal  |  Page {self.page_no()}/{{nb}}", align="C")

    def cover(self) -> None:
        self.add_page()
        self.set_fill_color(*TEAL_DARK)
        self.rect(0, 0, 210, 55, "F")
        self.set_fill_color(*TEAL)
        self.rect(0, 55, 210, 4, "F")

        self.set_y(22)
        self.set_font("Helvetica", "B", 14)
        self.set_text_color(*WHITE)
        self.cell(0, 8, "BLUMEN BOOKING", align="C", new_x="LMARGIN", new_y="NEXT")
        self.set_font("Helvetica", "", 10)
        self.cell(
            0,
            6,
            "Smart Property Management & Booking Platform",
            align="C",
            new_x="LMARGIN",
            new_y="NEXT",
        )

        self.set_y(78)
        self.set_font("Helvetica", "B", 24)
        self.set_text_color(*STONE)
        self.multi_cell(self.epw, 11, "Project Flow Breakdown", align="C")
        self.set_font("Helvetica", "", 13)
        self.set_text_color(*TEAL)
        self.multi_cell(
            self.epw,
            7,
            "Monorepo architecture, auth, marketplace & RBAC",
            align="C",
        )

        self.ln(10)
        self.set_font("Helvetica", "", 11)
        self.set_text_color(*MUTED)
        self.multi_cell(
            self.epw,
            6,
            "Architecture reference for how apps, packages, and flows\n"
            "connect across the guest marketplace and staff PMS.",
            align="C",
        )

        self.ln(14)
        self.set_draw_color(*TEAL)
        self.set_line_width(0.4)
        mid = 105
        self.line(mid - 25, self.get_y(), mid + 25, self.get_y())
        self.ln(12)

        meta = [
            ("Document", "Project Flow Breakdown"),
            ("Scope", "Frontend monorepo (apps + packages)"),
            ("Stack", "Next.js 16 · React 19 · pnpm · Tailwind 4"),
            ("Apps", "web :3000 · dashboard :3001"),
            ("Date", "12 August 2026"),
            ("Classification", "Internal - Engineering"),
        ]
        for label, value in meta:
            self.set_font("Helvetica", "B", 10)
            self.set_text_color(*TEAL)
            self.cell(45, 7, label, align="R")
            self.set_font("Helvetica", "", 10)
            self.set_text_color(*STONE)
            self.cell(8, 7, "")
            self.cell(0, 7, value, new_x="LMARGIN", new_y="NEXT")

    def h2(self, title: str) -> None:
        self.ln(4)
        self.set_font("Helvetica", "B", 14)
        self.set_text_color(*TEAL_DARK)
        self.cell(0, 9, title, new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(*TEAL)
        self.set_line_width(0.5)
        self.line(self.l_margin, self.get_y(), self.l_margin + 40, self.get_y())
        self.ln(4)

    def h3(self, title: str) -> None:
        self.ln(2)
        self.set_font("Helvetica", "B", 11)
        self.set_text_color(*TEAL)
        self.cell(0, 7, title, new_x="LMARGIN", new_y="NEXT")
        self.ln(1)

    def body(self, text: str) -> None:
        self.set_font("Helvetica", "", 10)
        self.set_text_color(*STONE)
        self.multi_cell(self.epw, 5.5, text)
        self.ln(2)

    def bullet(self, text: str) -> None:
        self.set_font("Helvetica", "", 10)
        self.set_text_color(*STONE)
        x = self.l_margin
        self.set_x(x)
        self.cell(5, 5.5, "-")
        self.multi_cell(self.epw - 5, 5.5, text)

    def numbered(self, n: int, text: str) -> None:
        self.set_font("Helvetica", "B", 10)
        self.set_text_color(*TEAL)
        self.cell(8, 5.5, f"{n}.")
        self.set_font("Helvetica", "", 10)
        self.set_text_color(*STONE)
        self.multi_cell(self.epw - 8, 5.5, text)

    def table(self, headers: list[str], rows: list[list[str]], col_widths: list[float]) -> None:
        self.set_font("Helvetica", "B", 9)
        self.set_fill_color(*TEAL_DARK)
        self.set_text_color(*WHITE)
        for h, w in zip(headers, col_widths):
            self.cell(w, 7, h, border=0, fill=True)
        self.ln()

        self.set_font("Helvetica", "", 8.5)
        fill = False
        for row in rows:
            # Estimate height from wrapping longest cell
            heights = []
            for cell, w in zip(row, col_widths):
                lines = self.multi_cell(w, 5, cell, dry_run=True, output="LINES")
                heights.append(5 * max(1, len(lines)))
            row_h = max(heights)

            if self.get_y() + row_h > self.page_break_trigger:
                self.add_page()
                self.set_font("Helvetica", "B", 9)
                self.set_fill_color(*TEAL_DARK)
                self.set_text_color(*WHITE)
                for h, w in zip(headers, col_widths):
                    self.cell(w, 7, h, border=0, fill=True)
                self.ln()
                self.set_font("Helvetica", "", 8.5)

            y0 = self.get_y()
            x0 = self.l_margin
            if fill:
                self.set_fill_color(*LIGHT)
                self.rect(x0, y0, sum(col_widths), row_h, "F")
            self.set_text_color(*STONE)
            x = x0
            for cell, w in zip(row, col_widths):
                self.set_xy(x, y0)
                self.multi_cell(w, 5, cell)
                x += w
            self.set_y(y0 + row_h)
            fill = not fill
        self.ln(3)

    def callout(self, title: str, text: str) -> None:
        self.set_fill_color(*LIGHT)
        self.set_draw_color(*TEAL)
        y = self.get_y()
        self.set_font("Helvetica", "B", 9)
        self.set_text_color(*TEAL)
        # Measure
        self.set_xy(self.l_margin + 3, y + 3)
        title_h = 5
        self.set_font("Helvetica", "", 9)
        lines = self.multi_cell(self.epw - 8, 5, text, dry_run=True, output="LINES")
        box_h = 3 + title_h + 2 + 5 * len(lines) + 3
        if y + box_h > self.page_break_trigger:
            self.add_page()
            y = self.get_y()
        self.rect(self.l_margin, y, self.epw, box_h, "FD")
        self.set_xy(self.l_margin + 3, y + 3)
        self.set_font("Helvetica", "B", 9)
        self.set_text_color(*TEAL)
        self.cell(self.epw - 6, title_h, title, new_x="LMARGIN", new_y="NEXT")
        self.set_x(self.l_margin + 3)
        self.set_font("Helvetica", "", 9)
        self.set_text_color(*STONE)
        self.multi_cell(self.epw - 6, 5, text)
        self.set_y(y + box_h + 3)

    def flow_box(self, steps: list[str]) -> None:
        self.set_font("Helvetica", "", 10)
        self.set_text_color(*STONE)
        arrow = "  >  "
        line = arrow.join(steps)
        self.set_fill_color(*LIGHT)
        self.set_draw_color(*BORDER)
        y = self.get_y()
        lines = self.multi_cell(self.epw - 8, 6, line, dry_run=True, output="LINES")
        h = 8 + 6 * len(lines)
        self.rect(self.l_margin, y, self.epw, h, "FD")
        self.set_xy(self.l_margin + 4, y + 4)
        self.set_text_color(*TEAL_DARK)
        self.set_font("Helvetica", "B", 9)
        self.multi_cell(self.epw - 8, 6, line)
        self.set_y(y + h + 3)


def build() -> Path:
    pdf = ProjectFlowPDF()
    pdf.alias_nb_pages()
    pdf.cover()

    # 1. Product
    pdf.add_page()
    pdf.h2("1. Product overview")
    pdf.body(
        "Blumen Booking is an enterprise multi-tenant property management and "
        "booking platform implemented as a frontend monorepo. It splits into a "
        "guest marketplace and a role-aware property management system (PMS), "
        "sharing design system, types, config, and a mock marketplace backend."
    )
    pdf.table(
        ["Surface", "Package", "Port", "Purpose"],
        [
            ["Landing / guest", "@blumen/web", "3000", "Marketing + marketplace"],
            ["Staff PMS", "@blumen/dashboard", "3001", "Role-aware ops + mock API"],
        ],
        [40, 42, 18, 70],
    )

    # 2. Monorepo
    pdf.h2("2. Monorepo layout")
    pdf.body(
        "pnpm workspaces (apps/*, packages/*). Shared packages are transpiled "
        "into both Next.js apps."
    )
    pdf.table(
        ["Package", "Purpose"],
        [
            ["@blumen/ui", "Shared design tokens + UI primitives"],
            ["@blumen/types", "Domain & auth TypeScript types"],
            ["@blumen/config", "Brand, master nav, RBAC helpers"],
            ["@blumen/role-dashboards", "Per-role home, nav, widgets"],
            ["@blumen/mock-platform", "Listings, KYC, bookings + .data store"],
            ["@blumen/typescript-config", "Shared TypeScript configs"],
        ],
        [55, 115],
    )
    pdf.body(
        "Local mock persistence lives at .data/platform.json (gitignored). "
        "Reset seed data with: POST http://localhost:3001/api/mock/reset"
    )

    # 3. Stack
    pdf.h2("3. Tech stack")
    pdf.table(
        ["Concern", "web", "dashboard"],
        [
            ["Framework", "Next.js 16 App Router", "Next.js 16 App Router"],
            ["UI", "React 19, Tailwind 4, Framer", "React 19, Tailwind 4, Radix"],
            ["Data", "fetch -> mock API", "Axios + TanStack Query"],
            ["Forms", "Controlled inputs", "React Hook Form + Zod"],
            ["Auth", "None (guest)", "AuthProvider + tokenStore"],
        ],
        [35, 67.5, 67.5],
    )

    # 4. Marketplace flow
    pdf.h2("4. Marketplace / booking flow")
    pdf.body(
        "Shared inventory is served only by the dashboard mock API. Both apps "
        "HTTP-call http://localhost:3001/api/mock. Persistence is via "
        "@blumen/mock-platform store -> .data/platform.json."
    )
    pdf.flow_box(
        ["web :3000", "dashboard :3001", "/api/mock/*", "mock-platform", ".data/platform.json"]
    )
    pdf.h3("Demo path")
    steps = [
        "Owner KYC - dashboard /onboarding/kyc - submit + verify mock",
        "Publish - /apartments - publish listing (requires verified KYC)",
        "Guest search - web /search - GET published listings",
        "Guest book - web /book/... - POST marketplace booking",
        "Ops - dashboard /reservations - marketplace row + arrivals",
    ]
    for i, s in enumerate(steps, 1):
        pdf.numbered(i, s)

    pdf.h3("Guest journey (web)")
    pdf.flow_box(
        ["/", "/search", "/properties/[id]", "/book/...", "/bookings/[id]"]
    )
    pdf.body("Adapter: apps/web/src/lib/booking-inventory.ts")

    # 5. Auth
    pdf.h2("5. Auth & RBAC (dashboard)")
    pdf.callout(
        "Client-side session",
        "Tokens/user live in tokenStore (localStorage or sessionStorage). "
        "AuthGuard / GuestGuard enforce routes. proxy.ts is a soft edge gate "
        "and does not hard-block unauthenticated users today.",
    )
    pdf.h3("Login sequence")
    auth_steps = [
        "Open /login -> GuestGuard wraps auth chrome",
        "Select role -> credentials (demo autofill)",
        "AuthProvider.login -> authService.login",
        "USE_MOCK ? mockAuth (DEMO_USERS) : POST /auth/login",
        "tokenStore.set(user, tokens)",
        "Redirect to getRoleDashboard(role).defaultHref (usually /)",
        "AppShell -> AuthGuard -> role-scoped sidebar + home widgets",
    ]
    for i, s in enumerate(auth_steps, 1):
        pdf.numbered(i, s)

    pdf.h3("Permission layers")
    pdf.table(
        ["Layer", "Mechanism"],
        [
            ["Permissions", "role -> getPermissionsForRole (@blumen/config)"],
            ["Navigation", "@blumen/role-dashboards filters MASTER_NAVIGATION"],
            ["UI gates", '<Can permission="..." />'],
            ["Sidebar", "Additional canAny filter on hrefs"],
            ["Server", "proxy.ts soft pass-through only"],
        ],
        [40, 130],
    )

    # 6. Roles
    pdf.h2("6. Roles (one app, scoped UX)")
    pdf.body(
        "Ten staff personas share one dashboard app. Nav, home widgets, and "
        "metrics come from @blumen/role-dashboards. Demo password for all: "
        "Blumen@2026"
    )
    pdf.table(
        ["Role", "Email", "Focus"],
        [
            ["Tenant", "tenant@blumenbooking.com", "Stay, payments, maintenance"],
            ["Front Desk", "frontdesk@blumenbooking.com", "Reservations, visitors, parking"],
            ["Housekeeping", "housekeeping@blumenbooking.com", "Rooms, inventory"],
            ["Maintenance", "maintenance@blumenbooking.com", "Work orders, units"],
            ["Security", "security@blumenbooking.com", "Visitors, parking"],
            ["Property Manager", "manager@blumenbooking.com", "Broad ops + reports"],
            ["Company Admin", "admin@blumenbooking.com", "Full nav + Owner KYC"],
            ["Accountant", "finance@blumenbooking.com", "Payments, invoices, expenses"],
            ["Vendor", "vendor@blumenbooking.com", "Maintenance, inventory"],
            ["Super Admin", "super@blumenbooking.com", "Full platform"],
        ],
        [40, 65, 65],
    )

    # 7. Dashboard map
    pdf.h2("7. Dashboard feature map")
    pdf.table(
        ["Area", "Example routes"],
        [
            ["Overview", "/"],
            ["Property", "/apartments · /onboarding/kyc · /buildings · /floors · /units"],
            ["Guests & stays", "/reservations · /tenants · /leases · /visitors · /parking"],
            ["Ops", "/maintenance · /housekeeping · /inventory"],
            ["Finance", "/payments · /invoices · /expenses · /reports"],
            ["Referrals", "/referrals · /leaderboard · /rewards · /campaigns"],
            ["Workspace", "/staff · /hr · /roles · /documents · /settings · /profile"],
        ],
        [40, 130],
    )

    # 8. Mock vs live
    pdf.h2("8. Mock vs live data")
    pdf.table(
        ["Concern", "Mock (default)", "Live"],
        [
            [
                "Auth / PMS catalog",
                "In-app mock-data / catalog mocks",
                "Axios apiClient -> NEXT_PUBLIC_API_URL",
            ],
            [
                "Listings / KYC / marketplace bookings",
                "Always /api/mock + mock-platform",
                "Publish path currently mock-oriented",
            ],
            [
                "Switch",
                "NEXT_PUBLIC_USE_MOCK=true",
                "NEXT_PUBLIC_USE_MOCK=false + API URL",
            ],
        ],
        [42, 64, 64],
    )

    # 9. Providers
    pdf.h2("9. Entry points & providers")
    pdf.h3("Dashboard")
    pdf.body(
        "RootLayout -> AppProviders (ThemeProvider, QueryClientProvider, "
        "AuthProvider, TooltipProvider, Sonner). Auth routes use GuestGuard. "
        "Dashboard routes use AppShell (AuthGuard + Sidebar + Topbar + Cmd+K)."
    )
    pdf.h3("Web")
    pdf.body("Root layout only - no global auth providers.")

    # 10. Key files
    pdf.h2("10. Key files")
    pdf.table(
        ["Path", "Purpose"],
        [
            ["apps/dashboard/.../app-providers.tsx", "Theme + Query + Auth tree"],
            ["apps/dashboard/.../auth-context.tsx", "Login / can / hydrate"],
            ["apps/dashboard/.../auth.service.ts", "Mock <-> live auth switch"],
            ["apps/dashboard/.../app-shell.tsx", "AuthGuard + chrome"],
            ["apps/dashboard/src/proxy.ts", "Soft edge matcher"],
            ["packages/role-dashboards/src/configs.ts", "Role home + nav configs"],
            ["packages/mock-platform/src/store.ts", "FS-backed platform store"],
            ["apps/web/.../booking-inventory.ts", "Guest marketplace client"],
        ],
        [85, 85],
    )

    pdf.ln(4)
    pdf.set_font("Helvetica", "I", 9)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(
        pdf.epw,
        5,
        "Generated from monorepo analysis (README, apps/web, apps/dashboard, packages/*). "
        "Run: .venv-docs/bin/python docs/generate_project_flow_pdf.py",
    )

    PDF_PATH.parent.mkdir(parents=True, exist_ok=True)
    pdf.output(str(PDF_PATH))
    return PDF_PATH


if __name__ == "__main__":
    out = build()
    print(f"Wrote {out}")
