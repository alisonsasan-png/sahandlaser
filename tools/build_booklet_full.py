# -*- coding: utf-8 -*-
"""Build the comprehensive Persian training booklet from the project data
(the same structured content that ships on the site) + authored chapters."""
import os, sys, json, importlib.util
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4

REPO = r"C:\Users\Sharif\Projects\sahandlaser"
sys.path.insert(0, os.path.join(REPO, "tools"))

import booklet_kit as k
from booklet_kit import Doc, persian_digits, jalali_today_str
import booklet_content as C

bb = k.bb
SRC = os.path.join(REPO, "tools", "_booklet_src")
OUT = os.path.join(REPO, "جزوه-آموزشی-جامع-لیزر-صنعتی.pdf")
DRY = os.path.join(SRC, "_dry.pdf")

T = json.load(open(os.path.join(SRC, "tech.json"), encoding="utf-8"))
A = json.load(open(os.path.join(SRC, "academy.json"), encoding="utf-8"))
X = json.load(open(os.path.join(SRC, "site_extra_consts.json"), encoding="utf-8"))

CURRENT = {"page": 1, "total": 0}

# ---- glyph safety: Vazirmatn has no Greek letters, sub/superscripts beyond ²³,
# combining marks or arrow glyphs. Map them to supported equivalents before the
# text reaches fa_pdf (which does the shaping), so no black squares can appear.
_SUP = {0x2070: "۰", 0x2074: "۴", 0x2075: "۵", 0x2076: "۶", 0x2077: "۷", 0x2078: "۸", 0x2079: "۹"}
_SUB = {0x2080 + i: chr(0x06F0 + i) for i in range(10)}
_SAFE = {0x03BB: "لامبدا", 0x03C0: "پی", 0x2190: "؛ ", 0x2192: "؛ ", 0x0964: "."}
_DROP = {0x0304}


def sanitize(s):
    s = s if isinstance(s, str) else str(s)
    out, i = [], 0
    while i < len(s):
        o = ord(s[i])
        if o in _SUP or o in _SUB:
            table = _SUP if o in _SUP else _SUB
            j = i
            while j < len(s) and ord(s[j]) in table:
                j += 1
            digits = "".join(table[ord(s[k])] for k in range(i, j))
            out.append(("^" + digits) if table is _SUP else digits)
            i = j
            continue
        if o in _SAFE:
            out.append(_SAFE[o])
        elif o in _DROP:
            pass
        else:
            out.append(s[i])
        i += 1
    return "".join(out)


def _install_sanitizer():
    draw_rtl_line, rtl_line, rtl_paragraph = bb.draw_rtl_line, bb.rtl_line, bb.rtl_paragraph

    def draw(c, x, y, text, *a, **kw):
        return draw_rtl_line(c, x, y, sanitize(text), *a, **kw)

    def line_txt(text, *a, **kw):
        return rtl_line(sanitize(text), *a, **kw)

    def para_txt(text, *a, **kw):
        return rtl_paragraph(sanitize(text), *a, **kw)

    bb.draw_rtl_line, bb.rtl_line, bb.rtl_paragraph = draw, line_txt, para_txt


_install_sanitizer()


def bhdr(c, title, page_no=0):
    pno = "صفحهٔ " + persian_digits(CURRENT["page"])
    if CURRENT["total"]:
        pno += " از " + persian_digits(CURRENT["total"])
    c.setFillColor(k.ACCENT)
    c.rect(0, k.H - 12, k.W, 12, stroke=0, fill=1)
    k.draw_img(c, k.LOGO, k.M, k.H - 64, 96, 34, frame=False)
    k.rl(c, k.W - k.M, k.H - 46, title, size=12.5, font=k.BOLD, color=k.INK)
    k.line(c, k.M, k.H - 72, k.W - k.M, k.H - 72, color=k.LINE, lw=0.8)
    k.line(c, k.M, 34, k.W - k.M, 34, color=k.LINE, lw=0.8)
    k.ll(c, k.M, 22, pno, size=7.6, color=k.MUTED)
    k.rl(c, k.W - k.M, 22, "سهند لیزر | " + k.BOOK_TITLE, size=7.6, color=k.MUTED)


bb.page_header = bhdr


def pd(s):
    out = []
    for ch in str(s):
        out.append(str(ord(ch) - ord("0") + ord("۰")) if "0" <= ch <= "9" else ch)
    return "".join(out)


