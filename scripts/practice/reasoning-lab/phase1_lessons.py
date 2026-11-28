"""Writes The Reasoning Lab Phase 1 topic files in the notes → try → timed practice layout."""
import json, re, sys
OUT = __import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "../../../src/courses/reasoning-lab/chapters/speed-foundation/")
J = lambda v: json.dumps(v, ensure_ascii=False, indent=2)

def mcq(tid, name, q, right, wrongs):
    return {"kind": "mcq", "id": f"{tid}.{name}", "question": q,
            "options": [{"text": right[0], "correct": True, "feedback": right[1]}] + [{"text": t, "feedback": f} for t, f in wrongs]}

def typed(tid, name, q, fields, expl):
    return {"kind": "typed", "id": f"{tid}.{name}", "question": q,
            "fields": [{"label": l, "answers": [a], "format": "number"} for l, a in fields], "explanation": expl}

def topic(var, tid, title, summary, minutes, sections, tries, drill, timed, cheat):
    screens = [{"type": "notes", "sections": sections}]
    if tries:
        screens.append({"type": "part", "title": "Try it", "intro": f"{len(tries)} questions on this method. Each one explains itself after you answer."})
        screens += [{"type": "try", "question": t} for t in tries]
    if drill:
        screens.append({"type": "part", "title": "Practise against the clock",
                        "intro": "Warm up with the drill (slow answers come back until they're quick), then try a timed set."})
    elif timed:
        screens.append({"type": "part", "title": "The timed set", "intro": "Start when you're ready. The clock runs until you finish or time is up."})
    if drill: screens.append({"type": "visual", "visual": drill, "caption": "Warm-up drill: one question at a time, with the quick route for any you miss. Hide the clock if it makes you tense."})
    if timed: screens.append({"type": "visual", "visual": timed, "caption": "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."})
    screens.append({"type": "cheatsheet", **cheat})
    body = J({"id": tid, "title": title, "summary": summary, "minutes": minutes, "screens": screens})
    body = re.sub(r'^(\s*)"([A-Za-z]+)":', r"\1\2:", body, flags=re.M)
    body = body.rstrip()[:-1].rstrip() + ",\n}"  # trailing comma, so the bank can append practice: [...]
    src = f'import type {{ Topic }} from "../../schema";\n\nexport const {var}: Topic = {body};\n'
    open(OUT + tid + ".ts", "w").write(src)

S = lambda heading, text, tone=None: {"heading": heading, "text": text, **({"tone": tone} if tone else {})}

# ---------------------------------------------------------------- How the Lab works
T = "how-the-lab-works"
topic("howTheLabWorks", T, "How the Lab works", "Seventeen phases, each ending in a checkpoint. Read the method, try it, then practise against the clock.", 6, [
  S("What this course trains", "Most students preparing for science and aptitude exams collect more formulas and still freeze when a question looks unfamiliar. The Lab trains what actually helps: **fast, reliable arithmetic and algebra**, **reasoning with patterns, words and data**, and the quieter skills of **reading a question exactly**, **checking your own work** and **knowing what to do when stuck**.\nThese skills are layers: each one needs the one below it. So the course is built as **17 phases**, each resting on the ones before."),
  S("How each topic works", "Take this topic on compensation as the example.\n1. **Read** the explanation, the method and the tips. *For example:* you read that 563 + 299 is easier as 563 + 300, then take 1 off.\n2. **Study** the worked examples, which show the thinking. *For example:* 2486 + 1997 → 2486 + 2000 = 4486 → 4486 − 3 = 4483, with the reason for each step.\n3. **Try** three questions; each explains itself. *For example:* you type 945 for 648 + 297 and see the route 648 + 300 − 3.\n4. **Practise against the clock.** *For example:* a drill of sums like 457 + 298, then a timed set of 10 sums in 90 seconds.\nEach phase ends with a **checkpoint**. *For example:* Phase 1's is 14 mixed mental-maths questions in 7 minutes, pass mark 11."),
  S("Checkpoints and flags", "- **You move on when you pass the checkpoint, however long it takes.** *For example:* Asha passes Phase 1 in five days; Ravi needs three weeks. Both are doing it right.\n- **The pass mark is below 100% on purpose.** *For example:* Phase 1's timed checkpoint passes at 11 out of 14, so a couple of slips don't hold you back.\n- **Close but not quite? Move on, but flag the phase.** *For example:* you score 10 out of 14. Start Phase 2, and redo the Phase 1 timed set once a week until you pass it comfortably. A shaky early phase quietly resurfaces later.\n- **Slower is not behind.** Never compare your pace with anyone else's.", "tip"),
  S("Pacing", "- **One or two topics per session of 20–30 minutes.** *For example:* Monday after school, read \"Compensation\" and do its drill; Wednesday, \"Multiplication shortcuts\". A phase is about a week of short sessions like this.\n- **Core first, Stretch if there's time.** *For example:* on a tired evening, do only the Core practice questions, and leave the Stretch ones for the weekend.\n- **If a worked example doesn't click, try the questions first, then reread it.** *For example:* the 19² bridge may look odd until you've tried 21² yourself; then the example makes sense."),
  S("Before you start", "Check that you can already do these (slowly is fine):\n- **Add, subtract, multiply and divide whole numbers.** *For example:* 156 ÷ 12 = 13, or 47 × 6 = 282, on paper.\n- **Say what a fraction and a percentage mean.** *For example:* 3/4 of a pizza is 3 of its 4 equal slices; 50% off means half the price.\n- **Follow a word problem with several steps**, even if you can't solve it yet. *For example:* \"A pen costs ₹12 and a notebook ₹30. How much for 3 pens and 2 notebooks?\"\n- **Focus on one problem for 10–15 minutes.**\nIf two or more of these feel shaky, build them with your school work first, then come back.", "mistake"),
  S("The Curiosity Track", "Alongside every phase, with no checkpoint: every week or two, chase one question you genuinely wonder about, such as *why does dividing by a fraction mean flipping it?*, using only what you already know. Write down the question, the path you took (dead ends too) and what you found. \"I got this far and couldn't go further\" is real progress.", "tip"),
], [
  mcq(T, "close", "You score just under the pass mark on a checkpoint. What should you do?",
      ("Move on, flag the phase, and revisit it weekly until it's solid", "Yes. Close is allowed through, but the phase stays on your list."),
      [("Stop until you score 100%", "The pass mark is below 100% on purpose."), ("Move on and forget it", "A weak phase resurfaces later. Flag it.")]),
  mcq(T, "core", "Which practice questions does the checkpoint test?",
      ("Core", "Yes. Stretch questions are optional extra practice."),
      [("Stretch", "Stretch is extra; the checkpoint tests Core."), ("Questions from later phases", "A checkpoint tests its own phase.")]),
  mcq(T, "pace", "A friend who started with you is two phases ahead. What does that mean for you?",
      ("Nothing: you're on track if you're passing checkpoints and improving", "Right. There's no calendar here."),
      [("Skip a phase to catch up", "Skipping leaves a gap that later phases expose."), ("This course isn't for you", "Slower is not behind.")]),
], None, None, {"definitions": [{"term": "Checkpoint", "meaning": "The test at the end of a phase. Pass it to move on."}, {"term": "Flagged phase", "meaning": "Passed narrowly; revisit weekly until solid."}],
  "points": ["Read → worked examples → try → drill → timed set.", "20–30 minute sessions; Core first, Stretch if there's time.", "Curiosity Track: one question every week or two, written up."]})

