"""Scene figures of measuring instruments for practical-paper reading questions."""
from bank import scene


def fmt(v):
    return f"{v:g}"


def ruler(start, end, cm_from=0, cm_to=10, thing="object"):
    """A ruler with mm marks and an object from `start` to `end` (cm) lying along it."""
    px = 26
    x = lambda cm: 20 + (cm - cm_from) * px
    w = int(x(cm_to) + 20)
    items = [{"poly": [(x(cm_from) - 8, 46), (x(cm_to) + 8, 46), (x(cm_to) + 8, 84), (x(cm_from) - 8, 84)], "closed": True, "fill": "soft"}]
    n = round((cm_to - cm_from) * 10)
    for i in range(n + 1):
        cm = cm_from + i / 10
        ln = 14 if i % 10 == 0 else 9 if i % 5 == 0 else 5
        items.append({"line": [x(cm), 46, x(cm), 46 + ln], "thin": True})
        if i % 10 == 0:
            items.append({"text": fmt(round(cm)), "at": [x(cm), 78], "anchor": "middle"})
    items.append({"poly": [(x(start), 26), (x(end), 26), (x(end), 44), (x(start), 44)], "closed": True, "fill": "hatch"})
    items.append({"line": [x(start), 18, x(start), 46], "dashed": True, "thin": True})
    items.append({"line": [x(end), 18, x(end), 46], "dashed": True, "thin": True})
    items.append({"text": "cm", "at": [x(cm_to) + 4, 98], "anchor": "end"})
    alt = (f"A {thing} lies along a ruler marked in centimetres and millimetres, from {cm_from} cm to {cm_to} cm. "
           f"The left end of the {thing} is at the {fmt(start)} cm mark and the right end is at the {fmt(end)} cm mark.")
    return scene(alt, w, 104, items)


def cylinder(level, lo, hi, minor, major, before=None, thing="water"):
    """A measuring cylinder (cm³) with the liquid's meniscus at `level`. Scale from lo to hi, ticks every `minor`,
    labels every `major`. If `before` is given, a second, dashed line shows the earlier level."""
    top, bottom, left, right = 14, 206, 70, 130
    y = lambda v: bottom - (v - lo) / (hi - lo) * (bottom - top)
    items = [{"poly": [(left, top - 6), (left, bottom + 6), (right, bottom + 6), (right, top - 6)]}]
    yl = y(level)
    items.append({"poly": [(left, bottom + 6), (left, yl - 4), (left + 15, yl - 1), (left + 30, yl), (right - 15, yl - 1), (right, yl - 4), (right, bottom + 6)],
                  "closed": True, "fill": "soft"})
    n = round((hi - lo) / minor)
    for i in range(n + 1):
        v = lo + i * minor
        is_major = abs((v - lo) / major - round((v - lo) / major)) < 1e-6
        items.append({"line": [left, y(v), left + (16 if is_major else 8), y(v)], "thin": True})
        if is_major:
            items.append({"text": fmt(round(v, 6)), "at": [left - 6, y(v) + 4], "anchor": "end"})
    items.append({"text": "cm³", "at": [right + 8, top + 4]})
    alt = (f"A measuring cylinder scaled from {fmt(lo)} to {fmt(hi)} cm³, with a mark every {fmt(minor)} cm³ and numbers every "
           f"{fmt(major)} cm³. The bottom of the {thing}'s meniscus is at {fmt(level)} cm³.")
    if before is not None:
        items.append({"line": [right + 6, y(before), right + 30, y(before)], "dashed": True, "thin": True})
        items.append({"text": "before", "at": [right + 32, y(before) + 4]})
        items.append({"text": "after", "at": [right + 32, yl + 4]})
        items.append({"line": [right + 6, yl, right + 30, yl], "thin": True})
        alt += f" A dashed line marks the earlier level of {fmt(before)} cm³."
    return scene(alt, 200, 220, items)


def newton_meter(reading, hi=5, minor=0.1, major=1):
    """A vertical newton meter scale (0 at the top) with the pointer at `reading` N."""
    top, bottom, x0 = 20, 200, 80
    y = lambda v: top + v / hi * (bottom - top)
    items = [{"poly": [(x0 - 22, top - 10), (x0 + 50, top - 10), (x0 + 50, bottom + 10), (x0 - 22, bottom + 10)], "closed": True, "fill": "soft"}]
    n = round(hi / minor)
    for i in range(n + 1):
        v = i * minor
        is_major = abs(v / major - round(v / major)) < 1e-6
        half = abs(v / (major / 2) - round(v / (major / 2))) < 1e-6
        items.append({"line": [x0, y(v), x0 + (16 if is_major else 11 if half else 6), y(v)], "thin": True})
        if is_major:
            items.append({"text": fmt(round(v)), "at": [x0 - 6, y(v) + 4], "anchor": "end"})
    # A thin pointer line across the scale (an arrowhead would hide the marks being read).
    items.append({"line": [x0 - 2, y(reading), x0 + 48, y(reading)], "accent": True})
    items.append({"text": "N", "at": [x0 - 6, top - 14], "anchor": "end"})
    alt = (f"A newton meter scale from 0 to {fmt(hi)} N, with small marks every {fmt(minor)} N and numbers every {fmt(major)} N. "
           f"The pointer is at {fmt(reading)} N.")
    return scene(alt, 160, 220, items)


