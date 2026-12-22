# -*- coding: utf-8 -*-
"""Booklet layout kit: a simple flowing-document engine on top of the
helpers already used by tools/build_training_booklet.py (canvas + fa_pdf)."""
import importlib.util, os, re, sys
from reportlab.lib.colors import HexColor

REPO = r"C:\Users\Sharif\Projects\sahandlaser"

def _load_base():
    p = os.path.join(REPO, "tools", "build_training_booklet.py")
    spec = importlib.util.spec_from_file_location("bbase", p)
    m = importlib.util.module_from_spec(spec)
    sys.modules["bbase"] = m
    spec.loader.exec_module(m)
    return m

bb = _load_base()

rl, ll, para, measure = bb.rl, bb.ll, bb.para, bb.measure
box, line, draw_img = bb.box, bb.line, bb.draw_img
table, section_title, chip = bb.table, bb.section_title, bb.chip
notes_box, bullet_lines, imsize = bb.notes_box, bb.bullet_lines, bb.imsize

ACCENT, ACCENT_DARK, INK, MUTED = bb.ACCENT, bb.ACCENT_DARK, bb.INK, bb.MUTED
LINE, SOFT, SOFT2, WHITE, GREEN = bb.LINE, bb.SOFT, bb.SOFT2, bb.WHITE, bb.GREEN
FONT, BOLD, LOGO, IMG = bb.FONT, bb.BOLD, bb.LOGO, bb.IMG
W, H, M, CW = bb.W, bb.H, bb.M, bb.CW

persian_digits = bb.persian_digits
jalali_today_str = bb.jalali_today_str

WARN_BG = HexColor("#FBF3F3")
WARN_BR = HexColor("#E8C9C9")
OK_BG = HexColor("#F1F7F3")
OK_BR = HexColor("#CBE3D5")
BLUE_BG = HexColor("#F2F5FB")
BLUE_BR = HexColor("#CBD8E8")

BOOK_TITLE = "جزوهٔ جامع آموزش لیزر صنعتی"


def table_height(col_widths, rows, size=8.4, pad=5):
    total = 0.0
    for ri, row in enumerate(rows):
        font = BOLD if ri == 0 else FONT
        lead = round(size * 1.7, 1)
        hh = 0.0
        for ci, cell in enumerate(row):
            hh = max(hh, measure(str(cell), col_widths[ci] - 2 * pad, size=size, leading=lead, font=font))
        total += hh + 2 * pad
    return total