# ---------------------------------------------------------------- Instant recall
T = "instant-recall"
topic("instantRecall", T, "Instant recall: tables, squares and cubes", "Some facts should come back like 2 + 2 = 4: tables to 20 × 20, squares to 30², cubes to 15³.", 12, [
  S("The idea", "Every later skill assumes basic number facts take **no conscious thought**. If you have to stop and work out 17 × 6 in the middle of an algebra problem, the working pushes the plan out of your head.\nThere are two ways to get 17 × 17: **calculate** it (several steps, a few seconds) or **recall** it (a memory lookup, instant). Under time pressure, that difference decides whether you finish.\nTargets: **tables to 20 × 20**, **squares to 30²**, **cubes to 15³**, each in about **3 seconds**."),
  S("How to build it", "1. **Learn the facts in small groups.** *For example:* this week, just the squares 11² to 15²: 121, 144, 169, 196, 225. Next week, 16² to 20².\n2. **While a fact isn't instant, use a bridge**: a route through a number you already know. *For example:* you don't know 19² yet, but you know 20² = 400, so 19² = 400 − 40 + 1 = 361 (the trick is explained below).\n3. **Say the answer each time you use the bridge.** *For example:* after working it out, say \"nineteen squared is three hundred and sixty-one\" out loud, the way you'd repeat a new friend's phone number.\n4. **Drill until the answer arrives before the bridge does.** *For example:* after a week of drills, you see 19² and \"361\" comes to mind before you've even thought of 20². The bridge has done its job."),
  S("Trick: squares near a round number", "Use this when the number is close to a multiple of 10 (19, 21, 29, 31, 38, 41…).\n1. Find the nearest **round number** and **how far** your number is from it (the distance).\n2. **Square the round number.**\n3. **Round number × distance**, then **double** it.\n4. **Square the distance.**\n5. Combine: if your number is **below** the round number, **subtract** step 3; if it's **above**, **add** step 3. Always **add** step 4.\n**Example: 19².** Round number 20; 19 is 1 below.\n- Step 2: 20² = 400\n- Step 3: 20 × 1 = 20, doubled = 40\n- Step 4: 1² = 1\n- Step 5: below, so 400 − 40 + 1 = **361**\n**Example: 31².** Round number 30; 31 is 1 above.\n- Step 2: 30² = 900\n- Step 3: 30 × 1 = 30, doubled = 60\n- Step 4: 1² = 1\n- Step 5: above, so 900 + 60 + 1 = **961**\nWhy it works: (a + b)² = a² + 2ab + b² and (a − b)² = a² − 2ab + b². Steps 2, 3 and 4 are the three parts.", "tip"),
  S("Trick: squares near 50", "This is the same trick with 50 as the round number. It's extra quick because 50² = 2500 and doubling 50 gives 100.\n1. Start from **2500**.\n2. Find the distance from 50 and multiply it by **100**.\n3. **Add** that if your number is above 50, **subtract** it if below.\n4. **Add** the distance squared.\n**Example: 48².** 48 is 2 below 50.\n- 2 × 100 = 200, and 48 is below, so 2500 − 200 = 2300\n- Distance squared: 2² = 4, so 2300 + 4 = **2304**\n**Example: 53².** 53 is 3 above 50.\n- 3 × 100 = 300, and 53 is above, so 2500 + 300 = 2800\n- Distance squared: 3² = 9, so 2800 + 9 = **2809**", "tip"),
  S("Trick: two numbers either side of a round middle", "Use this when the two numbers are the **same distance** from a **round** number in the middle, such as 20, 50 or 100. (19 and 21 are both 1 away from 20.)\n1. Find the **middle number** (halfway between them).\n2. Find the **distance** from the middle to either number.\n3. Answer = **middle² − distance²**.\n**Example: 19 × 21.** Middle 20, distance 1.\n- Step 1: middle squared: 20² = 400\n- Step 2: distance squared: 1² = 1\n- Step 3: 400 − 1 = **399**\n**Example: 48 × 52.** Middle 50, distance 2.\n- Step 1: middle squared: 50² = 2500\n- Step 2: distance squared: 2² = 4\n- Step 3: 2500 − 4 = **2496**\nWhy it works: (m + k)(m − k) = m² − k². You'll prove it in Phase 2.", "tip"),
  S("Which route? Pick the easier one", "There's often more than one way, and the best route is the one that's easiest **for these numbers**.\n**16 × 14:** the middle, 15, isn't round, so splitting is just as quick:\n- Step 1: split 14 into 10 and 4\n- Step 2: 16 × 10 = 160\n- Step 3: 16 × 4 = 64\n- Step 4: 160 + 64 = **224**\n**37 × 43:** splitting gives 37 × 40 + 37 × 3 = 1480 + 111, two awkward steps. The middle, 40, is round, so: 40² − 3² = 1600 − 9 = **1591**.\nA quick test: **is the middle a round number?** If yes, use the middle trick. If not, split.", "tip"),
  S("Trick: teen times tables and cubes", "**Teen tables:** split the teen number into 10 and the rest, multiply each part, then add.\n- 17 × 8 = (10 × 8) + (7 × 8) = 80 + 56 = **136**\n- 13 × 7 = 70 + 21 = **91**\n**Cubes:** square the number first (a fact you should know), then multiply by the number once more.\n- 13³: 13² = 169, then 169 × 13 = (169 × 10) + (169 × 3) = 1690 + 507 = **2197**", "tip"),
  S("Learn these by heart", "Squares: 11² = 121, 12² = 144, 13² = 169, 14² = 196, 15² = 225, 16² = 256, 17² = 289, 18² = 324, 19² = 361, 21² = 441, 22² = 484, 23² = 529, 24² = 576, 25² = 625, 26² = 676, 27² = 729, 28² = 784, 29² = 841.\nCubes: 6³ = 216, 7³ = 343, 8³ = 512, 9³ = 729, 11³ = 1331, 12³ = 1728, 13³ = 2197, 14³ = 2744, 15³ = 3375."),
  S("Traps", "- **Dropping the middle term:** 24² is not 400 + 16. It's 400 + 2 × 20 × 4 + 16 = 576.\n- **Squares versus doubles:** 15² = 225, not 30.\n- **Stopping at the bridge:** if you always need the bridge, the fact isn't learned yet. Keep drilling.", "mistake"),
  S("26²", "Via 25 (you know 625): 26² = (25 + 1)² = 625 + 50 + 1 = **676**.\nCheck via 30: (30 − 4)² = 900 − 240 + 16 = 676. Two routes agree, so it's right.", "example"),
  S("14³", "Square first: 14² = 196.\nThen 196 × 14 = 196 × 10 + 196 × 4 = 1960 + 784 = **2744**.\nSize check: 14³ is between 10³ = 1000 and 15³ = 3375. ✓", "example"),
], [
  typed(T, "try-squares", "Recall or bridge to each value.", [("19²", "361"), ("23²", "529"), ("12³", "1728")],
        "**19²** (round number 20; 19 is 1 below):\nStep 1: 20² = 400\nStep 2: 20 × 1 = 20, doubled = 40\nStep 3: 1² = 1\nStep 4: below, so 400 − 40 + 1 = **361**\n\n**23²** (round number 20; 23 is 3 above):\nStep 1: 20² = 400\nStep 2: 20 × 3 = 60, doubled = 120\nStep 3: 3² = 9\nStep 4: above, so 400 + 120 + 9 = **529**\n\n**12³** (square first, then multiply once more):\nStep 1: 12² = 144\nStep 2: 144 × 12 = 1440 + 288 = **1728**"),
  mcq(T, "try-trap", "A student writes 24² = 416 (\"20² + 4²\"). What's the right value?",
      ("576", "Yes. The middle term 2 × 20 × 4 = 160 was missing: 400 + 160 + 16."),
      [("416", "That leaves out the middle term."), ("496", "Check the middle term: 2 × 20 × 4 = 160."), ("480", "That's 24 × 20.")]),
  typed(T, "try-products", "Both pairs sit either side of a round middle. Use the trick: find the middle, square it, then take away the distance squared.", [("19 × 21", "399"), ("23 × 17", "391")],
        "**19 × 21:** 19 and 21 are both 1 away from 20.\nStep 1: the middle is 20, and the distance is 1\nStep 2: square the middle: 20² = 400\nStep 3: square the distance: 1² = 1\nStep 4: take it away: 400 − 1 = **399**\n\n**23 × 17:** 23 and 17 are both 3 away from 20.\nStep 1: the middle is 20, and the distance is 3\nStep 2: square the middle: 20² = 400\nStep 3: square the distance: 3² = 9\nStep 4: take it away: 400 − 9 = **391**"),
], "drill-recall", "timed-recall", {"formulas": [{"tex": "(a \\pm b)^2 = a^2 \\pm 2ab + b^2", "note": "Bridge through a round number."}, {"tex": "(m + k)(m - k) = m^2 - k^2", "note": "19 × 21 = 20² − 1 = 399, when the middle is round."}],
  "points": ["Targets: tables to 20 × 20, squares to 30², cubes to 15³, about 3 s each.", "A bridge is a stepping stone; drill until you skip it.", "More than one route? Use the easier one: middle trick if the middle is round (19 × 21), splitting if not (16 × 14 = 160 + 64)."], "mistakes": ["Don't drop the 2ab term."]})