def widths_for(n):
    total = k.CW
    if n == 2:
        return [150, total - 150]
    if n == 3:
        return [138, 118, total - 256]
    if n == 4:
        return [104, 104, 138, total - 346]
    if n == 5:
        return [80, 80, 86, 86, total - 332]
    return [total / n] * n


def h3(doc, title):
    doc.need(38)
    doc.y = k.para(doc.c, k.W - k.M, doc.y, k.CW, title, size=11.2, leading=19, font=k.BOLD, color=k.INK) - 3
    doc.c.setStrokeColor(k.ACCENT)
    doc.c.setLineWidth(1.6)
    doc.c.line(k.W - k.M - 34, doc.y + 5, k.W - k.M, doc.y + 5)
    doc.y -= 7


def image(doc, path, w=250, h=150, cap=None):
    extra = 20 if cap else 4
    doc.need(h + extra + 8)
    k.draw_img(doc.c, path, k.W - k.M - w, doc.y - h, w, h)
    if cap:
        k.para(doc.c, k.W - k.M - 4, doc.y - h - 4, w - 8, cap, size=7.6, leading=12, color=k.MUTED, align=1)
    doc.y -= h + extra + 8


def render_ref(doc, r):
    doc.h1(r["title"], r.get("kicker"))
    doc.p(r.get("intro"))
    if r.get("cols") and r.get("rows"):
        doc.tbl(widths_for(len(r["cols"])), [r["cols"]] + r["rows"], size=8.2)
    if r.get("formulas"):
        doc.tbl([108, 168, k.CW - 276], [["کمیت", "رابطه", "توضیح"]] + r["formulas"], size=8.0)
    if r.get("terms"):
        doc.tbl([128, k.CW - 128], [["اصطلاح", "تعریف"]] + r["terms"], size=8.2)
    if r.get("list"):
        doc.bullets(r["list"])
    if r.get("note"):
        doc.callout("نیازمند بررسی فنی", r["note"], "warn")


def render_guide(doc, g, img_path=None, cap=None):
    doc.h1(g["name"], g.get("en"))
    if img_path:
        image(doc, img_path, 250, 148, cap)
    doc.p(g.get("headline"), size=9.6, font=k.BOLD)
    for t in g.get("intro", []):
        doc.p(t)
    h3(doc, "پارامترهای کلیدی")
    doc.tbl([112, 122, k.CW - 234], [["پارامتر", "مقدار", "نکته"]] + g["parameters"], size=8.2)
    h3(doc, "مواد و رفتار")
    doc.tbl([140, k.CW - 140], [["ماده", "رفتار و نکته"]] + g["materials"], size=8.2)
    h3(doc, "زیرسامانه‌های درگیر")
    doc.bullets(g["subsystems"])
    h3(doc, "عیب‌های رایج و اقدام")
    doc.tbl([150, 158, k.CW - 308], [["عیب", "علت احتمالی", "اقدام"]] + g["defects"], size=8.0)
    h3(doc, "ایمنی این فرایند")
    doc.bullets(g["safety"], size=8.7)
    doc.quiz([tuple(x) for x in g["faq"]], title="پرسش‌های رایج این فرایند")


def qtext(q):
    t = q["q"]
    if q.get("follow"):
        t += "  (پرسش پیگیری مدرّس: " + q["follow"] + ")"
    return t


def render_session(doc, s, answer_map, topics=None, with_quiz=True):
    start_chapter(doc, s["no"] + " — " + s["title"])
    doc.h1(s["title"], s["subtitle"])
    doc.p(s.get("summary"))
    h3(doc, "هدف‌های این جلسه")
    doc.bullets(s.get("objectives", []))
    for t in (topics if topics is not None else s["topics"]):
        h3(doc, t["title"])
        if t.get("lead"):
            doc.p(t["lead"])
        if t.get("points"):
            doc.bullets(t["points"])
        if t.get("table"):
            tb = t["table"]
            hdr = [x.get("title") if isinstance(x, dict) else x for x in []] 
            head = tb["head"]
            doc.tbl(widths_for(len(head)), [head] + tb["rows"], size=8.2)
        if t.get("note"):
            doc.callout("نکتهٔ کارگاهی", t["note"], "info")
    if s.get("notes"):
        h3(doc, "یادداشت‌های کارگاه")
        for n in s["notes"]:
            if n.get("text"):
                doc.callout(n.get("title", "نکته"), n["text"], "info")
            else:
                doc.bullets([n.get("title", "")])
    if s.get("safety"):
        h3(doc, "ایمنی")
        doc.bullets(s["safety"], size=8.7)
    if with_quiz:
        pairs = [(qtext(q), answer_map[i]) for i, q in enumerate(s["questions"])]
        doc.quiz(pairs)


