"""Foundation English 2.5 Fixing sentences: practice bank.
Run: python3 scripts/practice/english-foundation/f2_5.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-foundation"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

FR, RO, GS = "fragments", "run-ons", "grammar-slips"
E, A, D = "easy", "average", "difficult"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


QS = [
    # MCQ
    m(FR, "fragment", E, "Which is a fragment?",
      ("Walking to the shop.", "Yes. No subject and no full verb."),
      [("I walked to the shop.", "Subject + verb: complete."), ("Walk to the shop.", "A command (you understood): complete."), ("She is walking to the shop.", "Complete.")]),
    m(GS, "were", E, "Which is standard English?",
      ("We were late.", "Yes. We takes were."),
      [("We was late.", "Non-standard: we were."), ("We been late.", "Non-standard: we were (or we have been)."), ("We is late.", "We takes are or were.")]),
    m(RO, "splice", A, "Which sentence is a comma splice?",
      ("It was cold, we lit a fire.", "Yes. Two main clauses joined only by a comma."),
      [("It was cold, so we lit a fire.", "Comma + so: correct."), ("Because it was cold, we lit a fire.", "Subordinate clause + main clause: correct."), ("It was cold; we lit a fire.", "Semicolon: correct.")]),
    m(GS, "less", A, "Which is correct?",
      ("There is less traffic today.", "Yes. Traffic can't be counted, so less."),
      [("There are less cars today.", "Cars can be counted: fewer cars."), ("There is fewer traffic today.", "Traffic can't be counted: less."), ("There's less cars today.", "Two problems: there's with a plural, and less with cars.")]),
    m(RO, "however", D, "Which is punctuated correctly?",
      ("We trained hard; however, we lost.", "Yes. However isn't a conjunction, so it follows a semicolon (or a full stop)."),
      [("We trained hard, however, we lost.", "Comma splice: however can't join clauses."),
       ("We trained hard however we lost.", "Run-on: nothing joins the clauses."),
       ("We trained hard, however we lost.", "Still a comma splice.")]),
    m(FR, "deliberate", D, "In which kind of writing could a deliberate fragment be acceptable?",
      ("A tense moment in a short story", "Yes. Writers sometimes use a fragment (\"Silence.\") for effect in creative writing."),
      [("A formal letter of complaint", "Formal writing needs complete sentences."),
       ("A science report", "Reports need complete sentences."),
       ("An exam essay arguing a point", "Arguments need complete sentences to be clear.")]),
    # Tap
    TAP(GS, "tap-negative", E, "Tap the word that makes a double negative.",
        "I didn't see [nobody] at the park.",
        "Didn't + nobody = two negatives. Standard: I didn't see anybody (or I saw nobody)."),
    TAP(RO, "tap-splice", A, "Tap the comma that creates a comma splice.",
        "The film ended late[,] we had to get a taxi home.",
        "Both sides are main clauses. Fix with so, a full stop or a semicolon."),
    TAP(GS, "tap-slips", D, "Tap the three non-standard words.",
        "There's [loads] of reasons why I [done] badly, but I should [of] studied.",
        "Loads is informal (many); done needs have (I did badly); should of → should have."),
    # Sort
    GRID(FR, "sort-complete", E, "Complete sentence or fragment?", ["Complete", "Fragment"],
         [("The rain stopped.", 0), ("After the rain stopped.", 1), ("Stopping at last.", 1), ("Stop!", 0)],
         "After the rain stopped is a stranded subordinate clause; stopping at last has no subject; Stop! is a command."),
    GRID(GS, "sort-fewer-less", A, "Fewer or less?", ["fewer", "less"],
         [("___ money", 1), ("___ coins", 0), ("___ information", 1), ("___ facts", 0)],
         "Coins and facts can be counted; money and information can't."),
    GRID(RO, "sort-errors", D, "Correct, run-on or comma splice?", ["Correct", "Run-on", "Comma splice"],
         [("I was hungry I ate an apple.", 1), ("I was hungry, I ate an apple.", 2), ("I was hungry, so I ate an apple.", 0), ("Being hungry, I ate an apple.", 0), ("I was hungry; therefore, I ate an apple.", 0)],
         "No join = run-on; comma only = splice; comma + so, a participle phrase, or a semicolon before therefore = correct."),
    # Fix
    FIX(FR, "fix-join", E, "Join the fragment to the sentence: \"I love summer. Especially the long evenings.\"",
        ["I love summer, especially the long evenings."], "Join it with a comma: I love summer, especially the long evenings."),
    FIX(GS, "fix-could", E, "Correct the sentence: \"We could of won.\"",
        ["We could have won.", "We could've won."], "Could have (could've), never could of."),
    FIX(RO, "fix-so", A, "Fix the comma splice using *so*: \"The library was closed, we studied at home.\"",
        ["The library was closed, so we studied at home."], "Add so after the comma."),
    FIX(GS, "fix-there-are", A, "Correct the sentence: \"There's three things I want to say.\"",
        ["There are three things I want to say."], "Three things is plural: there are."),
    FIX(RO, "fix-semicolon", D, "Fix the run-on with a semicolon and *therefore*: \"The road was blocked we took a different route.\"",
        ["The road was blocked; therefore, we took a different route."], "Semicolon before therefore, comma after it."),
    FIX(GS, "fix-two", D, "Correct the two mistakes: \"Between you and I, we haven't got no chance.\"",
        ["Between you and me, we haven't got any chance.", "Between you and me, we have no chance.", "Between you and me, we haven't got a chance."],
        "After between, use me; and use one negative.", marks=2),
    # Short
    W(FR, "short-fragment", "short", 2, E, "Explain why \"Because I was tired.\" is not a complete sentence, and fix it. [2]",
      "Because makes it a subordinate clause, and there is no main clause.\nA correct fix that adds a main clause, e.g. \"I went to bed early because I was tired.\""),
    W(RO, "short-ways", "short", 2, A, "Give two different ways to fix the comma splice \"It was late, we went home.\" [2]",
      "One correct fix, e.g. a full stop: It was late. We went home.\nA second, different correct fix, e.g. a conjunction (It was late, so we went home) or a semicolon (It was late; we went home)."),
    W(GS, "short-standard", "short", 3, D, "A character in a story says, \"I ain't done nothing.\" Explain why this is acceptable in dialogue but not in a formal essay. [3]",
      "It is non-standard English (ain't, done without have, and a double negative).\nIn dialogue, non-standard English can show how a character really speaks (their voice or background).\nIn a formal essay, standard English is expected, so it would be marked as an error."),
    # Writing
    W(FR, "write-tension", "writing", 3, E, "Write a short paragraph (3–4 sentences) building tension in a story. Use one deliberate fragment for effect, and make every other sentence complete. [3]",
      "Writes 3–4 sentences that build tension.\nUses exactly one deliberate fragment that creates an effect (e.g. \"Silence.\").\nAll the other sentences are complete and correctly punctuated."),
    W(RO, "write-fix", "writing", 4, A, "Rewrite this paragraph correctly, fixing every run-on and comma splice: \"The festival was amazing, there were bands everywhere we danced all night the food was great, I want to go again.\" [4]",
      "Fixes the comma splice after amazing (full stop, conjunction or semicolon).\nFixes the run-ons (e.g. after everywhere and after night).\nFixes the comma splice after great.\nThe rewritten paragraph keeps the meaning and every sentence is complete."),
    W(GS, "write-formal", "writing", 5, D, "Rewrite this message as a formal email to a teacher, in standard English: \"hi miss, we was gonna hand it in but there's loads of problems, I could of finished it but I didn't have no time\" [5]",
      "Uses a formal greeting and sign-off (e.g. Dear Ms … / Yours sincerely).\nCorrects we was → we were and could of → could have.\nCorrects there's loads of problems → there are several problems (or similar) and removes the double negative.\nReplaces informal words (gonna, loads) with formal ones.\nUses correct capital letters and punctuation in complete sentences."),
    # Structured
    ST(FR, "st-diary", E,
       "Read the diary extract.\n\"Woke up late. Missed the bus. Ran all the way to school. Because I didn't want detention.\"",
       [("mcq", "What is missing from \"Woke up late.\"?",
         [("A subject", True, "Yes. Who woke up? Add I: \"I woke up late.\""),
          ("A verb", False, "Woke is a verb."), ("A full stop", False, "It has one."), ("An adjective", False, "Adjectives aren't needed.")]),
        ("tap", "Tap the first word of the stranded subordinate clause.", "Ran all the way to school. [Because] I didn't want detention.",
         "Because I didn't want detention has no main clause.", 1),
        ("Rewrite the extract in complete sentences.", 2,
         "Adds subjects so each sentence is complete, e.g. \"I woke up late and missed the bus.\"\nJoins the because clause to a main clause, e.g. \"I ran all the way to school because I didn't want detention.\"")]),
    ST(RO, "st-email", A,
       "Read the email.\n\"The trip is on Friday, we leave at eight. Bring a packed lunch, the café will be closed. It might rain bring a coat.\"",
       [("grid", "Is each part a comma splice or a run-on?", ["Comma splice", "Run-on"],
         [("The trip is on Friday, we leave at eight.", 0), ("Bring a packed lunch, the café will be closed.", 0), ("It might rain bring a coat.", 1)],
         "The first two join main clauses with only a comma; the last has no join at all.", 3),
        ("Rewrite the second sentence using *because*.", 1,
         "Bring a packed lunch because the café will be closed."),
        ("Fix the last sentence in two different ways.", 2,
         "One correct fix, e.g. It might rain, so bring a coat.\nA second, different fix, e.g. It might rain. Bring a coat. (or a semicolon)")]),
    ST(GS, "st-review", D,
       "Read the restaurant review.\n\"The service was slow and there was less waiters than tables. Between you and I, the soup was cold. I shouldn't of ordered it. It wasn't nothing special.\"",
       [("tap", "Tap the four non-standard words.", "The service was slow and there [was] [less] waiters than tables. Between you and [I], the soup was cold. I shouldn't [of] ordered it.",
         "There were; fewer waiters; between you and me; shouldn't have.", 4),
        ("mcq", "How should \"It wasn't nothing special\" be written in standard English?",
         [("It wasn't anything special.", True, "Yes. One negative only."),
          ("It wasn't nothing specially.", False, "Still a double negative."),
          ("It was nothing not special.", False, "Two negatives again."),
          ("It weren't anything special.", False, "It takes was.")]),
        ("Explain why non-standard English weakens a review like this.", 2,
         "Errors make the writer seem careless or less knowledgeable.\nSo readers may trust the opinion less, even if the criticism is fair.")]),
]

build("english-foundation", "fixing-sentences", QS)