# ---------------------------------------------------------------- Compensation
T = "compensation"
topic("compensation", T, "Adding and subtracting by compensation", "Round one number to a friendly one, do the easy sum, then undo the rounding.", 10, [
  S("The idea", "Numbers like 298, 497 or 1996 are awkward to add digit by digit, but they sit right next to friendly numbers: 300, 500, 2000. Add or subtract the **friendly number** instead (nearly instant), then **undo the rounding** with a tiny correction.\nOne easy sum plus one small fix is faster and safer than carrying digits in your head."),
  S("Method", "**See it first: 745 − 398 = 745 − 400 + 2 = 347.** Here's how that works, step by step.\n1. **Pick the number closest to a round value.** *Here:* 398 is very close to 400.\n2. **Replace it with the round number and do the easy sum.** *Here:* 745 − 400 = 345.\n3. **Ask: did rounding make my answer too big or too small?** *Here:* we took away 400 instead of 398, so we took away 2 too many. The answer is 2 too small.\n4. **Correct by the difference in that direction.** *Here:* 345 + 2 = **347**.\nLike paying for a ₹398 item with ₹400: you get ₹2 back."),
  S("Trick: adding a number just below a round number", "1. Spot the number that's just below a round number (299 is just below 300).\n2. Write down **how much below** it is (299 is 1 below 300).\n3. Add the **round number** instead.\n4. You added a little **too much**, so **take that amount off**.\n**Example: 563 + 299.**\n- 299 is 1 below 300\n- 563 + 300 = 863\n- We added 1 too many, so 863 − 1 = **862**\n**Example: 1340 + 495.** 495 is 5 below 500: 1340 + 500 = 1840, then 1840 − 5 = **1835**.", "tip"),
  S("Trick: subtracting a number just below a round number", "1. Spot the number that's just below a round number (398 is 2 below 400).\n2. **Subtract the round number** instead.\n3. You took away a little **too much**, so **add that amount back**.\n**Example: 745 − 398.**\n- 398 is 2 below 400\n- 745 − 400 = 345\n- We took away 2 too many, so 345 + 2 = **347**\n**Check by adding back:** 347 + 398 should give 745. It does.\nThe question to ask every time: **did my round number make the answer too big or too small?**", "tip"),
  S("Trick: several awkward numbers", "Round all of them, add the round numbers, then make **one** correction for the total amount you rounded by.\n**Example: 1998 + 2997 + 3996.**\n- Rounded: 2000 + 3000 + 4000 = 9000\n- Each was below its round number by 2, 3 and 4: 2 + 3 + 4 = 9 in total\n- We added 9 too many: 9000 − 9 = **8991**\nMoney works the same way: ₹4.95 is ₹5 minus 5 paise, so three items at ₹4.95 cost ₹15 − 15 paise = **₹14.85**.", "tip"),
  S("Traps", "- **Correcting the wrong way when subtracting:** 1250 − 997 is 250 **+** 3 = 253, not 250 − 3.\n- **Rounding to a number that isn't easier:** rounding 457 to 460 doesn't help; round the other number.\n- **Rounding both numbers in a subtraction** and forgetting one correction: correct each change you made.", "mistake"),
  S("2486 + 1997", "1997 is 3 below 2000. 2486 + 2000 = 4486. That's 3 too big, so 4486 − 3 = **4483**.", "example"),
  S("5003 − 2996", "2996 is 4 below 3000. 5003 − 3000 = 2003. Taking 3000 took 4 too many, so 2003 + 4 = **2007**.\nCheck: 2007 + 2996 = 5003. ✓", "example"),
], [
  typed(T, "try-sums", "Work these out by compensation.", [("648 + 297", "945"), ("932 − 496", "436"), ("3475 + 999", "4474")],
        "**648 + 297:** 297 is 3 below 300.\n648 + 300 = 948. We added 3 too many, so 948 − 3 = **945**.\n\n**932 − 496:** 496 is 4 below 500.\n932 − 500 = 432. We took away 4 too many, so 432 + 4 = **436**.\n\n**3475 + 999:** 999 is 1 below 1000.\n3475 + 1000 = 4475. We added 1 too many, so 4475 − 1 = **4474**."),
  mcq(T, "try-direction", "Which sets up 817 − 389 correctly?",
      ("817 − 400, then add 11", "Yes. 417 + 11 = 428."),
      [("817 − 400, then subtract 11", "Subtracting 400 took 11 too many: add it back."), ("817 − 300, then add 89", "That would need subtracting 89 more."), ("800 − 389, then subtract 17", "Rounding 817 down left out 17: add it back.")]),
  typed(T, "try-three", "Add 1998 + 2997 + 3996 by rounding all three.", [("Total", "8991")],
        "Step 1: round each number up: 1998 → 2000, 2997 → 3000, 3996 → 4000.\nStep 2: add the round numbers: 2000 + 3000 + 4000 = 9000.\nStep 3: how much did we round up in total? 2 + 3 + 4 = 9.\nStep 4: we added 9 too many, so 9000 − 9 = **8991**."),
], "drill-compensation", "timed-compensation", {"formulas": [{"tex": "a + (R - k) = (a + R) - k", "note": "Adding a number k below a round number R."}, {"tex": "a - (R - k) = (a - R) + k", "note": "Subtracting it: add k back."}],
  "points": ["Ask: did rounding make my answer too big or too small?", "Check a subtraction by adding back."], "mistakes": ["Don't correct the wrong way: 1250 − 997 = 250 + 3."]})