def render_faq(doc, items, title="پرسش‌های پرتکرار"):
    doc.h1(title, "FAQ")
    pairs = [(it["q"], it["a"]) for it in items if it.get("q")]
    doc.quiz(pairs, title="پاسخ پرسش‌های پرتکرار")


def troubleshooting_blocks(doc):
    doc.h1("جدول عیب‌یابی فرایندها", "TROUBLESHOOTING")
    for grp in X["TROUBLESHOOTING"]:
        name, _icon, items = grp[0], grp[1], grp[2]
        h3(doc, name)
        for it in items:
            doc.need(40)
            doc.y = k.para(doc.c, k.W - k.M, doc.y, k.CW, "• " + it[0], size=9.0, leading=16.5, font=k.BOLD, color=k.INK) - 2
            doc.bullets(["علت‌ها: " + "؛ ".join(it[1]), "اقدام: " + "؛ ".join(it[2])], size=8.5, gap=6, indent=16)
        doc.blank(4)


def alarm_table(doc):
    doc.h1("خطاهای رایج و پیام دستگاه", "ALARMS")
    rows = [["گروه", "پیام/نشانه", "علت", "اقدام"]]
    for g in X["ALARM_GROUPS"]:
        rows.append([g[0], g[1], g[2], g[3]])
    doc.tbl([96, 130, 132, k.CW - 358], rows, size=7.8)


def glossary_tables(doc, title="واژه‌نامهٔ فنی", kicker="GLOSSARY"):
    doc.h1(title, kicker)
    for grp in X["GLOSSARY_GROUPS"]:
        name, items = grp[0], grp[1]
        h3(doc, name)
        doc.tbl([132, k.CW - 132], [["اصطلاح", "تعریف"]] + items, size=8.0)


def co2_rows():
    head = ["توان لوله (W)"] + X_TABLE_HEADS
    return head


# ---------------------------- pages --------------------------------------
def cover(doc):
    c = doc.c
    c.setFillColor(k.SOFT)
    c.rect(0, 0, k.W, k.H, stroke=0, fill=1)
    c.setFillColor(k.ACCENT)
    c.rect(0, k.H - 26, k.W, 26, stroke=0, fill=1)
    k.line(c, k.M, 96, k.W - k.M, 96, color=k.LINE, lw=0.8)
    k.box(c, k.M, k.H - 150, k.CW, 108, fill=k.WHITE, stroke=k.LINE, r=10)
    k.draw_img(c, k.LOGO, k.M + 16, k.H - 140, 190, 70, frame=False)
    k.rl(c, k.W - k.M - 16, k.H - 96, "SAHAND LASER", size=13, font=k.BOLD, color=k.ACCENT)
    k.rl(c, k.W - k.M - 16, k.H - 116, "FIBER LASER TECHNOLOGY", size=9, color=k.MUTED)
    y = k.para(c, k.W / 2 + k.CW / 2, k.H - 200, k.CW, C.BOOK["title"], size=30, leading=46, font=k.BOLD, color=k.INK, align=1)
    y = k.para(c, k.W / 2 + k.CW / 2, y - 8, k.CW, C.BOOK["subtitle"], size=12, leading=24, color=k.MUTED, align=1)
    cx = k.W / 2 + 200
    for t in ["برش لیزری", "جوش لیزری", "حکاکی و مارکینگ", "تمیزکاری لیزری", "قطعات و مصرفی"]:
        cx = k.chip(c, cx, y - 24, t) - 8
    y -= 52
    box_h = 150
    k.box(c, k.M, y - box_h, k.CW, box_h, fill=k.WHITE, stroke=k.LINE, r=10)
    k.rl(c, k.W - k.M - 14, y - 22, "این جزوه برای چه کسی است؟", size=11.5, font=k.BOLD, color=k.ACCENT)
    k.para(c, k.W - k.M - 14, y - 30, k.CW - 28, "\n".join([
        "•  کارآموز و اپراتور تازه‌کار: از مفاهیم پایه تا کار حرفه‌ای، در پنج حوزهٔ برش، جوش، حکاکی، تمیزکاری و قطعات.",
        "•  مدرّس کارگاه: هر فصل توضیح کاربردی، مثال، تصویر و پرسش همراه با پاسخ دارد.",
        "•  کارشناس فروش و پشتیبانی: جدول‌های پارامتر، عیب‌یابی و واژه‌نامهٔ فنی در دسترس است.",
        "•  هر فصل با کادر «یادداشت» برای ثبت نکته‌های کارگاه شما تمام می‌شود.",
    ]), size=9.0, leading=16.5, color=k.INK)
    y -= box_h + 16
    bh = 74
    k.box(c, k.M, y - bh, k.CW, bh, fill=k.HexColor("#FBF3F3") if False else k.SOFT2, stroke=k.LINE, r=10)
    k.rl(c, k.W - k.M - 14, y - 22, "بر پایهٔ منابع فهرست‌شده", size=10, font=k.BOLD, color=k.ACCENT)
    k.para(c, k.W - k.M - 14, y - 30, k.CW - 28, "دفترچهٔ دستگاه برش سهند، دفترچهٔ هد RayTools، راهنمای کنترلر XC3000S، دفترچه‌های سازندگان سورس، هد جوش، حکاکی و تمیزکاری، و جلسه‌های آموزشی کارگاهی. فهرست کامل در فصل آخر آمده است.", size=8.6, leading=15.5, color=k.INK)
    k.rl(c, k.W - k.M, 72, C.BOOK["edition"], size=9, color=k.MUTED)
    k.rl(c, k.W - k.M, 56, "تاریخ تدوین: " + jalali_today_str(), size=9, color=k.MUTED)
    k.ll(c, k.M, 56, "تلفن: ۰۳۱-۳۱۳۲۰۰۱۲  |  همراه: ۰۹۱۲ ۵۸۵ ۵۵۴۸", size=8.4, color=k.MUTED)
    c.showPage()
    doc.page += 1
    doc.open_page()


