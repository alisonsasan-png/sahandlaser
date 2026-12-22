# -*- coding: utf-8 -*-
import json
import os
import re
import sys
from xml.sax.saxutils import escape

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.platypus import Flowable, PageBreak, SimpleDocTemplate, Spacer, Table, TableStyle

SKILL_SCRIPTS = r"C:\Users\Sharif\.gapcode\plugins\cache\gapgpt\pdf\26.1206.10004\skills\pdf\scripts"
sys.path.insert(0, SKILL_SCRIPTS)
from fa_pdf import draw_rtl_line, jalali_today_str, persian_digits, register_persian_fonts, rtl_paragraph

REPO = r"C:\Users\Sharif\Projects\sahandlaser"
PREVIEW = os.path.join(REPO, "preview-28")
DATA_PATH = os.path.join(PREVIEW, "course-data.js")
OUT_DIR = os.path.join(PREVIEW, "assets", "academy")
OUT = os.path.join(OUT_DIR, "راهنمای-آموزش-لیزر-صنعتی.pdf")

PAGE_W, PAGE_H = A4
MARGIN_X = 42
TOP_MARGIN = 54
BOTTOM_MARGIN = 44
CONTENT_W = PAGE_W - 2 * MARGIN_X
ACCENT = colors.HexColor("#A6262A")
ACCENT_DARK = colors.HexColor("#7E1D20")
INK = colors.HexColor("#1F2937")
MUTED = colors.HexColor("#596779")
LINE = colors.HexColor("#D9E0E7")
SOFT = colors.HexColor("#F4F7FA")
BLUE = colors.HexColor("#236AA7")
TEAL = colors.HexColor("#278494")
ORANGE = colors.HexColor("#C98520")
GREEN = colors.HexColor("#38845C")

register_persian_fonts()
pdfmetrics.registerFontFamily("Vazirmatn", normal="Vazirmatn", bold="Vazirmatn-Bold", italic="Vazirmatn", boldItalic="Vazirmatn-Bold")

BODY = ParagraphStyle("PersianBody", fontName="Vazirmatn", fontSize=9.5, leading=17.4, alignment=TA_RIGHT, textColor=INK, spaceAfter=5)
SMALL = ParagraphStyle("PersianSmall", parent=BODY, fontSize=8.0, leading=14.2, textColor=MUTED, spaceAfter=3)
H1 = ParagraphStyle("PersianH1", parent=BODY, fontName="Vazirmatn-Bold", fontSize=21, leading=32, textColor=INK, spaceAfter=9)
H2 = ParagraphStyle("PersianH2", parent=BODY, fontName="Vazirmatn-Bold", fontSize=14.2, leading=23, textColor=ACCENT_DARK, spaceBefore=8, spaceAfter=4)
H3 = ParagraphStyle("PersianH3", parent=BODY, fontName="Vazirmatn-Bold", fontSize=10.5, leading=18, textColor=INK, spaceBefore=5, spaceAfter=2)
CALLOUT = ParagraphStyle("PersianCallout", parent=BODY, fontSize=9.0, leading=16.5, spaceAfter=2)


def load_course():
    source = open(DATA_PATH, "r", encoding="utf-8").read()
    start = source.index("{")
    end = source.rfind("}") + 1
    return json.loads(source[start:end])


def para(text, style=BODY, width=CONTENT_W):
    return rtl_paragraph(str(text), style, width)