def stopwatch(display, note="s"):
    """A digital stopwatch showing `display`, e.g. "00:15.84" (minutes:seconds)."""
    # A small viewBox, so the digits are drawn large.
    items = [{"poly": [(6, 4), (114, 4), (114, 42), (6, 42)], "closed": True, "fill": "soft"},
             {"text": display, "at": [60, 26], "anchor": "middle"},
             {"text": "min : s", "at": [60, 39], "anchor": "middle"}]
    return scene(f"A digital stopwatch display reading {display} (minutes : seconds).", 120, 46, items)


def metre_pointer(reading, lo, hi):
    """A vertical metre rule (cm, mm marks) between lo and hi with a pointer at `reading` cm (numbers increase downwards)."""
    top, bottom, x0 = 16, 204, 110
    y = lambda v: top + (v - lo) / (hi - lo) * (bottom - top)
    items = [{"poly": [(x0, top - 8), (x0 + 40, top - 8), (x0 + 40, bottom + 8), (x0, bottom + 8)], "closed": True, "fill": "soft"}]
    n = round((hi - lo) * 10)
    for i in range(n + 1):
        v = lo + i / 10
        ln = 14 if i % 10 == 0 else 9 if i % 5 == 0 else 5
        items.append({"line": [x0, y(v), x0 + ln, y(v)], "thin": True})
        if i % 10 == 0:
            items.append({"text": fmt(round(v)), "at": [x0 + 18, y(v) + 4]})
    items.append({"line": [40, y(reading), x0 + 16, y(reading)], "accent": True})
    items.append({"text": "pointer", "at": [40, y(reading) - 6]})
    items.append({"text": "cm", "at": [x0 + 18, top - 10]})
    alt = (f"Part of a vertical metre rule from {fmt(lo)} cm to {fmt(hi)} cm, marked in millimetres, with numbers increasing downwards. "
           f"A pointer on the spring points to {fmt(reading)} cm.")
    return scene(alt, 200, 216, items)


def thermometer(reading, lo, hi, minor=1, major=10):
    """A vertical thermometer (°C) scaled from lo to hi, with the liquid column up to `reading`."""
    top, bottom, x0 = 16, 196, 90
    y = lambda v: bottom - (v - lo) / (hi - lo) * (bottom - top)
    items = [{"poly": [(x0 - 8, top - 10), (x0 + 8, top - 10), (x0 + 8, bottom + 6), (x0 - 8, bottom + 6)], "closed": True},
             {"circle": [x0, bottom + 16, 12], "fill": "solid"},
             {"poly": [(x0 - 3, bottom + 6), (x0 - 3, y(reading)), (x0 + 3, y(reading)), (x0 + 3, bottom + 6)], "closed": True, "fill": "soft", "accent": True}]
    n = round((hi - lo) / minor)
    for i in range(n + 1):
        v = lo + i * minor
        is_major = abs((v - lo) / major - round((v - lo) / major)) < 1e-6
        half = abs((v - lo) / (major / 2) - round((v - lo) / (major / 2))) < 1e-6
        items.append({"line": [x0 + 8, y(v), x0 + 8 + (14 if is_major else 10 if half else 6), y(v)], "thin": True})
        if is_major:
            items.append({"text": fmt(round(v, 6)), "at": [x0 + 26, y(v) + 4]})
    items.append({"text": "°C", "at": [x0 + 26, top - 8]})
    alt = (f"A thermometer scaled from {fmt(lo)} °C to {fmt(hi)} °C, with a mark every {fmt(minor)} °C and numbers every "
           f"{fmt(major)} °C. The top of the liquid column is at {fmt(reading)} °C.")
    return scene(alt, 180, 226, items)


def gas_syringe(volume, hi=100, minor=2, major=10):
    """A horizontal gas syringe (cm³) from 0 to hi with the plunger at `volume`."""
    left, right, y0 = 30, 290, 50
    x = lambda v: left + v / hi * (right - left)
    items = [{"poly": [(left, y0 - 16), (right + 8, y0 - 16), (right + 8, y0 + 16), (left, y0 + 16)], "closed": True},
             {"line": [left - 24, y0, left, y0]},
             {"poly": [(x(volume), y0 - 14), (x(volume) + 6, y0 - 14), (x(volume) + 6, y0 + 14), (x(volume), y0 + 14)], "closed": True, "fill": "hatch"},
             {"line": [x(volume) + 6, y0, right + 40, y0]}]
    n = round(hi / minor)
    for i in range(n + 1):
        v = i * minor
        is_major = abs(v / major - round(v / major)) < 1e-6
        items.append({"line": [x(v), y0 + 16, x(v), y0 + 16 + (10 if is_major else 5)], "thin": True})
        if is_major:
            items.append({"text": fmt(round(v)), "at": [x(v), y0 + 40], "anchor": "middle"})
    items.append({"text": "cm³", "at": [right + 10, y0 + 40]})
    alt = (f"A gas syringe scaled from 0 to {fmt(hi)} cm³, with a mark every {fmt(minor)} cm³ and numbers every {fmt(major)} cm³. "
           f"The front edge of the plunger is at {fmt(volume)} cm³.")
    return scene(alt, 340, 100, items)
