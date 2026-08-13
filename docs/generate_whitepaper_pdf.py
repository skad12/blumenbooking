#!/usr/bin/env python3
"""Generate Blumen Booking company standard whitepaper PDF."""

from __future__ import annotations

import re
from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parents[1]
MD_PATH = ROOT / "docs" / "BLUMEN_BOOKING_WHITEPAPER.md"
PDF_PATH = ROOT / "docs" / "Blumen_Booking_Platform_Standard_v1.2.pdf"

# Brand colors (teal hospitality)
TEAL = (15, 118, 110)
TEAL_DARK = (11, 31, 28)
STONE = (15, 28, 26)
MUTED = (91, 111, 107)
LIGHT = (244, 247, 246)
WHITE = (255, 255, 255)
BORDER = (213, 224, 221)


class WhitepaperPDF(FPDF):
    def __init__(self) -> None:
        super().__init__(format="A4", unit="mm")
        self.set_auto_page_break(auto=True, margin=22)
        self.set_margins(20, 20, 20)

    def header(self) -> None:
        if self.page_no() == 1:
            return
        self.set_font("Helvetica", "B", 8)
        self.set_text_color(*TEAL)
        self.cell(0, 6, "Blumen Booking Platform Standard  |  v1.2", align="L")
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
        self.cell(0, 8, f"Confidential  |  Page {self.page_no()}/{{nb}}", align="C")

    def cover(self) -> None:
        self.add_page()
        # Top brand bar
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
        self.set_x(self.l_margin)
        self.set_font("Helvetica", "B", 24)
        self.set_text_color(*STONE)
        self.multi_cell(self.epw, 11, "Platform Standard", align="C")
        self.set_x(self.l_margin)
        self.set_font("Helvetica", "", 13)
        self.set_text_color(*TEAL)
        self.multi_cell(
            self.epw,
            7,
            "Multi-Tenant PMS & Booking Operations",
            align="C",
        )

        self.ln(8)
        self.set_x(self.l_margin)
        self.set_font("Helvetica", "", 11)
        self.set_text_color(*MUTED)
        self.multi_cell(
            self.epw,
            6,
            "Company whitepaper for product architecture, role model,\n"
            "delivery baseline, and engineering standards.",
            align="C",
        )

        self.ln(16)
        self.set_draw_color(*TEAL)
        self.set_line_width(0.4)
        mid = 105
        self.line(mid - 25, self.get_y(), mid + 25, self.get_y())
        self.ln(12)

        meta = [
            ("Document title", "Blumen Booking Platform Standard"),
            ("Subtitle", "Multi-Tenant PMS & Booking Operations"),
            ("Version", "1.2"),
            ("Effective date", "9 August 2026"),
            ("Status", "Approved for company use"),
            ("Classification", "Internal - Product, Engineering, Design, GTM"),
            ("Scope", "Frontend platform + role-based login"),
            ("Research", "Executive Summary OTA/PMS blueprint"),
        ]
        self.set_font("Helvetica", "", 10)
        for label, value in meta:
            self.set_text_color(*TEAL)
            self.set_font("Helvetica", "B", 10)
            self.cell(45, 7, label, align="R")
            self.set_text_color(*STONE)
            self.set_font("Helvetica", "", 10)
            self.cell(8, 7, "")
            self.cell(0, 7, value, new_x="LMARGIN", new_y="NEXT")

        self.set_y(265)
        self.set_font("Helvetica", "I", 9)
        self.set_text_color(*MUTED)
        self.cell(
            0,
            5,
            "Baseline for product decisions, design reviews, and partner communications.",
            align="C",
        )

    def h1(self, text: str) -> None:
        self.ln(4)
        if self.get_y() > 250:
            self.add_page()
        self.set_font("Helvetica", "B", 16)
        self.set_text_color(*TEAL_DARK)
        self.multi_cell(0, 8, text)
        self.set_draw_color(*TEAL)
        self.set_line_width(0.6)
        y = self.get_y()
        self.line(20, y, 70, y)
        self.ln(4)

    def h2(self, text: str) -> None:
        self.ln(3)
        if self.get_y() > 255:
            self.add_page()
        self.set_font("Helvetica", "B", 12)
        self.set_text_color(*TEAL)
        self.multi_cell(0, 7, text)
        self.ln(1)

    def h3(self, text: str) -> None:
        self.ln(2)
        self.set_font("Helvetica", "B", 10)
        self.set_text_color(*STONE)
        self.multi_cell(0, 6, text)
        self.ln(1)

    def body(self, text: str) -> None:
        self.set_font("Helvetica", "", 10)
        self.set_text_color(*STONE)
        self.multi_cell(0, 5.5, text)
        self.ln(1.5)

    def bullet(self, text: str) -> None:
        self.set_font("Helvetica", "", 10)
        self.set_text_color(*STONE)
        x = self.get_x()
        self.cell(6, 5.5, "-")
        self.multi_cell(0, 5.5, text)
        self.ln(0.5)

    def quote(self, text: str) -> None:
        self.ln(2)
        self.set_fill_color(*LIGHT)
        self.set_draw_color(*TEAL)
        x, y = self.l_margin, self.get_y()
        self.set_font("Helvetica", "I", 10)
        self.set_text_color(*TEAL_DARK)
        # Estimate height
        self.set_x(x + 4)
        start = self.get_y()
        self.multi_cell(self.epw - 8, 5.5, text)
        end = self.get_y()
        self.set_draw_color(*TEAL)
        self.set_line_width(1.2)
        self.line(x, start - 1, x, end + 1)
        self.ln(3)

    def code_block(self, text: str) -> None:
        self.ln(1)
        self.set_fill_color(236, 242, 240)
        self.set_font("Courier", "", 8)
        self.set_text_color(*STONE)
        for line in text.split("\n"):
            if self.get_y() > 270:
                self.add_page()
            safe = clean_inline(line)[:95]
            self.cell(0, 4.5, "  " + safe, fill=True, new_x="LMARGIN", new_y="NEXT")
        self.ln(3)

    def table(self, headers: list[str], rows: list[list[str]]) -> None:
        self.ln(1)
        if self.get_y() > 240:
            self.add_page()
        usable = self.epw
        n = len(headers)
        # Weight first column slightly smaller for 2-col; even for more
        if n == 2:
            widths = [usable * 0.32, usable * 0.68]
        elif n == 3:
            widths = [usable * 0.28, usable * 0.36, usable * 0.36]
        else:
            widths = [usable / n] * n

        self.set_font("Helvetica", "B", 8)
        self.set_fill_color(*TEAL_DARK)
        self.set_text_color(*WHITE)
        for i, h in enumerate(headers):
            self.cell(widths[i], 7, " " + h, border=0, fill=True)
        self.ln()

        self.set_font("Helvetica", "", 8)
        fill = False
        for row in rows:
            # Estimate row height from tallest cell
            max_h = 7
            for i, cell in enumerate(row):
                lines = self.multi_cell(widths[i], 4.5, cell, dry_run=True, output="LINES")
                max_h = max(max_h, 4.5 * len(lines) + 2)
            if self.get_y() + max_h > 275:
                self.add_page()
                self.set_font("Helvetica", "B", 8)
                self.set_fill_color(*TEAL_DARK)
                self.set_text_color(*WHITE)
                for i, h in enumerate(headers):
                    self.cell(widths[i], 7, " " + h, border=0, fill=True)
                self.ln()
                self.set_font("Helvetica", "", 8)

            y0 = self.get_y()
            x0 = self.l_margin
            if fill:
                self.set_fill_color(*LIGHT)
            else:
                self.set_fill_color(*WHITE)
            self.rect(x0, y0, usable, max_h, "F")
            self.set_text_color(*STONE)
            x = x0
            for i, cell in enumerate(row):
                self.set_xy(x + 1, y0 + 1)
                self.multi_cell(widths[i] - 2, 4.5, cell)
                x += widths[i]
            self.set_y(y0 + max_h)
            fill = not fill
        self.ln(3)