def header_footer(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(ACCENT)
    canvas.rect(0, PAGE_H - 8, PAGE_W, 8, stroke=0, fill=1)
    if doc.page > 1:
        canvas.setFillColor(MUTED)
        canvas.setFont("Vazirmatn", 7.5)
        draw_rtl_line(canvas, PAGE_W - MARGIN_X, PAGE_H - 31, "سهند لیزر · راهنمای پیوستهٔ آموزش لیزر صنعتی")
        canvas.setStrokeColor(LINE)
        canvas.setLineWidth(0.6)
        canvas.line(MARGIN_X, PAGE_H - 39, PAGE_W - MARGIN_X, PAGE_H - 39)
    canvas.setStrokeColor(LINE)
    canvas.line(MARGIN_X, 34, PAGE_W - MARGIN_X, 34)
    canvas.setFillColor(MUTED)
    canvas.setFont("Vazirmatn", 7.5)
    draw_rtl_line(canvas, PAGE_W - MARGIN_X, 20, "آموزش فنی · نسخهٔ " + persian_digits("2026.12.22.1"))
    canvas.setFont("Helvetica", 8)
    canvas.drawString(MARGIN_X, 20, str(doc.page))
    canvas.restoreState()


def round_box(c, x, y, w, h, fill, stroke=LINE, radius=10):
    c.setFillColor(fill)
    c.setStrokeColor(stroke)
    c.setLineWidth(0.8)
    c.roundRect(x, y, w, h, radius, stroke=1, fill=1)


def arrow(c, x1, y1, x2, y2, color=INK):
    c.setStrokeColor(color)
    c.setFillColor(color)
    c.setLineWidth(2)
    c.line(x1, y1, x2, y2)
    import math
    angle = math.atan2(y2 - y1, x2 - x1)
    length = 8
    a1 = angle + 2.55
    a2 = angle - 2.55
    path = c.beginPath()
    path.moveTo(x2, y2)
    path.lineTo(x2 + length * math.cos(a1), y2 + length * math.sin(a1))
    path.lineTo(x2 + length * math.cos(a2), y2 + length * math.sin(a2))
    path.close()
    c.drawPath(path, fill=1, stroke=0)


class CourseDiagram(Flowable):
    def __init__(self, kind, width=CONTENT_W, height=137):
        super().__init__()
        self.kind = kind
        self.width = width
        self.height = height

    def draw(self):
        c = self.canv
        sx = self.width / 520.0
        sy = self.height / 155.0
        c.saveState()
        c.scale(sx, sy)
        c.setFillColor(SOFT)
        c.roundRect(0, 0, 520, 155, 10, stroke=0, fill=1)
        c.setFont("Helvetica-Bold", 8)
        if self.kind == "foundation":
            boxes = [(14, 79, 92, 42, BLUE, "SOURCE"), (132, 79, 92, 42, TEAL, "FIBER"), (250, 79, 92, 42, ORANGE, "HEAD"), (368, 79, 92, 42, ACCENT, "PART")]
            for x, y, w, h, col, label in boxes:
                round_box(c, x, y, w, h, colors.white, col, 7)
                c.setFillColor(col); c.drawCentredString(x + w / 2, y + 17, label)
            for x in (106, 224, 342): arrow(c, x + 3, 100, x + 23, 100)
            round_box(c, 58, 19, 150, 35, colors.white, GREEN, 7)
            round_box(c, 302, 19, 150, 35, colors.white, TEAL, 7)
            c.setFillColor(GREEN); c.drawCentredString(133, 32, "CONTROLLER / MOTION")
            c.setFillColor(TEAL); c.drawCentredString(377, 32, "MODEL-SPECIFIC COOLING")
        elif self.kind == "cutting":
            round_box(c, 196, 104, 128, 35, colors.white, BLUE, 8)
            c.setFillColor(BLUE); c.drawCentredString(260, 118, "CUTTING HEAD")
            c.setFillColor(ORANGE); c.setStrokeColor(ORANGE); c.setLineWidth(3)
            c.line(260, 104, 260, 53)
            c.setStrokeColor(TEAL); c.setLineWidth(2)
            c.line(224, 101, 250, 56); c.line(296, 101, 270, 56)
            c.setFillColor(colors.HexColor("#9AA8B7")); c.setStrokeColor(MUTED); c.rect(42, 35, 436, 18, stroke=1, fill=1)
            c.setFillColor(colors.white); c.rect(253, 35, 14, 18, stroke=0, fill=1)
            c.setFillColor(ACCENT); c.drawCentredString(260, 17, "KERF")
            c.setFillColor(TEAL); c.drawString(321, 76, "ASSIST GAS")
            c.setFillColor(ORANGE); c.drawString(274, 74, "FOCUSED BEAM")
        elif self.kind == "welding":
            round_box(c, 112, 86, 193, 38, colors.white, BLUE, 9)
            c.setFillColor(BLUE); c.drawCentredString(208, 100, "HANDHELD WELDING HEAD")
            c.setFillColor(colors.HexColor("#9AA8B7")); c.setStrokeColor(MUTED); c.rect(52, 36, 416, 19, stroke=1, fill=1)
            c.setStrokeColor(ACCENT); c.setLineWidth(3); c.line(208, 86, 258, 55)
            c.setStrokeColor(ORANGE); c.setFillColor(ORANGE); c.circle(258, 55, 6, stroke=0, fill=1)
            c.setStrokeColor(TEAL); c.setLineWidth(2); c.setDash(4, 3); c.line(294, 82, 270, 59); c.setDash()
            c.setStrokeColor(colors.HexColor("#8F5DB7")); c.setLineWidth(3); c.line(370, 118, 266, 56)
            c.setFillColor(TEAL); c.drawString(302, 106, "SHIELDING GAS")
            c.setFillColor(colors.HexColor("#8F5DB7")); c.drawString(374, 76, "OPTIONAL WIRE")
            c.setFillColor(INK); c.drawString(69, 21, "TEST PIECE / SEAM")
        elif self.kind == "marking":
            for x, label, col in [(22, "FIBER SOURCE", BLUE), (160, "GALVO", ORANGE), (315, "F-THETA", TEAL)]:
                round_box(c, x, 85, 112, 42, colors.white, col, 8)
                c.setFillColor(col); c.drawCentredString(x + 56, 101, label)
            arrow(c, 134, 106, 155, 106, ACCENT); arrow(c, 272, 106, 310, 106, ACCENT)
            c.setFillColor(colors.HexColor("#9AA8B7")); c.setStrokeColor(MUTED); c.rect(300, 34, 180, 20, stroke=1, fill=1)
            c.setStrokeColor(ACCENT); c.setLineWidth(2); c.setDash(5, 4); c.line(366, 85, 344, 55); c.line(383, 85, 442, 55); c.setDash()
            c.setStrokeColor(ORANGE); c.setLineWidth(3); c.line(345, 45, 455, 45)
            c.setFillColor(INK); c.drawCentredString(390, 19, "MARKING FIELD / SCAN PATH")
        elif self.kind == "cleaning":
            round_box(c, 191, 99, 138, 38, colors.white, BLUE, 8)
            c.setFillColor(BLUE); c.drawCentredString(260, 113, "SCANNING CLEANING HEAD")
            c.setFillColor(colors.HexColor("#9AA8B7")); c.setStrokeColor(MUTED); c.rect(43, 38, 434, 22, stroke=1, fill=1)
            c.setFillColor(colors.HexColor("#B57A55")); c.rect(43, 60, 220, 10, stroke=0, fill=1)
            c.setFillColor(GREEN); c.rect(263, 60, 214, 10, stroke=0, fill=1)
            c.setStrokeColor(ACCENT); c.setLineWidth(2); c.setDash(4, 3)
            for x in (223, 244, 266, 287): c.line(x, 99, 260, 70)
            c.setDash(); c.setFillColor(ORANGE)
            for x, y in ((252, 78), (267, 84), (278, 74)): c.circle(x, y, 2.5, stroke=0, fill=1)
            arrow(c, 178, 24, 354, 24, TEAL)
            c.setFillColor(TEAL); c.drawCentredString(260, 9, "CONTROLLED SCAN + FUME EXTRACTION")
        else:
            labels = [(44, "FIBER"), (150, "COLLIMATOR"), (264, "COVER GLASS"), (378, "FOCUS OPTIC"), (440, "NOZZLE")]
            c.setStrokeColor(ACCENT); c.setLineWidth(2); c.setDash(4, 4); c.line(88, 81, 460, 81); c.setDash()
            for x, text in labels:
                col = BLUE if text == "FIBER" else TEAL if text == "COVER GLASS" else ORANGE if text == "FOCUS OPTIC" else MUTED
                round_box(c, x, 67, 74 if text != "COLLIMATOR" else 92, 31, colors.white, col, 6)
                c.setFillColor(col); c.setFont("Helvetica-Bold", 6.5); c.drawCentredString(x + (37 if text != "COLLIMATOR" else 46), 79, text)
            c.setFillColor(colors.HexColor("#9AA8B7")); c.setStrokeColor(MUTED); c.rect(165, 25, 275, 15, stroke=1, fill=1)
            c.setFillColor(INK); c.setFont("Helvetica-Bold", 8); c.drawCentredString(302, 10, "MODEL-SPECIFIC PARTS / NO UNIVERSAL SUBSTITUTION")
        c.restoreState()


def callout(text, label, width=CONTENT_W, fill=SOFT, border=LINE):
    heading = para(label, H3, width - 26)
    body = para(text, CALLOUT, width - 26)
    table = Table([[heading], [body]], colWidths=[width], hAlign="RIGHT")
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), fill),
        ("BOX", (0, 0), (-1, -1), 0.8, border),
        ("LEFTPADDING", (0, 0), (-1, -1), 13), ("RIGHTPADDING", (0, 0), (-1, -1), 13),
        ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
    ]))
    return table