def about_toc(doc):
    start_chapter(doc, "دربارهٔ این جزوه و نقشهٔ راه")
    doc.h1("دربارهٔ این جزوه", "ABOUT")
    for b in C.ABOUT:
        if b[0] == "p":
            doc.p(b[1])
        else:
            doc.callout(b[1], b[2], b[3] if len(b) > 3 else "warn")
    doc.h1("فهرست مطالب", "CONTENTS")
    rows = [["فصل", "چه چیزی در آن است"]]
    for t, d in C.TOC:
        rows.append([t, d])
    doc.tbl([212, k.CW - 212], rows, size=8.4)
    doc.h1("نقشهٔ راه پیشنهادی", "ROADMAP")
    doc.p("ترتیب پیشنهادی مطالعه، همان ترتیب فصل‌هاست. اگر وقت کارگاه محدود است، می‌توانید مطابق جدول زیر پیش بروید؛ اما فصل‌های ۰ و ۱ و ۵ برای هر اپراتوری لازم است.")
    rows = [["گام", "فصل", "هدف", "زمان تقریبی"]]
    plan = [
        ("۱", "فصل ۰ — مبانی و ایمنی", "شناخت پرتو، خانواده‌ها و ایمنی کلاس ۴", "۶۰ دقیقه"),
        ("۲", "فصل ۱ — برش", "اصول برش، پارامترها و کیفیت لبه", "۹۰ دقیقه"),
        ("۳", "فصل ۲ و ۳ — جوش و حکاکی", "اتصال ذوبی و تغییر کنترل‌شدهٔ سطح", "۹۰ دقیقه"),
        ("۴", "فصل ۴ — تمیزکاری", "لایهٔ هدف، فلوئنس و ایمنی دود", "۴۵ دقیقه"),
        ("۵", "فصل ۵ و ۶ — قطعات و راه‌اندازی", "قطعات، خنک‌کاری، کالیبراسیون و عیب‌یابی", "۱۲۰ دقیقه"),
        ("۶", "فصل ۷ — واژه‌نامه و کاربرگ", "جمع‌بندی، آزمون و ثبت آموزش", "۴۵ دقیقه"),
    ]
    for row in plan:
        rows.append(list(row))
    doc.tbl([46, 150, k.CW - 316, 120], rows, size=8.2)
    doc.notes("یادداشت مدرّس", 3, 90)


