"""The Reasoning Lab, Phase 1 Speed foundation (mental maths): practice bank and checkpoint pool.
Run: python3 scripts/practice/reasoning-lab/speed_foundation.py
Typed answers are computed here from the expressions, so they can't disagree with the questions.
Levels: easy = Core, average = Core+, difficult = Stretch (registry levelNames)."""
import os, sys
from fractions import Fraction
os.environ["BANK_COURSE"] = "reasoning-lab"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, TY, build

IR, CO, MS = "instant-recall", "compensation", "multiplication-shortcuts"
PB, SQ, FP, OO = "percentage-blocks", "squares-ending-5", "fraction-percent", "order-of-operations"
E, A, D = "easy", "average", "difficult"


def num(v):
    v = Fraction(v).limit_denominator(1000)
    assert v.denominator in (1, 2, 4, 8, 10, 100) or v.denominator == 3, v
    f = float(v)
    return str(int(f)) if f == int(f) else f"{f:g}"


def calc(topic, name, level, question, items, explanation):
    """items: (label, value) with value a number (computed in Python from the expression)."""
    return TY(topic, name, level, question, [(lab, [num(v)], "number") for lab, v in items], explanation)


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


pct = lambda p, n: Fraction(p, 100) * n

QS = [
    # ================= Core (easy) =================
    calc(IR, "recall-e", E, "Recall each value. Aim for 3 seconds each.",
         [("16 × 14", 16 * 14), ("21²", 21 ** 2), ("12³", 12 ** 3)],
         "**16 × 14:** split 14 into 10 and 4. 16 × 10 = 160; 16 × 4 = 64; 160 + 64 = **224**.\n**21²:** round number 20, 1 above. 20² = 400; 20 × 1 doubled = 40; 1² = 1; 400 + 40 + 1 = **441**.\n**12³:** 12² = 144, then 144 × 12 = 1440 + 288 = **1728**."),
    calc(CO, "comp-e", E, "Work these out by compensation.",
         [("457 + 298", 457 + 298), ("823 − 399", 823 - 399), ("1340 + 495", 1340 + 495)],
         "**457 + 298:** 298 is 2 below 300. 457 + 300 = 757; we added 2 too many, so 757 − 2 = **755**.\n**823 − 399:** 399 is 1 below 400. 823 − 400 = 423; we took away 1 too many, so 423 + 1 = **424**.\n**1340 + 495:** 495 is 5 below 500. 1340 + 500 = 1840; 1840 − 5 = **1835**."),
    calc(PB, "pct-e", E, "Build each percentage from 10%, 5% and 1%.",
         [("15% of 180", pct(15, 180)), ("35% of 260", pct(35, 260)), ("40% of 75", pct(40, 75))],
         "**15% of 180** = 10% + 5%: 10% = 18, 5% = 9, so 18 + 9 = **27**.\n**35% of 260** = 30% + 5%: 10% = 26, so 30% = 78 and 5% = 13; 78 + 13 = **91**.\n**40% of 75:** 10% = 7.5, so 40% = 4 × 7.5 = **30**."),
    calc(SQ, "fives-e", E, "Square each number using n × (n + 1), then 25.",
         [("35²", 35 ** 2), ("85²", 85 ** 2)],
         "**35²:** cover the 5, leaving 3. 3 × 4 = 12. Write 25 after it: **1225**.\n**85²:** cover the 5, leaving 8. 8 × 9 = 72. Write 25 after it: **7225**."),
    m(FP, "eighth-e", E, "3/8 as a percentage is",
      ("37.5%", "Yes. 1/8 = 12.5%, and 3 × 12.5% = 37.5%."),
      [("38%", "Close, but 3/8 is exactly 37.5%."), ("30%", "30% is 3/10, not 3/8."), ("0.375%", "0.375 is the decimal; as a percentage it's 37.5%.")]),
    m(OO, "bodmas-e", E, "What is 20 − 6 + 4?",
      ("18", "Yes. + and − share a level, so left to right: 14 + 4 = 18."),
      [("10", "That adds 6 + 4 first. Work left to right."), ("30", "Subtract the 6."), ("14", "Don't forget the + 4.")]),
    W(MS, "explain-e", "short", 2, E, "Show how to work out 26 × 19 quickly in your head.",
      "Use 19 = 20 − 1, so 26 × 19 = 26 × 20 − 26.\n26 × 20 = 520, and 520 − 26 = 494."),

    # ================= Core+ (average) =================
    calc(MS, "mult-a", A, "Use a round number and a correction.",
         [("43 × 19", 43 * 19), ("57 × 21", 57 * 21), ("34 × 99", 34 * 99)],
         "**43 × 19:** 19 is 1 less than 20. 43 × 20 = 860; one lot of 43 too many: 860 − 43 = **817**.\n**57 × 21:** 21 is 1 more than 20. 57 × 20 = 1140; add one more lot of 57: 1140 + 57 = **1197**.\n**34 × 99:** 99 is 1 less than 100. 34 × 100 = 3400; 3400 − 34 = **3366**."),
    calc(IR, "recall-a", A, "Recall or bridge to each value.",
         [("27²", 27 ** 2), ("19 × 18", 19 * 18), ("13³", 13 ** 3)],
         "**27²:** round number 30, 3 below. 30² = 900; 30 × 3 doubled = 180; 3² = 9; 900 − 180 + 9 = **729**.\n**19 × 18:** 18 is 2 less than 20. 19 × 20 = 380; two lots of 19 too many (38): 380 − 38 = **342**.\n**13³:** 13² = 169, then 169 × 13 = 1690 + 507 = **2197**."),
    calc(FP, "frac-a", A, "Convert to percentages (type the number only).",
         [("5/8", Fraction(500, 8)), ("4/5", 80), ("3/20", 15)],
         "**5/8:** 1/8 = 12.5%, so 5/8 = 5 × 12.5% = **62.5%**.\n**4/5:** 1/5 = 20%, so 4/5 = 4 × 20% = **80%**.\n**3/20:** 1/20 = 5%, so 3/20 = 3 × 5% = **15%**."),
    calc(OO, "bodmas-a", A, "Evaluate each expression.",
         [("15 − 2 × 4 + 6 ÷ 2", 15 - 2 * 4 + 6 // 2), ("(9 − 5)² ÷ 2 + 3 × 4", (9 - 5) ** 2 // 2 + 3 * 4)],
         "**15 − 2 × 4 + 6 ÷ 2:** × and ÷ first: 2 × 4 = 8, 6 ÷ 2 = 3, giving 15 − 8 + 3. Left to right: 7 + 3 = **10**.\n**(9 − 5)² ÷ 2 + 3 × 4:** bracket 4, power 4² = 16, giving 16 ÷ 2 + 3 × 4. Then 8 + 12 = **20**."),
    m(PB, "pct-a", A, "65% of 220 is",
      ("143", "Yes. 50% + 10% + 5% = 110 + 22 + 11 = 143."),
      [("132", "That's 60%. Add 5% = 11."), ("154", "That's 70%."), ("14.3", "That's 6.5%: check the place value.")]),
    m(CO, "comp-a", A, "Which gives 804 − 296 correctly?",
      ("804 − 300 + 4 = 508", "Yes. Subtracting 300 took 4 too many, so add 4 back."),
      [("804 − 300 − 4 = 500", "The correction goes the other way: you took away too much."),
       ("800 − 296 − 4 = 500", "Rounding 804 down to 800 left out 4, so you'd add 4 back, giving 508."),
       ("804 − 296 = 598", "Check: 598 + 296 = 894, not 804.")]),
    W(PB, "explain-a", "short", 2, A, "Explain two different ways to find 45% of 360, and check they agree.",
      "Way 1: 40% + 5% = 4 × 36 + 18 = 144 + 18 = 162.\nWay 2: 50% − 5% = 180 − 18 = 162. Both give 162."),

    # ================= Stretch (difficult) =================
    calc(SQ, "fives-d", D, "Square each number.",
         [("105²", 105 ** 2), ("6.5²", Fraction(13, 2) ** 2)],
         "**105²:** cover the 5, leaving 10. 10 × 11 = 110. Write 25 after it: **11025**.\n**6.5²:** ignore the .5, leaving 6. 6 × 7 = 42. Write .25 after it: **42.25**."),
    calc(MS, "mult-d", D, "Use (R + k)(R − k) = R² − k².",
         [("48 × 52", 48 * 52), ("97 × 103", 97 * 103)],
         "**48 × 52:** both 2 away from 50. 50² = 2500; 2² = 4; 2500 − 4 = **2496**.\n**97 × 103:** both 3 away from 100. 100² = 10 000; 3² = 9; 10 000 − 9 = **9991**."),
    calc(PB, "pct-d", D, "Find each value. Swapping can help.",
         [("12% of 75", pct(12, 75)), ("8% of 50", pct(8, 50)), ("95% of 340", pct(95, 340))],
         "**12% of 75:** swap to 75% of 12 = three quarters of 12 = **9**.\n**8% of 50:** swap to 50% of 8 = half of 8 = **4**.\n**95% of 340:** 5% of 340 = 17 (half of 34), so 340 − 17 = **323**."),
    calc(OO, "bodmas-d", D, "Evaluate each expression.",
         [("50 ÷ 5 × 2 − 3²", 50 // 5 * 2 - 3 ** 2), ("4 + 18 ÷ (7 − 4) × 2²", 4 + 18 // (7 - 4) * 2 ** 2)],
         "**50 ÷ 5 × 2 − 3²:** power 3² = 9. Left to right: 50 ÷ 5 = 10, 10 × 2 = 20. Then 20 − 9 = **11**.\n**4 + 18 ÷ (7 − 4) × 2²:** bracket 3, power 4, giving 4 + 18 ÷ 3 × 4. Left to right: 18 ÷ 3 = 6, 6 × 4 = 24. Then 4 + 24 = **28**."),
    m(IR, "check-d", D, "A student says 24 × 26 = 614. Which quick check shows it's wrong?",
      ("24 × 26 = 25² − 1 = 624", "Yes. (25 − 1)(25 + 1) = 625 − 1 = 624."),
      [("It should end in 6, since 4 × 6 = 24", "4 × 6 = 24 ends in 4, so the answer ends in 4: 614 passes this test."),
       ("It should be under 600", "24 × 26 is more than 24 × 25 = 600."),
       ("614 is odd", "614 is even; that isn't the problem.")]),
    m(FP, "order-d", D, "Which is largest?",
      ("7/8", "Yes. 7/8 = 87.5%."),
      [("0.85", "0.85 = 85%, less than 87.5%."), ("5/6", "5/6 ≈ 83.3%."), ("86%", "86% is less than 87.5%.")]),
    W(SQ, "explain-d", "short", 3, D, "Prove that every number ending in 5 has a square ending in 25, and say what the digits in front are.",
      "Write the number as 10n + 5, where n is a whole number.\nThen (10n + 5)² = 100n² + 100n + 25 = 100n(n + 1) + 25.\n100n(n + 1) is a multiple of 100, so the last two digits are 25, and the digits in front are n(n + 1)."),
]


def check():
    assert 16 * 14 == 224 and 21 ** 2 == 441 and 12 ** 3 == 1728
    assert 457 + 298 == 755 and 823 - 399 == 424 and 1340 + 495 == 1835
    assert pct(15, 180) == 27 and pct(35, 260) == 91 and pct(40, 75) == 30
    assert 26 * 19 == 494 and pct(45, 360) == 162 and pct(65, 220) == 143 and 804 - 296 == 508
    assert 15 - 2 * 4 + 6 / 2 == 10 and (9 - 5) ** 2 / 2 + 3 * 4 == 20
    assert 50 / 5 * 2 - 9 == 11 and 4 + 18 / 3 * 4 == 28 and 24 * 26 == 624


check()
build("reasoning-lab", "speed-foundation", QS)
