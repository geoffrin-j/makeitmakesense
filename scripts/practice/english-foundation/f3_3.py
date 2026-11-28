"""Foundation English 3.3 Speech: practice bank.
Run: python3 scripts/practice/english-foundation/f3_3.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-foundation"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

DS, RS = "direct-speech", "reported-speech"
E, A, D = "easy", "average", "difficult"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


def both(*answers):
    """Accept double or single speech marks."""
    out = []
    for a in answers:
        out += [a, a.replace('"', "'")]
    return [out]


QS = [
    # MCQ
    m(DS, "comma-inside", E, "Which is correct?",
      ("\"It's cold,\" said Ravi.", "Yes. The comma goes inside the speech marks."),
      [("\"It's cold\", said Ravi.", "The comma belongs inside."), ("\"It's cold.\" said Ravi.", "Use a comma, not a full stop: the sentence continues."), ("\"It's cold,\" Said Ravi.", "Said stays lower case.")]),
    m(RS, "reported", E, "Which is reported speech?",
      ("She said that she was hungry.", "Yes. No speech marks; the words are reported."),
      [("\"I'm hungry,\" she said.", "That's direct speech."), ("She said, \"I'm hungry.\"", "Direct speech."), ("\"Hungry!\" she said.", "Direct speech.")]),
    m(DS, "question", A, "Which is correct?",
      ("\"Can you help me?\" asked the old man.", "Yes. The question mark goes inside, and asked stays lower case."),
      [("\"Can you help me,\" asked the old man?", "The question mark belongs with the spoken words."),
       ("\"Can you help me?\" Asked the old man.", "Asked is lower case: the sentence continues."),
       ("\"Can you help me\"? asked the old man.", "The question mark goes inside the speech marks.")]),
    m(RS, "backshift", A, "\"I can swim,\" said Tia. Report it.",
      ("Tia said that she could swim.", "Yes. I → she, can → could."),
      [("Tia said that I can swim.", "Pronoun and tense shift: she could."),
       ("Tia said that she can swam.", "After could, use the base form; and can → could."),
       ("Tia said, \"she could swim.\"", "No speech marks in reported speech.")]),
    m(DS, "two-sentences", D, "Which is correct when the speaker says two separate sentences?",
      ("\"I'm late,\" said Mum. \"Let's go.\"", "Yes. A full stop after Mum, and a capital for the new sentence."),
      [("\"I'm late,\" said Mum, \"let's go.\"", "That treats it as one sentence. These are two."),
       ("\"I'm late,\" said Mum. \"let's go.\"", "A new sentence needs a capital."),
       ("\"I'm late\" said Mum. \"Let's go.\"", "A comma is needed inside the first speech marks.")]),
    m(RS, "yes-no", D, "\"Are you ready?\" the coach asked us. Report it.",
      ("The coach asked us if we were ready.", "Yes. If/whether for yes/no questions; statement order; full stop."),
      [("The coach asked us were we ready?", "Reported questions use statement order and no question mark."),
       ("The coach asked us if we are ready?", "Tense steps back (were), and no question mark."),
       ("The coach asked us, are you ready.", "Pronouns change and it needs if: if we were ready.")]),
    # Tap
    TAP(DS, "tap-capital", E, "Tap the word that should be lower case.",
        "\"Watch out!\" [Shouted] the driver.",
        "The exclamation mark ends the spoken words, not the sentence: shouted is lower case."),
    TAP(RS, "tap-said", A, "Tap the word that is wrong.",
        "The guide [said] us that the museum was closed.",
        "Say doesn't take a person directly: the guide told us (or said that)."),
    TAP(DS, "tap-split", D, "Tap the punctuation mark that is wrong.",
        "\"If we leave now,\" said Kofi[.] \"we'll beat the traffic.\"",
        "It's one sentence split by said Kofi, so a comma, not a full stop: \"If we leave now,\" said Kofi, \"we'll beat the traffic.\""),
    # Sort
    GRID(DS, "sort-direct", E, "Direct or reported speech?", ["Direct", "Reported"],
         [("\"I'll be there,\" he promised.", 0), ("He promised that he would be there.", 1), ("She asked whether I was free.", 1), ("\"Are you free?\" she asked.", 0)],
         "Speech marks and the exact words = direct; no speech marks, shifted pronouns and tenses = reported."),
    GRID(RS, "sort-shift", A, "What does each become in reported speech?", ["was", "could", "had done", "that day"],
         [("am", 0), ("can", 1), ("did", 2), ("today", 3)],
         "am → was; can → could; did → had done; today → that day."),
    GRID(DS, "sort-correct", D, "Correct or incorrect?", ["Correct", "Incorrect"],
         [("\"Stop!\" she cried.", 0), ("\"Stop!\" She cried.", 1), ("She cried, \"Stop!\"", 0), ("She cried \"stop!\"", 1)],
         "Lower-case she after the speech; a comma before speech and a capital to start it."),
    # Fix
    FIX(DS, "fix-basic", E, "Add the punctuation: where are my keys asked Dad",
        both("\"Where are my keys?\" asked Dad."), "Speech marks, capital W, a question mark inside, full stop at the end.", marks=2),
    FIX(DS, "fix-before", E, "Add the punctuation: Leila said we should go now",
        both("Leila said, \"We should go now.\""), "Comma after said, speech marks, capital We, full stop inside.", marks=2),
    FIX(RS, "fix-report", A, "Rewrite in reported speech: \"I am busy today,\" said Kwame.",
        ["Kwame said that he was busy that day.", "Kwame said he was busy that day."], "I → he, am → was, today → that day."),
    FIX(DS, "fix-split", A, "Add the punctuation: if you finish early said the teacher you can read",
        both("\"If you finish early,\" said the teacher, \"you can read.\""), "Split speech: commas either side of said the teacher, lower-case you.", marks=2),
    FIX(RS, "fix-question", D, "Rewrite in reported speech: \"Where did you put the map?\" Sara asked me.",
        ["Sara asked me where I had put the map."], "Statement order, did put → had put, you → I, no question mark."),
    FIX(DS, "fix-two", D, "Add the punctuation (two sentences): it's late said Ben we should go",
        both("\"It's late,\" said Ben. \"We should go.\""), "Two sentences: full stop after Ben, capital We.", marks=2),
    # Short
    W(DS, "short-comma", "short", 2, E, "Explain where the comma goes in \"I'm hungry,\" said Zara, and why. [2]",
      "The comma goes inside the closing speech marks, after hungry.\nIt separates the spoken words from said Zara, because the sentence continues."),
    W(RS, "short-changes", "short", 2, A, "\"I will help you tomorrow,\" said Dan. Report this and name two changes you made. [2]",
      "A correct reported version, e.g. Dan said that he would help me the next day.\nNames two changes, e.g. will → would, I → he, you → me or tomorrow → the next day (and no speech marks)."),
    W(DS, "short-new-line", "short", 3, D, "Explain why writers start a new line for each new speaker, and give one other rule for setting out dialogue. [3]",
      "Starting a new line for each speaker shows the reader that the speaker has changed.\nIt means the writer doesn't have to say who is speaking every time, so dialogue flows.\nAnother correct rule, e.g. punctuation that ends the speech goes inside the speech marks, or spoken words start with a capital."),
    # Writing
    W(DS, "write-dialogue", "writing", 3, E, "Write a short conversation (3–4 lines) between two friends planning a trip, punctuated correctly. [3]",
      "Writes 3–4 lines of dialogue between two speakers.\nUses speech marks with the correct punctuation inside them.\nStarts a new line for each new speaker."),
    W(RS, "write-report", "writing", 4, A, "Rewrite this conversation as a short report in reported speech: \"I've lost my phone,\" said Ana. \"Did you leave it on the bus?\" asked Joe. \"I think so,\" Ana replied. [4]",
      "Uses no speech marks and reporting verbs (said, asked, replied).\nShifts tenses correctly (I've lost → she had lost; did you leave → whether she had left).\nChanges pronouns correctly (I → she; you → she).\nReports the question with statement order and no question mark."),
    W(DS, "write-scene", "writing", 5, D, "Write a tense scene (5–6 lines) in which two characters argue. Include a question, an exclamation, and one sentence split by a reporting clause. Use varied reporting verbs. [5]",
      "Writes a tense argument between two characters.\nIncludes a correctly punctuated question and exclamation in speech.\nIncludes one correctly punctuated split sentence (\"…,\" said X, \"…\").\nUses varied reporting verbs (e.g. snapped, demanded) instead of said each time.\nStarts a new line for each speaker."),
    # Structured
    ST(DS, "st-market", E,
       "Read the extract.\n\"How much are the mangoes\" asked Leo.\n\"Two for a dollar,\" said the seller. \"they're the best in town.\"",
       [("mcq", "What is missing after *mangoes*?",
         [("A question mark", True, "Yes. Leo asks a question: \"How much are the mangoes?\""),
          ("A full stop", False, "It's a question."), ("A comma", False, "Questions take ?."), ("Nothing", False, "Something must end the spoken words.")]),
        ("tap", "Tap the word that needs a capital letter.", "\"Two for a dollar,\" said the seller. \"[they're] the best in town.\"",
         "It starts a new sentence after said the seller., so They're.", 1),
        ("Explain why *said* in the second line stays lower case.", 1,
         "The sentence continues after the spoken words (the comma inside the speech marks shows it hasn't ended), so said is lower case.")]),
    ST(RS, "st-interview", A,
       "Read the reported account.\n\"The coach said that the team was ready. She told reporters that they would win the cup. A journalist asked whether the star player was fit.\"",
       [("grid", "Which reporting verb introduces each part?", ["said", "told", "asked"],
         [("…that the team was ready.", 0), ("…reporters that they would win the cup.", 1), ("…whether the star player was fit.", 2)],
         "Said with that; told + a person; asked + whether for a yes/no question.", 3),
        ("typed", "Write the coach's exact words for \"the team was ready\" as direct speech, starting with \"The team\".",
         [(None, both("\"The team is ready.\"")[0] + both("\"The team is ready,\" said the coach.")[0] + both("\"The team is ready,\" the coach said.")[0], "sentence")],
         "Back to the present: \"The team is ready.\""),
        ("Explain why the journalist's question has no question mark here.", 2,
         "It is a reported question, so it is part of a statement, not a direct question.\nReported questions use statement order (whether the star player was fit) and end with a full stop.")]),
    ST(DS, "st-story", D,
       "Read the story extract.\n\"Is anybody there\" whispered Kai. nobody answered. \"I knew it,\" Kai muttered \"it's just the wind.\" then the door slammed.",
       [("tap", "Tap the two words that need capitals.", "\"Is anybody there\" whispered Kai. [nobody] answered. \"I knew it,\" Kai muttered \"it's just the wind.\" [then] the door slammed.",
         "Nobody and Then each start a new sentence.", 2),
        ("typed", "Rewrite \"I knew it,\" Kai muttered \"it's just the wind.\" correctly as one split sentence.",
         [(None, both("\"I knew it,\" Kai muttered, \"it's just the wind.\"")[0], "sentence")],
         "A comma after muttered, before the speech continues."),
        ("Explain what punctuation is missing after *there* and why.", 2,
         "A question mark is missing after there (inside the speech marks).\nKai is asking a question, so the spoken words end with ?, and whispered stays lower case.")]),
]

build("english-foundation", "speech-punctuation", QS)