def ch_basics(doc):
    start_chapter(doc, "فصل ۰ — مبانی لیزر، خانواده‌ها و ایمنی")
    doc.p(C.PART_INTROS["basics"])
    doc.h1("نگاه کلی: چرا این چهار فرایند کنار هم هستند؟", "OVERVIEW")
    for t in T.get("overview", []) if isinstance(T.get("overview"), list) else []:
        doc.p(t if isinstance(t, str) else t.get("text", ""))
    for bid, r in enumerate(X["REF_DOCS"]):
        if r.get("id") in ("gx-ref-physics", "gx-ref-absorption", "gx-ref-technology"):
            render_ref(doc, r)
    doc.footnote(*C.FOOTNOTES["basics"])
    bb_fn = bb.page_families
    full_page(doc, bb_fn)


def ch_cutting(doc):
    start_chapter(doc, "فصل ۱ — برش لیزری")
    doc.p(C.PART_INTROS["cutting"])
    for r in X["REF_DOCS"]:
        if r.get("id") in ("gx-ref-cutting", "gx-ref-assist-gas"):
            render_ref(doc, r)
    render_guide(doc, T["guides"]["cutting"], k.IMG["ct"], "دستگاه برش لیزر فایبر سهند")
    # parameter tables
    cp = T["cuttingParams"]
    doc.h1(cp["title"], cp.get("en"))
    doc.p(cp["lead"])
    if cp.get("note"):
        doc.callout("نیازمند بررسی فنی", cp["note"], "warn")
    cols = [96, 74, 74, 106, 84, k.CW - 434]
    head = ["ضخامت (mm)", "سرعت (m/min)", "توان (W)", "گاز | فشار", "نازل", "فوکوس | ارتفاع"]
    for p in cp["powers"]:
        h3(doc, "دستگاه " + pd(p["kw"]) + " کیلووات — کمینهٔ تنظیمات")
        for key, label in (("carbon", "فولاد کربنی"), ("stainless", "استیل")):
            rows = [head]
            for r in p[key]:
                rows.append([pd(r[0]), pd(r[1]), pd(r[2]), pd(r[3]) + " | " + pd(r[4]), r[5], pd(r[6]) + " | " + pd(r[7])])
            doc.p(label, size=8.8, font=k.BOLD, gap=3)
            doc.tbl(cols, rows, size=7.8, gap=9)
    e = cp.get("edge")
    if e:
        h3(doc, e["caption"])
        doc.tbl([200, k.CW - 200], [e["head"]] + e["rows"], size=8.2)
    if cp.get("source"):
        doc.p("منبع: " + cp["source"], size=7.8, color=k.MUTED)
    render_session(doc, A["sessions"][0], C.ANSWERS["1"])
    doc.callout("نیازمند بررسی فنی", C.REVIEW_FLAGS[0][1], "warn")
    doc.callout("نیازمند بررسی فنی", C.REVIEW_FLAGS[1][1], "warn")
    doc.footnote(*C.FOOTNOTES["cutting"])


def ch_welding(doc):
    start_chapter(doc, "فصل ۲ — جوش لیزری")
    doc.p(C.PART_INTROS["welding"])
    for r in X["REF_DOCS"]:
        if r.get("id") in ("gx-ref-welding",):
            render_ref(doc, r)
    render_guide(doc, T["guides"]["welding"], k.IMG["wl"], "هد و دستگاه جوش لیزری دستی")
    s2 = A["sessions"][1]
    weld_topics = [t for t in s2["topics"] if ("حکاک" not in t["title"] and "مارکینگ" not in t["title"])]
    mark_topics = [t for t in s2["topics"] if t not in weld_topics]
    render_session(doc, s2, C.ANSWERS["2"], topics=weld_topics, with_quiz=False)
    doc.quiz([(qtext(s2["questions"][i]), C.ANSWERS["2"][i]) for i in range(3, 6)])
    doc.callout("نیازمند بررسی فنی", C.REVIEW_FLAGS[2][1], "warn")
    doc.footnote(*C.FOOTNOTES["welding"])