def chapter_story(module, index, source_map):
    source_codes = "، ".join("[" + sid.upper() + "]" for sid in module.get("sourceIds", []) if sid in source_map)
    story = [PageBreak(), para("درس " + persian_digits(index + 1) + " · " + module["level"], SMALL), para(module["title"], H1), para(module["summary"], BODY), para("منابع این فصل: " + source_codes, SMALL), CourseDiagram(module["id"]), Spacer(1, 6)]
    split_at = min(2, max(1, len(module["sections"]) - 1))
    for section in module["sections"][:split_at]:
        story.append(para(section["title"], H2))
        story.append(para(section["body"], BODY))
        for point in section.get("points", []):
            story.append(para("• " + point, BODY))
    story.append(PageBreak())
    for section in module["sections"][split_at:]:
        story.append(para(section["title"], H2))
        story.append(para(section["body"], BODY))
        for point in section.get("points", []):
            story.append(para("• " + point, BODY))
    story.extend([Spacer(1, 5), callout(module["example"]["text"], module["example"]["title"], fill=colors.HexColor("#FFF8E9"), border=colors.HexColor("#E0BB79"))])
    story.append(para("تمرین مرحله‌ای", H2))
    for n, step in enumerate(module.get("steps", []), 1):
        story.append(para(persian_digits(n) + ". " + step, BODY))
    story.append(para("ایمنی و مرز کار اپراتور", H2))
    story.append(callout("\n".join("• " + item for item in module.get("safety", [])), "پیش از اجرا بخوانید", fill=colors.HexColor("#FFF1F1"), border=colors.HexColor("#D7A5A8")))
    story.append(para("پرسش‌ها و پاسخ‌ها", H2))
    for n, item in enumerate(module.get("questions", []), 1):
        story.append(para(persian_digits(n) + ". " + item["q"], H3))
        story.append(para("پاسخ: " + item["a"], BODY))
    story.append(para("واژه‌نامهٔ کوتاه", H2))
    for item in module.get("glossary", []):
        story.append(para(item["term"] + " — " + item["definition"], SMALL))
    return story