# ---------------------------------------------------------------- Multiplication shortcuts
T = "multiplication-shortcuts"
topic("multiplicationShortcuts", T, "Multiplication shortcuts", "Split an awkward multiplication into a round-number product and a small correction.", 12, [
  S("The idea", "Multiplying by 10, 20, 50 or 100 is nearly instant. So turn an awkward multiplier into a **round number plus or minus a little**, multiply by each part and combine. This is the distributive law: a × (R ± k) = aR ± ak.\n34 × 19 = 34 × (20 − 1) = 680 − 34 = **646**."),
  S("Method", "**See it first: 34 notebooks at ₹19 each cost 34 × 20 − 34 = 680 − 34 = ₹646.** Here's how that works, step by step.\n1. **Find the factor closest to a round number.** *Here:* 19 is close to 20.\n2. **Multiply the other factor by the round number.** *Here:* 34 × 20 = 680 (34 × 2 = 68, then add a zero).\n3. **Correct by the other factor × the difference.** *Here:* 19 is 1 less than 20, so we've counted one notebook's worth too much for each of the 34: take off 34 × 1 = 34. 680 − 34 = **646**.\n4. **Check the size.** *Here:* 646 is just under 680, which makes sense because ₹19 is just under ₹20."),
  S("Trick: × 9, × 99, × 19, × 21", "1. Notice the multiplier is just below or above a round number (99 is 1 below 100; 21 is 1 above 20).\n2. Multiply by the **round number** (just add zeros, or double then add a zero).\n3. Correct by **one lot of the other number** for each unit you were off: subtract if you rounded up, add if you rounded down.\n**Example: 58 × 99.**\n- 58 × 100 = 5800\n- 99 is 1 below 100, so we have one lot of 58 too many\n- 5800 − 58 = **5742**\n**Example: 43 × 21.**\n- 43 × 20 = 860\n- 21 is 1 above 20, so we need one more lot of 43\n- 860 + 43 = **903**", "tip"),
  S("Trick: × 11", "Multiplying by 11 means ten lots plus one more lot.\n1. Multiply by 10 (add a zero).\n2. Add the number once more.\n**Example: 46 × 11.** 460 + 46 = **506**.\n**Shortcut for two-digit numbers:** write the two digits apart and put their **sum** in the middle.\n- 52 × 11: the digits are 5 and 2, and 5 + 2 = 7. Put 7 in the middle: **572**\n- 46 × 11: the digits are 4 and 6, and 4 + 6 = 10. Put the 0 in the middle and carry the 1 onto the 4: **506**", "tip"),
  S("Trick: × 5 and × 25", "**× 5:** 5 is half of 10, so **halve the number, then multiply by 10**.\n- 68 × 5: half of 68 is 34; 34 × 10 = **340**\n**× 25:** 25 is a quarter of 100, so **divide by 4, then multiply by 100**.\n- 36 × 25: 36 ÷ 4 = 9; 9 × 100 = **900**\n- 44 × 25: 44 ÷ 4 = 11; 11 × 100 = **1100**", "tip"),
  S("Trick: double one, halve the other", "If one factor is even, halve it and double the other. The product doesn't change (2 × ½ = 1), but the numbers often become friendlier.\n**Example: 16 × 35.**\n- Halve 16 → 8; double 35 → 70\n- 8 × 70 = **560**\n**Example: 18 × 45.** Halve 18 → 9; double 45 → 90; 9 × 90 = **810**.\nYou can repeat it: 125 × 32 → 250 × 16 → 500 × 8 → **4000**.", "tip"),
  S("Trick: either side of a middle", "When the two numbers are the same distance from a round middle, answer = **middle² − distance²**.\n**Example: 47 × 53.** Middle 50, distance 3: 2500 − 9 = **2491**.\n**Example: 98 × 102.** Middle 100, distance 2: 10 000 − 4 = **9996**.", "tip"),
  S("Traps", "- **Correcting by 1:** 27 × 31 is 810 + **27**, not 810 + 1.\n- **Correcting the wrong way:** × 19 is × 20 minus one lot; × 21 is × 20 plus one lot.\n- **Skipping the size check:** 43 × 21 must be a little over 43 × 20 = 860.", "mistake"),
  S("49 × 23", "49 is near 50: 50 × 23 = 1150. One lot too many, so 1150 − 23 = **1127**.", "example"),
  S("36 × 51", "51 = 50 + 1. 36 × 50 = half of 3600 = 1800. Add one lot: 1800 + 36 = **1836**.", "example"),
], [
  typed(T, "try-products", "Use a round number and a correction.", [("43 × 21", "903"), ("67 × 99", "6633"), ("38 × 49", "1862")],
        "**43 × 21:** 21 is 1 more than 20.\n43 × 20 = 860. We need one more lot of 43: 860 + 43 = **903**.\n\n**67 × 99:** 99 is 1 less than 100.\n67 × 100 = 6700. That's one lot of 67 too many: 6700 − 67 = **6633**.\n\n**38 × 49:** 49 is 1 less than 50.\n38 × 50 = 1900 (half of 3800). One lot of 38 too many: 1900 − 38 = **1862**."),
  mcq(T, "try-middle", "What is 62 × 58?",
      ("3596", "Yes. (60 + 2)(60 − 2) = 3600 − 4."),
      [("3604", "It's 3600 − 4."), ("3600", "Subtract 2² = 4."), ("3480", "That's 60 × 58.")]),
  typed(T, "try-tricks", "Use the tricks from the notes: × 25 means divide by 4, then × 100; for the second, halve one number and double the other.", [("44 × 25", "1100"), ("18 × 45", "810")],
        "**44 × 25:** 25 is a quarter of 100.\nStep 1: 44 ÷ 4 = 11\nStep 2: 11 × 100 = **1100**\n\n**18 × 45:** halve one number, double the other.\nStep 1: half of 18 is 9; double 45 is 90\nStep 2: 9 × 90 = **810**"),
], "drill-multiply", "timed-multiply", {"formulas": [{"tex": "a(R \\pm k) = aR \\pm ak", "note": "34 × 19 = 680 − 34."}, {"tex": "(R + k)(R - k) = R^2 - k^2", "note": "47 × 53 = 2500 − 9."}],
  "points": ["× 99: × 100 minus one lot. × 11: ten lots plus one.", "× 5: halve then × 10; × 25: quarter then × 100.", "Double one factor, halve the other."], "mistakes": ["Don't correct by 1: correct by a whole lot of the other number."]})