def ch_marking(doc):
    start_chapter(doc, "فصل ۳ — حکاکی و مارکینگ")
    doc.p(C.PART_INTROS["marking"])
    for r in X["REF_DOCS"]:
        if r.get("id") in ("gx-ref-marking", "gx-ref-parameters"):
            render_ref(doc, r)
    render_guide(doc, T["guides"]["marking"], k.IMG["ml"], "دستگاه حکاکی و مارکینگ فایبر")
    ctab = T.get("co2Table")
    if ctab:
        doc.h1("حکاکی و برش غیرفلزات با CO₂", "CO₂ TABLE")
        rows = [ctab["head"]]
        for r in ctab["rows"]:
            rows.append([pd(r["w"]), "%s تا %s" % (pd(r["acrylic"][0]), pd(r["acrylic"][1])),
                         "%s تا %s" % (pd(r["wood"][0]), pd(r["wood"][1])),
                         "%s تا %s" % (pd(r["leather"][0]), pd(r["leather"][1])),
                         "%s تا %s" % (pd(r["cardboard"][0]), pd(r["cardboard"][1]))])
        doc.tbl([96, 104, 110, 100, k.CW - 410], rows, size=8.0)
    s2 = A["sessions"][1]
    mark_topics = [t for t in s2["topics"] if ("حکاک" in t["title"] or "مارکینگ" in t["title"])]
    if mark_topics:
        render_session(doc, s2, C.ANSWERS["2"], topics=mark_topics, with_quiz=False)
    doc.quiz([(qtext(s2["questions"][0]), C.ANSWERS["2"][0]), (qtext(s2["questions"][3]), C.ANSWERS["2"][3])])
    doc.callout("نیازمند بررسی فنی", C.REVIEW_FLAGS[3][1], "warn")
    doc.footnote(*C.FOOTNOTES["marking"])


def ch_cleaning(doc):
    start_chapter(doc, "فصل ۴ — تمیزکاری لیزری")
    doc.p(C.PART_INTROS["cleaning"])
    for r in X["REF_DOCS"]:
        if r.get("id") in ("gx-ref-cleaning",):
            render_ref(doc, r)
    render_guide(doc, T["guides"]["cleaning"], k.IMG["cl"], "دستگاه تمیزکاری لیزری")
    doc.callout("نیازمند بررسی فنی", C.REVIEW_FLAGS[4][1], "warn")
    doc.footnote(*C.FOOTNOTES["cleaning"])


def ch_parts(doc):
    start_chapter(doc, "فصل ۵ — قطعات و تجهیزات دستگاه")
    doc.p(C.PART_INTROS["parts"])
    doc.h1("مسیر پرتو و مسیر خنک‌کاری", "ANATOMY")
    doc.p("در هر چهار فرایند، مسیر انرژی یکی است: سورس پرتو را می‌سازد، فیبر نوری آن را به هد می‌رساند، اپتیک هد پرتو را روی قطعه متمرکز می‌کند و گاز کمکی نتیجه را تمام می‌کند. مسیر موازی آن، خنک‌کاری است: چیلر دمای سورس و اپتیک را در محدودهٔ مجاز نگه می‌دارد. هر قطعه در ادامه به ترتیب همین مسیر آمده است.")
    doc.tbl([120, k.CW - 120], [["مسیر", "قطعات و نقش"], 
        ["مسیر پرتو", "سورس ← فیبر نوری (QBH) ← کولیماتور ← لنز فوکوس ← گاز کمکی/نازل ← قطعه"],
        ["مسیر خنک‌کاری", "چیلر ← مدار سورس و مدار هد/اپتیک ← مبدل و فیلتر ← بازگشت"],
        ["مسیر فرمان", "کنترلر ← درایو و سروو ← دکل و محور Z ← نرم‌افزار و پارامترها"],
        ["مصرفی‌ها", "شیشهٔ محافظ، نازل، لنز فوکوس، شیشهٔ سنسور، فیلتر و آب چیلر، گاز و اتصالات"],
    ], size=8.4)
    full_page(doc, bb.page_source)
    full_page(doc, bb.page_head)
    full_page(doc, bb.page_chiller)
    full_page(doc, bb.page_consumables)
    start_chapter(doc, "فصل ۵ — قطعات و تجهیزات دستگاه")
    doc.h1("برنامهٔ بازرسی و تعویض مصرفی‌ها", "REPLACEMENT PLAN")
    doc.tbl([130, 170, k.CW - 300], C.CONSUMABLES, size=8.0)
    doc.callout("نیازمند بررسی فنی", C.CONSUMABLES_NOTE, "warn")
    doc.quiz([
        ("سورس، فیبر، هد و قطعه چه نسبتی با هم دارند؟ اگر هد را جابه‌جا کنیم چه چیزی را باید بازرسی کنیم؟",
         "زنجیرهٔ مسیر پرتو هستند: سورس پرتو را می‌سازد، فیبر آن را به هد می‌رساند و هد روی قطعه متمرکز می‌کند. پس از جابه‌جایی هد، کانکتور QBH (آلودگی و زاویهٔ اتصال)، مهارت اتصال فیبر، تراز هد و کالیبراسیون ارتفاع/فوکوس را بازرسی و آزمون برش انجام دهید."),
        ("چیلر کم‌ظرفیت چه نشانه‌هایی می‌دهد و چرا خطرناک است؟",
         "نشانه‌ها: افزایش دما یا افت جریان آب، هشدار دمایی، افت توان و صدا/لرزش غیرعادی. چون سورس و اپتیک باید در محدودهٔ دمایی بمانند؛ گرمای اضافه، افت توان و کاهش عمر سورس را می‌آورد."),
        ("سه نشانهٔ نیاز به تعویض نازل و سه نشانهٔ نیاز به تعویض شیشهٔ محافظ چیست؟",
         "نازل: گرفتگی/فرسودگی، بریدگی لبه، افت کیفیت لبه یا افزایش مصرف گاز. شیشهٔ محافظ: پاشش یا لکهٔ سوختگی، آلودگی مقاوم، افت کیفیت برش با پارامتر سالم."),
        ("نازل دولایه و سینگل را برای چه شرایطی انتخاب می‌کنیم؟",
         "دولایه: فشار گاز بالاتر، برش سریع‌تر و ضخامت بیشتر. سینگل: کارهای ظریف، ضخامت کم و فشار کمتر. انتخاب نهایی به جنس، ضخامت و فشار گاز بستگی دارد."),
        ("چرا دیود موازی شیر برقی مهم است؟",
         "ولتاژ القایی برگشتی سیم‌پیچ را هنگام قطع تخلیه می‌کند و از آسیب خروجی کنترلر جلوگیری می‌کند؛ بستن معکوس آن باعث آسیب خروجی یا کارنکردن شیر می‌شود."),
    ])
    doc.callout("نیازمند بررسی فنی", C.REVIEW_FLAGS[5][1], "warn")
    doc.footnote(*C.FOOTNOTES["parts"])