def build(course):
    os.makedirs(OUT_DIR, exist_ok=True)
    doc = SimpleDocTemplate(OUT, pagesize=A4, rightMargin=MARGIN_X, leftMargin=MARGIN_X, topMargin=TOP_MARGIN, bottomMargin=BOTTOM_MARGIN, title=course["title"], author="سهند لیزر", subject="آموزش برش، جوش، مارکینگ، تمیزکاری و اجزای لیزر صنعتی", pageCompression=1)
    story = []
    story.append(Spacer(1, 52))
    story.append(para("SAHAND LASER · TECHNICAL LEARNING", SMALL))
    story.append(Spacer(1, 16))
    story.append(para(course["title"], H1))
    story.append(para(course["subtitle"], ParagraphStyle("CoverSub", parent=H2, fontSize=15, leading=26)))
    story.append(Spacer(1, 10))
    story.append(CourseDiagram("foundation", height=180))
    story.append(Spacer(1, 16))
    story.append(para(course["lead"], BODY))
    story.append(Spacer(1, 12))
    story.append(callout(course["notice"], "روش استفاده و محدودهٔ اعتبار", fill=colors.HexColor("#FFF8E9"), border=colors.HexColor("#E0BB79")))
    story.append(Spacer(1, 14))
    story.append(para("نسخهٔ آموزشی " + persian_digits(course["version"]) + " · تاریخ " + jalali_today_str(), SMALL))

    story.append(PageBreak())
    story.append(para("نقشهٔ راه یادگیری", H1))
    story.append(para("درس‌ها را به همین ترتیب بخوانید. در کارگاه، اجرای هر مرحله باید با آموزش حضوری، ارزیابی خطر و دفترچهٔ مدل نصب‌شده همراه باشد.", BODY))
    for i, module in enumerate(course["modules"], 1):
        story.append(para(persian_digits(i) + ". " + module["title"] + " · " + module["level"], H2))
        story.append(para(module["summary"], BODY))
    story.append(para("چهار قاعدهٔ ثابت", H2))
    for point in [
        "نام و مدل را از پلاک بخوانید؛ شکل ظاهری، مشخصات فنی را ثابت نمی‌کند.",
        "مقدار تنظیمات را از دفترچه و برنامهٔ تأییدشدهٔ همان ترکیب سورس، هد و ماده بگیرید.",
        "آزمون را با نمونهٔ کوچک و ثبت نتیجه انجام دهید؛ فقط یک متغیر را هر بار عوض کنید.",
        "در خطر پرتو، برق، آب، گاز یا دود، کار را متوقف و موضوع را به فرد صلاحیت‌دار ارجاع دهید.",
    ]:
        story.append(para("• " + point, BODY))

    source_map = {source["id"]: source for source in course["sources"]}
    for i, module in enumerate(course["modules"]):
        story.extend(chapter_story(module, i, source_map))

    story.append(PageBreak())
    story.append(para("منابع، واژه‌ها و ادامهٔ یادگیری", H1))
    story.append(para("شناسه‌های [S1] تا [S11] داخل متن به این فهرست برمی‌گردند. لینک، در صورت دسترس‌بودن، به سایت ناشر یا PDF مشاهده‌شده می‌رود. پیش از استفادهٔ کاری، آخرین نسخهٔ رسمی و تطبیق مدل را بررسی کنید.", BODY))
    for source in course["sources"]:
        title = "[" + source["id"].upper() + "] " + source["title"]
        story.append(para(title, H3))
        story.append(para(source["publisher"] + " · " + source["locator"], SMALL))
        if source.get("url"):
            host = re.sub(r"^https?://|/.*$", "", source["url"])
            story.append(para("میزبان نسخهٔ برخط: " + host, SMALL))
    story.append(Spacer(1, 10))
    story.append(callout("این جزوه برای آموزش و فهم فرایند است. هر مقدار توان، فشار، دما، دبی، سرعت و فاصله باید از پلاک، دفترچهٔ معتبر همان مدل، جدول تأییدشدهٔ کارگاه و آزمون ماده تأیید شود. در صورت تعارض، دستورالعمل جاری سازنده و الزامات ایمنی کارگاه اولویت دارند.", "یادآوری نهایی", fill=colors.HexColor("#FFF1F1"), border=colors.HexColor("#D7A5A8")))

    doc.build(story, onFirstPage=header_footer, onLaterPages=header_footer)
    return OUT


if __name__ == "__main__":
    course_data = load_course()
    result = build(course_data)
    print(json.dumps({"output": result, "bytes": os.path.getsize(result), "modules": len(course_data["modules"]), "sources": len(course_data["sources"])}, ensure_ascii=False))