# ---------------------------------------------------------------- Percentages
T = "percentage-blocks"
topic("percentageBlocks", T, "Building any percentage", "Make any percentage from 10%, 5%, 1%, 50% and 25%. No decimal multiplication.", 10, [
  S("The idea", "Multiplying by 0.35 in your head is slow and error-prone. Instead, find a few **building blocks**, each one division, and combine them.\n- **10%**: divide by 10. **1%**: divide by 100.\n- **50%**: halve. **25%**: halve again. **5%**: half of 10%.\n35% of 640: 10% = 64, so 30% = 192; 5% = 32; total **224**."),
  S("Method", "**See it first: 35% of ₹640 = 30% + 5% = 192 + 32 = ₹224.** Here's how that works, step by step.\n1. **Find 10% of the amount.** *Here:* 10% of 640 = 64 (divide by 10).\n2. **Write the percentage as blocks.** *Here:* 35% = 30% + 5%.\n3. **Work out each block and add them.** *Here:* 30% = 3 × 64 = 192; 5% = half of 64 = 32. Total: 192 + 32 = **₹224 off**.\n4. **Sanity check.** *Here:* 35% is a bit more than a third, and a third of 640 is about 213. ₹224 is a bit more. ✓"),
  S("Trick: near 100%, subtract", "If the percentage is close to 100%, find the small missing part and take it away.\n1. Work out how far the percentage is from 100% (90% is 10% short).\n2. Find that small percentage of the amount.\n3. Subtract it from the whole amount.\n**Example: 90% of 470.** 10% of 470 = 47; 470 − 47 = **423**.\n**Example: 95% of 340.** 5% of 340: 10% is 34, so 5% is 17; 340 − 17 = **323**.", "tip"),
  S("Trick: swap the numbers", "a% of b is always the same as b% of a. If one way is awkward, try the other.\n**Example: 8% of 25.**\n- Awkward as it stands, but 25% of 8 is a quarter of 8 = **2**\n**Example: 12% of 75.**\n- Swap: 75% of 12 = three quarters of 12 = **9**\nWhy it works: both mean a × b ÷ 100.", "tip"),
  S("Trick: use a fraction", "Some percentages are simple fractions. Dividing is often quicker than building blocks.\n- 25% = ¼, 75% = ¾, 20% = ⅕, 12.5% = ⅛, 50% = ½\n**Example: 75% of 64.** A quarter of 64 is 16; three quarters is 3 × 16 = **48**.\n**Example: 12.5% of 96.** An eighth of 96 = **12**.", "tip"),
  S("Trick: a rise then a fall", "A percentage rise or fall multiplies the amount. Turn each change into a multiplier, then multiply the multipliers.\n- A rise of 20% → × 1.2. A fall of 20% → × 0.8.\n**Example: up 20%, then down 20%.**\n- 1.2 × 0.8 = 0.96, so the result is 96% of the start: **a 4% fall overall**, not zero.\n**Example: ₹500, up 10%, then down 10%.** 500 × 1.1 = 550; 550 × 0.9 = **₹495**.", "tip"),
  S("Traps", "- **Guessing a block:** 1% of 150 is 1.5, not 1, so 12% of 150 is 18.\n- **Subtracting percentages for a money answer:** 25% − 15% = 10% of the budget; work out the rupees.\n- **Place value:** 6.5% of 220 is 14.3; 65% of 220 is 143.", "mistake"),
  S("65% of 480", "65% = 50% + 10% + 5% = 240 + 48 + 24 = **312**.\nCheck: just under two-thirds of 480 (320). ✓", "example"),
  S("12% of 75", "Swap: 12% of 75 = 75% of 12 = ¾ of 12 = **9**.", "example"),
], [
  typed(T, "try-values", "Build each percentage.", [("15% of 340", "51"), ("55% of 260", "143"), ("12% of 250", "30")],
        "**15% of 340** = 10% + 5%:\n10% of 340 = 34; 5% is half of that = 17\n34 + 17 = **51**\n\n**55% of 260** = 50% + 5%:\n50% of 260 = 130; 10% = 26, so 5% = 13\n130 + 13 = **143**\n\n**12% of 250** = 10% + 1% + 1%:\n10% of 250 = 25; 1% = 2.5\n25 + 2.5 + 2.5 = **30**"),
  mcq(T, "try-swap", "What is 16% of 25?",
      ("4", "Yes. Swap: 25% of 16 = 4."), [("0.4", "10% of 25 is already 2.5."), ("40", "That's bigger than 25."), ("6.25", "That's 25% of 25.")]),
  typed(T, "try-subtract", "Both percentages are close to 100%: find the small missing part and take it away from the whole.", [("95% of 340", "323"), ("90% of 730", "657")],
        "**95% of 340:** 95% is 5% short of 100%.\n10% of 340 = 34, so 5% = 17\n340 − 17 = **323**\n\n**90% of 730:** 90% is 10% short of 100%.\n10% of 730 = 73\n730 − 73 = **657**"),
], "drill-percent", "timed-percent", {"points": ["10% ÷ 10; 1% ÷ 100; 50% halve; 25% halve again; 5% half of 10%.", "Near 100%: subtract. Hard one way? Swap: a% of b = b% of a."], "mistakes": ["Don't guess a block: 1% of 150 is 1.5."]})