def clean_inline(text: str) -> str:
    text = re.sub(r"\*\*(.+?)\*\*", r"\1", text)
    text = re.sub(r"\*(.+?)\*", r"\1", text)
    text = re.sub(r"`(.+?)`", r"\1", text)
    replacements = {
        "—": "-",
        "–": "-",
        "→": "->",
        "“": '"',
        "”": '"',
        "‘": "'",
        "’": "'",
        "·": "|",
        "×": "x",
        "└": "+",
        "┌": "+",
        "┐": "+",
        "┘": "+",
        "│": "|",
        "─": "-",
        "┬": "+",
        "▼": "v",
        "✓": "*",
        "●": "*",
        "\u00a0": " ",
    }
    for src, dst in replacements.items():
        text = text.replace(src, dst)
    # Drop any remaining non-latin1 characters for Helvetica core fonts
    text = text.encode("latin-1", errors="replace").decode("latin-1")
    return text


def parse_table(lines: list[str], start: int) -> tuple[list[str], list[list[str]], int]:
    header = [clean_inline(c.strip()) for c in lines[start].strip("|").split("|")]
    i = start + 1
    if i < len(lines) and re.match(r"^\|?\s*[-:| ]+\|?$", lines[i]):
        i += 1
    rows: list[list[str]] = []
    while i < len(lines) and lines[i].strip().startswith("|"):
        row = [clean_inline(c.strip()) for c in lines[i].strip("|").split("|")]
        rows.append(row)
        i += 1
    return header, rows, i