class Doc(object):
    def __init__(self, canvas_obj, total=0):
        self.c = canvas_obj
        self.total = total
        self.page = 1
        self.chapter = ""
        self.y = H - 96
        self.foot = []           # [(title, items, height)]
        self.foot_h = 0.0
        self.reserve = 48
        self.open = False

    # ---------- page lifecycle ----------
    def header(self):
        c = self.c
        c.setFillColor(ACCENT)
        c.rect(0, H - 12, W, 12, stroke=0, fill=1)
        draw_img(c, LOGO, M, H - 64, 96, 34, frame=False)
        rl(c, W - M, H - 46, self.chapter or BOOK_TITLE, size=12.5, font=BOLD, color=INK)
        line(c, M, H - 72, W - M, H - 72, color=LINE, lw=0.8)

    def open_page(self):
        self.header()
        self.y = H - 94
        self.foot = []
        self.foot_h = 0.0
        self.reserve = 48
        self.open = True

    def close_page(self):
        c = self.c
        yy = 46.0
        for (title, items, h) in self.foot:
            box(c, M, yy, CW, h, fill=SOFT, stroke=LINE, r=6)
            rl(c, W - M - 12, yy + h - 15, title, size=8.4, font=BOLD, color=ACCENT)
            cur = yy + h - 26
            for it in items:
                cur = para(c, W - M - 12, cur, CW - 26, it, size=7.8, leading=13.5, color=INK)
            yy += h + 6
        line(c, M, 34, W - M, 34, color=LINE, lw=0.8)
        pno = "صفحهٔ " + persian_digits(self.page)
        if self.total:
            pno += " از " + persian_digits(self.total)
        ll(c, M, 22, pno, size=7.6, color=MUTED)
        rl(c, W - M, 22, "سهند لیزر | " + BOOK_TITLE, size=7.6, color=MUTED)
        c.showPage()
        self.page += 1
        self.open = False

    def start_chapter(self, title):
        if self.open:
            self.close_page()
        self.chapter = title
        self.open_page()

    def page_break(self):
        self.close_page()
        self.open_page()

    def need(self, h):
        if not self.open:
            self.open_page()
        if h > self.y - (self.reserve + 6) and self.y < H - 122:
            self.page_break()

    def _split_text(self, text, size, width, limit):
        lead = size * 1.85
        if measure(text, width, size=size, leading=lead) <= limit:
            return [text]
        parts, cur = [], ""
        for sent in re.split(r"(?<=[.\u061f!])\s+|\n", text):
            if not sent:
                continue
            trial = (cur + " " + sent).strip()
            if cur and measure(trial, width, size=size, leading=lead) > limit:
                parts.append(cur)
                cur = sent
            else:
                cur = trial
        if cur:
            parts.append(cur)
        return parts or [text]

    # ---------- content ----------
    def blank(self, h=8):
        self.y -= h

    def h1(self, title, kicker=None):
        self.need(60)
        self.y = section_title(self.c, self.y, title, kicker)

    def p(self, text, size=9.2, gap=5, color=INK, font=FONT, align=2, leading=None):
        if not text:
            return
        lead = leading or round(size * 1.8, 1)
        h = measure(text, CW, size=size, leading=lead, font=font)
        if h < H - 160:
            self.need(h)
        self.y = para(self.c, W - M, self.y, CW, text, size=size, leading=lead, color=color, font=font, align=align) - gap

    def bullets(self, items, size=8.9, gap=8, indent=12):
        for it in items:
            width = CW - indent
            lead = round(size * 1.8, 1)
            h = measure("•  " + it, width, size=size, leading=lead)
            self.need(h + 2)
            self.y = para(self.c, W - M - indent, self.y, width, "•  " + it, size=size, leading=lead, color=INK) - 2
        self.y -= gap

    def tbl(self, col_widths, rows, size=8.4, gap=10):
        """Draw a table, repeating the header row when it must span pages."""
        if not self.open:
            self.open_page()
        header, rest = rows[0], rows[1:]
        if not rest:
            self.need(table_height(col_widths, [header], size=size) + 4)
            self.y = table(self.c, W - M, self.y, col_widths, [header], size=size, pad=5) - gap
            return
        while rest:
            avail = self.y - (self.reserve + 6)
            chunk = [header]
            used = table_height(col_widths, [header], size=size)
            n = 0
            for r in rest:
                rh = table_height(col_widths, [r], size=size)
                if used + rh > avail:
                    break
                chunk.append(r)
                used += rh
                n += 1
            if len(chunk) == 1:
                if self.y >= H - 122:
                    chunk.append(rest[0])
                    n = 1
                else:
                    self.page_break()
                    continue
            last = n >= len(rest)
            self.y = table(self.c, W - M, self.y, col_widths, chunk, size=size, pad=5) - (gap if last else 5)
            rest = rest[n:]
            if rest:
                self.page_break()

    def callout(self, title, text, kind="warn", size=8.7):
        bg, br = {"warn": (WARN_BG, WARN_BR), "ok": (OK_BG, OK_BR), "info": (BLUE_BG, BLUE_BR)}[kind]
        for i, piece in enumerate(self._split_text(text, size, CW - 28, H - 250)):
            h = 30 + measure(piece, CW - 28, size=size, leading=size * 1.85)
            self.need(h + 10)
            t = title if i == 0 else title + " (ادامه)"
            box(self.c, M, self.y - h, CW, h, fill=bg, stroke=br, r=8)
            rl(self.c, W - M - 12, self.y - 17, t, size=9.2, font=BOLD, color=ACCENT)
            para(self.c, W - M - 12, self.y - 25, CW - 26, piece, size=size, leading=size * 1.85, color=INK)
            self.y -= h + 10

    def footnote(self, title, items):
        hs = []
        for it in items:
            hs.append(measure(it, CW - 26, size=7.8, leading=13.5))
        h = 22 + sum(hs) + 4 * len(items)
        if self.y - 40 < self.reserve + h + 8:
            self.page_break()
        self.foot.append((title, items, h))
        self.foot_h += h + 6
        self.reserve = 48 + self.foot_h

    def image_row(self, paths, widths, height, caps=None, gap=10, frame=True):
        extra = 22 if caps else 4
        self.need(height + extra + 8)
        x = W - M
        for i, p in enumerate(paths):
            draw_img(self.c, p, x - widths[i], self.y - height, widths[i], height, frame=frame)
            if caps:
                para(self.c, x - 4, self.y - height - 4, widths[i] - 8, caps[i], size=7.6, leading=12, color=MUTED, align=1)
            x -= widths[i] + gap
        self.y -= height + extra + 8

    def quiz(self, pairs, title="پرسش و پاسخ این بخش", kicker="QUIZ"):
        self.h1(title, kicker)
        for i, (q, a) in enumerate(pairs, 1):
            qt = "%s. %s" % (persian_digits(i), q)
            hq = measure(qt, CW - 16, size=9.4, leading=17.5, font=BOLD)
            self.need(hq + 6)
            self.y = para(self.c, W - M - 12, self.y, CW - 12, qt, size=9.4, leading=17.5, font=BOLD, color=INK) - 3
            at = "پاسخ — " + a
            ha = measure(at, CW - 34, size=8.9, leading=16.2)
            self.need(ha + 8)
            x0 = M + 2
            ytop = self.y
            self.y = para(self.c, W - M - 26, self.y, CW - 26, at, size=8.9, leading=16.2, color=INK) - 2
            self.c.setFillColor(GREEN)
            self.c.rect(x0, self.y + 2, 2.2, ytop - self.y - 2, stroke=0, fill=1)
            self.y -= 6
        self.y -= 4

    def notes(self, title="یادداشت", lines=3, height=80):
        self.need(height + 10)
        self.y = notes_box(self.c, self.y, height=height, title=title, lines=lines) - 6


def facts_table(rows, note=None, doc=None, size=8.4):
    """rows: [['کمیت','توضیح'], ...] with header row."""
    doc.tbl([150, CW - 150], rows, size=size)


def layers(pairs):
    return [["موضوع", "توضیح"]] + [[a, b] for a, b in pairs]