# ---------------------------------------------------------------- Squares ending in 5
T = "squares-ending-5"
topic("squaresEnding5", T, "Squaring numbers ending in 5", "Any number ending in 5 squares to: (front digits × the next number), then 25.", 8, [
  S("The idea", "Look at the pattern: 15² = 225, 25² = 625, 35² = 1225, 45² = 2025. Every square ends in **25**, and the front part is the front digit times the **next** number: 1 × 2 = 2, 2 × 3 = 6, 3 × 4 = 12, 4 × 5 = 20."),
  S("Method", "**See it first: a square garden 65 m on each side has area 65² = 4225 m², because 6 × 7 = 42, then 25.** Here's how that works, step by step.\n1. **Cover the 5; what's left is n.** *Here:* 65 → n = 6.\n2. **Multiply n by the next number, n + 1.** *Here:* 6 × 7 = 42.\n3. **Write 25 after it.** *Here:* 42 then 25 gives **4225 m²**."),
  S("Why it works", "A number ending in 5 is 10n + 5. Squaring: (10n + 5)² = 100n² + 100n + 25 = 100n(n + 1) + 25. The 100n(n + 1) part is n(n + 1) followed by two zeros, and the 25 fills those two places.\nBecause it's proved for every n, it works for 105² = 11025 (10 × 11 = 110) too."),
  S("Trick: decimals and halves", "The same rule works when the number ends in .5.\n1. Ignore the .5 and call the whole-number part n.\n2. Work out n × (n + 1).\n3. Write **.25** after it.\n**Example: 6.5².** 6 × 7 = 42, so **42.25**.\n**Example: 0.35².** 35² = 1225; 0.35 has two decimal places, so its square has four: **0.1225**.", "tip"),
  S("Trick: the neighbours of a square you know", "Going from one square to the next square up, you add **the two numbers themselves**: (n + 1)² = n² + n + (n + 1).\n**Example: 66², using 65² = 4225.**\n- 66² = 4225 + 65 + 66 = 4225 + 131 = **4356**\nGoing down, subtract the two numbers instead.\n**Example: 64², using 65² = 4225.**\n- 64² = 4225 − 65 − 64 = 4225 − 129 = **4096**\nWhy it works: 66² − 65² = (66 − 65)(66 + 65) = 1 × 131.", "tip"),
  S("Traps", "- **Using n × n:** 65² is not 3625; use 6 × 7.\n- **Losing place value:** 95² = 9025 (90 then 25), not 925. Size check: just under 100² = 10 000.", "mistake"),
  S("85² and 115²", "85: 8 × 9 = 72 → **7225**. Check: between 80² = 6400 and 90² = 8100. ✓\n115: 11 × 12 = 132 → **13225**. Check: between 110² = 12100 and 120² = 14400. ✓", "example"),
], [
  typed(T, "try-squares", "Square each number.", [("55²", "3025"), ("75²", "5625"), ("125²", "15625")],
        "**55²:** cover the 5, leaving 5. 5 × 6 = 30. Write 25 after it: **3025**.\n**75²:** cover the 5, leaving 7. 7 × 8 = 56. Write 25 after it: **5625**.\n**125²:** cover the 5, leaving 12. 12 × 13 = 156. Write 25 after it: **15625**."),
  mcq(T, "try-decimal", "4.5² is", ("20.25", "Yes. 4 × 5 = 20, then .25."), [("16.25", "Use 4 × 5, not 4 × 4."), ("202.5", "4.5² is between 16 and 25."), ("2.025", "4.5² is between 16 and 25.")]),
  typed(T, "try-neighbour", "You know 35² = 1225. Use the neighbours trick to find 36².", [("36²", "1296")], "Going up one square, add the two numbers themselves.\nStep 1: start from 35² = 1225\nStep 2: add 35 and 36: 35 + 36 = 71\nStep 3: 1225 + 71 = **1296**"),
], "drill-fives", "timed-fives", {"formulas": [{"tex": "(10n + 5)^2 = 100\\,n(n + 1) + 25", "note": "n × (n + 1), then 25."}],
  "points": ["15² 225, 25² 625, 35² 1225, 45² 2025, 55² 3025, 65² 4225, 75² 5625, 85² 7225, 95² 9025.", "Decimals: 6.5² = 42.25."], "mistakes": ["Don't use n × n."]})