def ch_operation(doc):
    start_chapter(doc, "فصل ۶ — راه‌اندازی، نگهداری و عیب‌یابی")
    doc.p(C.PART_INTROS["operation"])
    doc.h1("ترتیب روشن‌کردن و خاموش‌کردن", "POWER SEQUENCE")
    doc.tbl([110, k.CW - 110], [["گام", "کار"],
        ["۱", "چیلر را روشن کنید و تا پایدار شدن جریان و دمای آب صبر کنید."],
        ["۲", "سروو/کنترلر و رایانه را روشن و مرجع‌گیری (Home) کنید."],
        ["۳", "مکنده/تهویه را روشن کنید."],
        ["۴", "لیزر (سورس) را روشن کنید و گاز کمکی را باز کنید."],
        ["۵", "پیش از شروع، مسیر را با فرمان رفتن (Dry run) کنترل کنید."],
        ["خاموش", "به ترتیب معکوس: لیزر و گاز، مکنده، مرجع و سروو، چیلر."],
    ], size=8.4)
    full_page(doc, bb.page_hygiene)
    render_session(doc, A["sessions"][2], C.ANSWERS["3"])
    render_session(doc, A["sessions"][3], C.ANSWERS["4"])
    doc.callout("نیازمند بررسی فنی", C.REVIEW_FLAGS[6][1], "warn")
    start_chapter(doc, "فصل ۶ — راه‌اندازی، نگهداری و عیب‌یابی")
    troubleshooting_blocks(doc)
    alarm_table(doc)
    doc.quiz([
        ("ترتیب روشن‌کردن چیلر، سروو، مکنده و لیزر را توضیح دهید.",
         "اول چیلر تا پایدار شدن دما و جریان، بعد سروو/کنترلر و مرجع‌گیری، بعد مکنده/تهویه، و در پایان لیزر و گاز. خاموش‌کردن به ترتیب معکوس انجام می‌شود."),
        ("چرا رایانهٔ کنترلر باید بدون اینترنت بماند؟",
         "تا آپدیت و ویروس و دسترسی شبکه، پارامترها و کنترلر را خراب نکند؛ انتقال فایل با فلش اسکن‌شده یا شبکهٔ داخلی جدا انجام می‌شود."),
        ("پس از تعویض نازل کدام کالیبراسیون‌ها الزامی است؟",
         "سنتِر/مرکز نازل و هد، تنظیم فاصلهٔ نازل و حسگر ارتفاع، و بازبینی فوکوس. سپس فرمان رفتن (Dry run) برای بررسی برخورد هد با ورق و درستی مسیر."),
        ("Capacitance Diminished و Capacitance Become 0 چه تفاوتی دارند؟",
         "اولی افت سیگنال حسگر است (آلودگی، ارتفاع نامناسب، ورق موج‌دار) و با تمیزکردن/تنظیم ارتفاع حل می‌شود؛ دومی قطع کامل سیگنال یا اتصال کوتاه است و باید کار متوقف و مسیر سیگنال و اتصال بررسی شود."),
    ])
    doc.footnote(*C.FOOTNOTES["parts"])


