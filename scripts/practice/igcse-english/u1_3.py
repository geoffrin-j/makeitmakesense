"""IGCSE First Language English 0500, Unit 1, chapter 1.3 Comprehension in the exam: practice bank, including
six full Paper 1 Question 1 practice questions (a Text A-style passage with all its sub-questions, 20 marks).
All passages are original. Run: python3 scripts/practice/igcse-english/u1_3.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-english"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

E, A, D = "easy", "average", "difficult"
C = "igcse-english"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


def mo(right, *wrongs):
    """Options for an mcq part: the right answer first (they are shuffled at build time)."""
    return [(right, True, "Yes.")] + [(t, False, f) for t, f in wrongs]


QS_, MT = "q1-subquestions", "marks-timing"

# Full Question 1 practice (Text A + nine items, 20 marks each) is in u1_full.py.
from u1_full import FULL_QS

QS = FULL_QS + [
    # ---- MCQ: 2 per level ----
    m(QS_, "text-a", E, "Question 1 of Paper 1 is about which text?",
      ("Text A", "Yes."),
      [("Text B", "Text B is the summary text (Question 2)."), ("Text C", "Text C is for Questions 3 and 4."), ("Any text you choose", "Each question has its own text.")]),
    m(MT, "marks-q1", E, "How many marks is Question 1 worth?",
      ("20", "Yes. Each of the four Paper 1 questions is worth 20."),
      [("10", "That's half of it."), ("40", "That's a Paper 2 section."), ("80", "That's the whole paper.")]),
    m(QS_, "command", A, "*What impression does the writer give of the village?* Which skill is this?",
      ("Inference: what the details suggest", "Yes."),
      [("Finding explicit information", "*Impression* asks for implied meaning."), ("Writing a summary", "It's one short answer."), ("Spelling", "No.")]),
    m(MT, "minute-mark", A, "About how long should you spend on a 3-mark sub-question in Question 1?",
      ("About 3 minutes", "Yes. Roughly a minute a mark."),
      [("About 10 minutes", "Too long for 3 marks."), ("About 30 seconds", "Too short to make three points."), ("As long as needed", "Plan by the marks.")]),
    m(QS_, "combined", D, "*Explain, using your own words, what the writer suggests about the guide's attitude to tourists.* What must your answer do?",
      ("Infer the attitude and explain it without lifting the text's words", "Yes. Two skills in one question."),
      [("Quote the key phrase", "*Own words* rules out quoting."), ("Retell what the guide does", "It asks what is suggested."), ("Give one word only", "*Explain* needs more.")]),
    m(MT, "stuck", D, "You have 6 minutes left for Question 1. Parts (f)(i) [2] and (f)(ii) [3] are unanswered, and you've rewritten (a) [1] three times. What's the best use of the time?",
      ("Answer (f)(i) and (f)(ii) with one clear point per mark, then check own-words answers if time is left", "Yes. Five marks are waiting in (f)."),
      [("Perfect (a) further", "It's only worth 1 mark."), ("Start Question 2 straight away", "Five marks are still available in (f)."), ("Re-read the whole of Text A", "There isn't time; go straight to (f).")]),
    # ---- Tap: 1 per level ----
    TAP(QS_, "tap-command", E, "Tap the command word that tells you to find information stated in the text.",
        "[Identify] the phrase in paragraph 2 that shows the room was cold.", "*Identify* asks you to find it."),
    TAP(QS_, "tap-instruction", A, "Tap the instruction that means you must not lift words from the text.",
        "Explain, [using your own words], why the writer felt uneasy. [2]", "*Using your own words* rules out lifting."),
    TAP(MT, "tap-marks", D, "Tap the two parts of the question that tell you where to look and how many points to make.",
        "[Re-read lines 8–14]. Give three reasons why the plan failed. ([3 marks])", "The line reference says where to look; the marks say how many points."),
    # ---- Table: 1 per level ----
    GRID(QS_, "sort-skill", E, "Which skill does each sub-question test?", ["Find it", "Own words", "Infer"],
         [("Give two things the narrator saw.", 0), ("Using your own words, explain *bewildered*.", 1), ("What does her silence suggest?", 2)], "Command words show the skill."),
    GRID(MT, "sort-length", A, "How long should each answer be?", ["A word or phrase", "Two points", "Four points"],
         [("[1] Identify the word that shows…", 0), ("[2] Give two reasons…", 1), ("[4] How does the writer show…? Support your answer.", 2)], "One mark, one point."),
    GRID(QS_, "sort-type", D, "Which type is each sub-question?", ["Word in context", "Attitude", "Writer's effect"],
         [("Give the meaning of *brittle* as it is used in line 4.", 0), ("What does the writer think of the new museum?", 1), ("Explain how the phrase *a wall of noise* helps you imagine the crowd.", 2)], "Each tests a different skill."),
    # ---- Fix: 1 per level ----
    FIX(MT, "fix-total", E, "Question 1's nine items are worth 1, 2, 2, 2, 2, 3, 3, 2 and 3 marks. Type the total.",
        [["20"]], "1 + 2 + 2 + 2 + 2 + 3 + 3 + 2 + 3 = 20.", fmt="text"),
    FIX(MT, "fix-minutes", A, "Paper 1 is 120 minutes. About 15 are for reading. The rest is shared equally between four questions. Type the number of minutes for each question, to the nearest whole minute.",
        [["26", "26 minutes"]], "(120 − 15) ÷ 4 = 26.25, so about 26 minutes.", fmt="text"),
    FIX(QS_, "fix-command", D, "Type the one command word that would begin a question asking you to find a phrase stated in the text (it begins with *I*).",
        [["Identify", "identify"]], "*Identify* asks you to find it.", fmt="text"),
    # ---- Short answers: 2 per level ----
    W(QS_, "short-word-choice", "short", 2, E,
      "Text: *A stampede of shoppers poured through the doors as the sale began.* Why does the writer use the word *stampede* rather than the word *crowd*? [2]",
      "Stampede suggests the shoppers rushed in wildly, like a herd of frightened animals.\nIt shows speed, force and a lack of control, which the neutral word crowd does not."),
    W(MT, "short-routine", "short", 2, E,
      "Give two things you should do before you start writing your answers to Question 1. [2]",
      "Read all the sub-questions first, so you know what to look for in Text A.\nUnderline the command words, line references and any own-words instructions."),
    W(QS_, "short-recognise", "short", 3, A,
      "For each sub-question, say what it asks you to do: (i) *Give the meaning of \"brittle\" as used in the text.* (ii) *Using your own words, explain why she left.* (iii) *What does his laugh suggest?* [3]",
      "(i) Give the meaning that fits this context, not just the usual meaning.\n(ii) Explain the reason without copying the text's key words.\n(iii) Infer what the laugh implies, such as a feeling, from the clues."),
    W(MT, "short-marks", "short", 2, A,
      "Explain two ways the marks for a sub-question should affect your answer. [2]",
      "The number of marks shows how many separate points you need to make.\nThe marks show how long to spend, about a minute a mark, so time is shared fairly."),
    W(QS_, "short-identify-explain", "short", 3, D,
      "Explain the difference between a sub-question that says *Identify the phrase…* and one that says *Explain how the writer suggests…*. How should your answers differ? [3]",
      "Identify asks you only to find and quote the right words from the text.\nExplain how asks you to show what the words suggest and how they create that effect.\nSo an Identify answer is a short quotation, while an Explain answer needs quotation plus explanation."),
    W(MT, "short-overrun", "short", 3, D,
      "A student finishes Question 1 in 45 minutes. Explain why this is a problem and give two ways to avoid it. [3]",
      "It takes far longer than about 25 minutes, so Questions 2–4 will be rushed and lose marks.\nThey should write to the marks: one clear point per mark, without extra explanation.\nThey should skip any question they are stuck on and come back to it later."),
    # ---- Structured: 1 per level ----
    ST(QS_, "st-bakery", E,
       "Read the extract.\n(1) The bakery opened at five, but the queue began at half past four. People stood in the dark, stamping their feet against the cold, talking quietly. When the door finally opened, a wave of warm air rolled out, smelling of butter and cinnamon.",
       [("mcq", "Re-read the extract. When did the queue begin?", mo("At half past four", ("At five", "That's when it opened."), ("At six", "Not stated."), ("At midnight", "Not stated."))),
        ("tap", "Tap the detail that suggests it was cold.", "People stood in the dark, [stamping their feet] against the cold.", "Stamping feet to keep warm."),
        ("Using your own words, explain what *a wave of warm air rolled out* means. [2]", 2, "A large rush of heat came out all at once.\nIt spread outwards over the people waiting.")]),
    ST(MT, "st-plan", A,
       "Question 1 has nine items: (a) [1], (b)(i) [2], (b)(ii) [2], (c) [2], (d) [2], (e)(i) [3], (e)(ii) [3], (f)(i) [2], (f)(ii) [3].",
       [("typed", "Type the total number of marks for (e)(i) and (e)(ii) together.", [(None, ["6"], "text")], "3 + 3 = 6."),
        ("mcq", "Which item deserves the least time?", mo("(a)", ("(e)(i)", "3 marks."), ("(f)(ii)", "3 marks."), ("(c)", "2 marks."))),
        ("(b)(i) asks you to explain a two-word phrase in your own words for 2 marks. How should you earn both marks? [2]", 2, "Explain both words of the phrase, one mark for each word.\nUse precise words of your own for each, not the text's words or vague ones like good.")]),
    ST(QS_, "st-island", D,
       "Read the extract.\n(1) The island had one road, one shop and, according to the sign at the harbour, \"a warm welcome for all\". The shop shut at noon. The road ended in a field of sheep. As for the welcome, I was still waiting for it on my third day.",
       [("Give two details that show how small the island is. [2]", 2, "It has only one road and one shop.\nThe road ends in a field of sheep."),
        ("What is the writer's attitude to the sign's promise of *a warm welcome for all*? Support your answer. [2]", 2, "The writer is sarcastic or doubtful about the promise.\nThey say they were \"still waiting for it\" on their third day."),
        ("grid", "Which skill does each question about this extract test?", ["Find it", "Attitude"], [("Give two details that show how small the island is.", 0), ("What is the writer's attitude to the sign?", 1)], "Explicit vs attitude.")]),
]

build(C, "comprehension", QS)