# ---------------------------------------------------------------- Fractions
T = "fraction-percent"
topic("fractionPercent", T, "Fractions, decimals and percentages on sight", "Halves, quarters, fifths, eighths and thirds should turn into percentages instantly.", 9, [
  S("The idea", "These fractions hide inside discount, probability, ratio and data questions all the time. Doing a long division each time wastes time and invites slips. Learn a few **anchors** by heart; every other common fraction is a multiple of one of them."),
  S("The anchors", "| Fraction | Decimal | Percentage |\n|---|---|---|\n| 1/2 | 0.5 | 50% |\n| 1/4 | 0.25 | 25% |\n| 1/5 | 0.2 | 20% |\n| 1/8 | 0.125 | 12.5% |\n| 1/10 | 0.1 | 10% |\n| 1/20 | 0.05 | 5% |\n| 1/25 | 0.04 | 4% |\n| 1/3 | 0.333… | 33⅓% |"),
  S("Method", "**See it first: 3 out of 8 students cycle to school, which is 3 × 12.5% = 37.5%.** Here's how that works, step by step.\n1. **Find the anchor with the same bottom number.** *Here:* the bottom is 8, and the anchor is 1/8 = 12.5%.\n2. **Multiply by the top number.** *Here:* 3 × 12.5% = **37.5%**.\n3. **For thirds, use 33⅓% and 66⅔%.** *For example:* 2 out of 3 people in a family prefer tea: that's 66⅔%."),
  S("Trick: use the fraction to calculate", "When a question asks for a percentage of an amount, and the percentage is one of the anchors, divide instead.\n1. Turn the percentage into its fraction (37.5% = 3/8).\n2. Divide the amount by the bottom number.\n3. Multiply by the top number.\n**Example: 37.5% of 96.**\n- 37.5% = 3/8\n- 96 ÷ 8 = 12\n- 12 × 3 = **36**", "tip"),
  S("Trick: compare by converting", "To see which of several fractions, decimals and percentages is biggest, turn them all into percentages, then compare.\n**Example: 5/8, 3/5, 0.6, 58%.**\n- 5/8 = 5 × 12.5% = 62.5%\n- 3/5 = 3 × 20% = 60%\n- 0.6 = 60%\n- Biggest: **5/8**\nLess common ones are worth knowing roughly: 1/9 ≈ 11.1%, 1/7 ≈ 14.3%, 1/6 ≈ 16.7%.", "tip"),
  S("Traps", "- **1/8 is not 0.8:** a fraction means top ÷ bottom, so 1/8 = 0.125.\n- **Rounding thirds too early:** 2/3 of 600 is 400 exactly; 0.67 × 600 = 402.", "mistake"),
  S("Riya or Arjun?", "A test has 40 questions. Riya gets 7/8 right; Arjun gets 85%. Who scored more?\n7/8 = 87.5%, so Riya. In questions: 7/8 of 40 = 35, 85% of 40 = 34. **Riya, by 1.**", "example"),
], [
  typed(T, "try-convert", "Convert to percentages (type the number only).", [("3/5", "60"), ("7/8", "87.5"), ("3/20", "15")],
        "**3/5:** the anchor is 1/5 = 20%, so 3/5 = 3 × 20% = **60%**.\n**7/8:** the anchor is 1/8 = 12.5%, so 7/8 = 7 × 12.5% = **87.5%**.\n**3/20:** the anchor is 1/20 = 5%, so 3/20 = 3 × 5% = **15%**."),
  mcq(T, "try-largest", "Which is largest?", ("5/8", "Yes, 62.5%."), [("3/5", "60%."), ("0.6", "60%."), ("58%", "The smallest.")]),
  typed(T, "try-use", "Use a fraction to find each value.", [("37.5% of 96", "36"), ("75% of 84", "63")],
        "**37.5% of 96:** 37.5% = 3/8.\nStep 1: 96 ÷ 8 = 12\nStep 2: 12 × 3 = **36**\n\n**75% of 84:** 75% = 3/4.\nStep 1: 84 ÷ 4 = 21\nStep 2: 21 × 3 = **63**"),
], "drill-fractions", "timed-fractions", {"points": ["1/2 50%, 1/4 25%, 1/5 20%, 1/8 12.5%, 1/10 10%, 1/20 5%, 1/25 4%, 1/3 33⅓%.", "3/8 37.5%, 5/8 62.5%, 7/8 87.5%; 2/3 66⅔%."], "mistakes": ["Don't write 1/8 as 0.8."]})