def ch_closing(doc):
    start_chapter(doc, "فصل ۷ — واژه‌نامه، کارگاه و کاربرگ")
    doc.p(C.PART_INTROS["closing"])
    doc.h1("جمع‌بندی دوره در ده نکته", "KEY TAKEAWAYS")
    doc.bullets(C.KEY_TAKEAWAYS, size=9.0)
    full_page(doc, bb.page_glossary)
    full_page(doc, bb.page_worksheet)
    start_chapter(doc, "فصل ۷ — واژه‌نامه، کارگاه و کاربرگ")
    glossary_tables(doc)
    doc.h1("منابع و دفترچه‌های مورد استفاده", "SOURCES")
    rows = [["منبع", "چه اطلاعاتی دارد", "دسترس"]]
    for s in C.SOURCES:
        rows.append(list(s))
    doc.tbl([188, k.CW - 288, 100], rows, size=7.9)
    render_faq(doc, A.get("faq", []))
    doc.h1("جلسه‌های بعدی و مسیر ادامهٔ آموزش", "NEXT SESSIONS")
    doc.bullets([n["title"] + " — " + n["text"] for n in A.get("nextSessions", [])], size=8.8)
    doc.callout("پایان جزوه", "این جزوه یک سند زنده است: هر پارامتر موفق، هر عیب تکرارشونده و هر نکتهٔ کارگاهی را در کادر «یادداشت» همین فصل‌ها یا در گزارش پیش‌نمایش سایت ثبت کنید تا نسل بعدی اپراتورها از آن استفاده کنند. برای استعلام فنی و آموزش کارگاهی با شماره‌های پایان جزوه در تماس باشید.", "ok")
    doc.notes("یادداشت‌های پایانی و منابعی که باید تکمیل شود", 4, 110)


def start_chapter(doc, title):
    if doc.open and doc.y >= k.H - 122:
        # The current page is still empty: reuse it instead of emitting a blank page.
        doc.c.setFillColor(k.WHITE)
        doc.c.rect(0, k.H - 84, k.W, 84, stroke=0, fill=1)
        doc.chapter = title
        doc.y = k.H - 94
        doc.foot = []
        doc.foot_h = 0.0
        doc.reserve = 48
        doc.header()
    else:
        Doc.start_chapter(doc, title)


def full_page(doc, fn):
    if doc.open:
        if doc.y < k.H - 122:
            doc.close_page()
        else:
            doc.c.setFillColor(k.WHITE)
            doc.c.rect(0, k.H - 84, k.W, 84, stroke=0, fill=1)
            doc.y = k.H - 94
            doc.foot = []
            doc.foot_h = 0.0
            doc.reserve = 48
    if not doc.open:
        doc.open_page()
    CURRENT["page"] = doc.page
    CURRENT["total"] = doc.total
    fn(doc.c)
    doc.page += 1
    doc.open_page()


def build(dry=False, total=0):
    out = DRY if dry else OUT
    c = canvas.Canvas(out, pagesize=A4)
    c.setTitle(C.BOOK["title"])
    c.setAuthor("سهند لیزر")
    c.setSubject(C.BOOK["subtitle"])
    doc = Doc(c, total=total)
    cover(doc)
    about_toc(doc)
    ch_basics(doc)
    ch_cutting(doc)
    ch_welding(doc)
    ch_marking(doc)
    ch_cleaning(doc)
    ch_parts(doc)
    ch_operation(doc)
    ch_closing(doc)
    if doc.open:
        doc.close_page()
    c.save()
    return doc.page - 1


if __name__ == "__main__":
    n = build(dry=True)
    print("dry pages:", n)
    n2 = build(dry=False, total=n)
    print("OK", OUT, os.path.getsize(OUT), "pages", n2)