def render_md(pdf: WhitepaperPDF, md: str) -> None:
    lines = md.splitlines()
    # Skip title block until section 1 (cover already rendered)
    i = 0
    while i < len(lines):
        if lines[i].startswith("## 1. "):
            break
        i += 1

    in_code = False
    code_buf: list[str] = []

    while i < len(lines):
        line = lines[i]
        raw = line.rstrip()

        if raw.startswith("```"):
            if in_code:
                pdf.code_block("\n".join(code_buf))
                code_buf = []
                in_code = False
            else:
                in_code = True
            i += 1
            continue

        if in_code:
            code_buf.append(raw.replace("│", "|").replace("┌", "+").replace("┐", "+")
                            .replace("└", "+").replace("┘", "+").replace("─", "-")
                            .replace("▼", "v").replace("┬", "+"))
            i += 1
            continue

        if not raw.strip() or raw.strip() == "---":
            i += 1
            continue

        if raw.startswith("## "):
            pdf.h1(clean_inline(raw[3:]))
            i += 1
            continue

        if raw.startswith("### "):
            pdf.h2(clean_inline(raw[4:]))
            i += 1
            continue

        if raw.startswith("> "):
            quote_lines = [clean_inline(raw[2:])]
            i += 1
            while i < len(lines) and lines[i].startswith("> "):
                quote_lines.append(clean_inline(lines[i][2:]))
                i += 1
            pdf.quote(" ".join(quote_lines))
            continue

        if raw.strip().startswith("|") and i + 1 < len(lines):
            headers, rows, i = parse_table(lines, i)
            pdf.table(headers, rows)
            continue

        if re.match(r"^[-*] ", raw.strip()) or re.match(r"^\d+\. ", raw.strip()):
            text = re.sub(r"^[-*]\s+", "", raw.strip())
            text = re.sub(r"^\d+\.\s+", "", text)
            pdf.bullet(clean_inline(text))
            i += 1
            continue

        # Paragraph: gather consecutive plain lines
        para = [clean_inline(raw)]
        i += 1
        while i < len(lines):
            nxt = lines[i].rstrip()
            if (
                not nxt
                or nxt.startswith("#")
                or nxt.startswith("|")
                or nxt.startswith(">")
                or nxt.startswith("```")
                or nxt.strip() == "---"
                or re.match(r"^[-*] ", nxt.strip())
                or re.match(r"^\d+\. ", nxt.strip())
            ):
                break
            para.append(clean_inline(nxt))
            i += 1
        pdf.body(" ".join(para))


def main() -> None:
    md = MD_PATH.read_text(encoding="utf-8")
    pdf = WhitepaperPDF()
    pdf.alias_nb_pages()
    pdf.cover()
    pdf.add_page()
    render_md(pdf, md)
    PDF_PATH.parent.mkdir(parents=True, exist_ok=True)
    pdf.output(str(PDF_PATH))
    print(f"Wrote {PDF_PATH}")
    print(f"Pages: {pdf.page_no()}")


if __name__ == "__main__":
    main()