# ---------------------------------------------------------------- BODMAS
T = "order-of-operations"
topic("orderOfOperations", T, "Order of operations (BODMAS)", "Brackets, powers, then × and ÷ left to right, then + and − left to right.", 10, [
  S("The idea", "When an expression has several operations, the order changes the answer, so everyone agrees on one order. In later phases a small expression like this sits inside a bigger problem, and hesitating over \"which comes first?\" breaks your concentration. The order has to be automatic."),
  S("The four levels", "**See it first: 18 + 4 × (9 − 2) − 3² = 18 + 4 × 7 − 9 = 18 + 28 − 9 = 37.** Here's how that works, level by level.\n1. **Brackets, completely.** *Here:* 9 − 2 = 7, giving 18 + 4 × 7 − 3².\n2. **Orders: powers and roots.** *Here:* 3² = 9, giving 18 + 4 × 7 − 9.\n3. **Division and multiplication: one level, left to right.** *Here:* 4 × 7 = 28, giving 18 + 28 − 9.\n4. **Addition and subtraction: one level, left to right.** *Here:* 18 + 28 = 46, then 46 − 9 = **37**."),
  S("Trick: rewrite after every level", "Don't try to hold the whole expression in your head. After each level, write the shorter expression on a new line.\n**Example: 30 − 4 × 5 + 8 ÷ 2.**\n- No brackets or powers.\n- × and ÷, left to right: 4 × 5 = 20, then 8 ÷ 2 = 4. New line: 30 − 20 + 4\n- + and −, left to right: 30 − 20 = 10, then 10 + 4 = **14**\nIt feels slow at first, but it removes nearly every slip, and soon the order becomes automatic.", "tip"),
  S("Trick: where a power belongs", "A power belongs only to the number or bracket **directly before it**.\n- 2 × 3² means 2 × 9 = **18**\n- (2 × 3)² means 6² = **36**\n- −3² is −(3²) = −9, but (−3)² = 9\nSubtraction is adding a negative, which is why + and − can go left to right together: 10 − 4 + 2 = 10 + (−4) + 2 = **8**.", "tip"),
  S("Traps", "- **\"A before S\":** 10 − 4 + 2 is 8, not 4. Addition and subtraction share a level.\n- **\"M before D\":** 24 ÷ 4 × 2 is 12, not 3. Left to right.\n- **Powers on the wrong thing:** 3 + 2 × 4² = 3 + 32 = 35.", "mistake"),
  S("18 + 4 × (9 − 2) ÷ 7 − 3²", "Brackets: 18 + 4 × 7 ÷ 7 − 3².\nPowers: 18 + 4 × 7 ÷ 7 − 9.\n× and ÷ left to right: 4 × 7 = 28, 28 ÷ 7 = 4 → 18 + 4 − 9.\n+ and − left to right: 22 − 9 = **13**.", "example"),
  S("50 ÷ 5 × 2 − 3²", "Powers: 50 ÷ 5 × 2 − 9. Left to right: 50 ÷ 5 = 10, × 2 = 20. Then 20 − 9 = **11**.", "example"),
], [
  typed(T, "try-values", "Evaluate each expression.", [("30 − 4 × 5 + 8 ÷ 2", "14"), ("(12 − 7) × 3² − 6", "39"), ("48 ÷ 6 × 2 − 2³", "8")],
        "**30 − 4 × 5 + 8 ÷ 2**\n× and ÷ first: 4 × 5 = 20 and 8 ÷ 2 = 4, giving 30 − 20 + 4\nThen left to right: 30 − 20 = 10, 10 + 4 = **14**\n\n**(12 − 7) × 3² − 6**\nBrackets: 12 − 7 = 5. Power: 3² = 9. Now 5 × 9 − 6\n5 × 9 = 45, then 45 − 6 = **39**\n\n**48 ÷ 6 × 2 − 2³**\nPower: 2³ = 8. Now 48 ÷ 6 × 2 − 8\nLeft to right: 48 ÷ 6 = 8, 8 × 2 = 16, then 16 − 8 = **8**"),
  mcq(T, "try-left", "What is 24 ÷ 4 × 2?", ("12", "Yes. Left to right: 6 × 2."), [("3", "That does × first."), ("48", "That's 24 × 2."), ("16", "Work left to right: 24 ÷ 4 = 6 first.")]),
  mcq(T, "try-brackets", "Where do brackets make 2 + 3 × 4 − 1 equal 15?", ("(2 + 3) × (4 − 1)", "Yes: 5 × 3."),
      [("(2 + 3) × 4 − 1", "That's 19."), ("2 + 3 × (4 − 1)", "That's 11."), ("None needed", "Without brackets it's 13.")]),
], "drill-bodmas", "timed-bodmas", {"points": ["B, O, then ÷ and × left to right, then + and − left to right.", "Rewrite the expression after each level."], "mistakes": ["Don't do + before −, or × before ÷: same level, left to right."]})

# ---------------------------------------------------------------- Checkpoint
T = "phase-1-checkpoint"
topic("phase1Checkpoint", T, "Phase 1 checkpoint: the timed set", "Fourteen mixed questions in seven minutes, no calculator. Pass: 11 or more.", 10, [
  S("Ready for Phase 2?", "This is the checkpoint as the book sets it: **14 questions, 7 minutes, no calculator**, mixed from every topic in this phase. **Pass: 11 or more right within the time.**\nThe chapter test (at the end of the phase) checks the same skills with written explanations too."),
  S("If it goes badly", "- **First ask: was it the clock or the content?** *For example:* you got 8 right in 7 minutes, then redo the set untimed and get 13 right. It was the clock: practise the timed sets a few more times rather than relearning the topics.\n- **Look for a pattern in what you missed.** *For example:* if 4 of your 5 mistakes were percentages, go back to \"Building any percentage\" and its drill before trying again.\n- **Close to the pass mark? Move on, but flag the phase.** *For example:* 10 out of 14 is one short. Start Phase 2, and redo this timed set every Sunday until you pass comfortably.", "tip"),
], [], None, "timed-phase1", {"points": ["14 questions, 7 minutes, pass 11.", "Clock or content? Try untimed first if the timer causes panic."]})
print("written")
