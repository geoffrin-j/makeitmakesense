"""Foundation English 2.4 More verb forms: practice bank.
Run: python3 scripts/practice/english-foundation/f2_4.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-foundation"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

AP, MV, CD = "active-passive", "modal-verbs", "conditionals"
E, A, D = "easy", "average", "difficult"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


QS = [
    # MCQ
    m(AP, "passive", E, "Which sentence is passive?",
      ("The cake was eaten.", "Yes. Was (be) + eaten (participle): the cake received the action."),
      [("We ate the cake.", "Active: we did the eating."), ("The cake was delicious.", "Was + an adjective: no action at all."), ("We were eating the cake.", "Be + -ing: active continuous.")]),
    m(MV, "must", E, "\"You ___ wear a seatbelt. It's the law.\"",
      ("must", "Yes. Must shows it's necessary."),
      [("might", "Might is only possibility."), ("don't have to", "That means it's optional."), ("could", "Could suggests a possibility or option.")]),
    m(CD, "first", A, "\"If you ___ hard, you'll pass.\"",
      ("work", "Yes. First conditional: if + present, will."),
      [("will work", "No will in the if clause."), ("worked", "That makes it a second conditional, which needs would."), ("had worked", "That's the third conditional pattern.")]),
    m(MV, "dont-have-to", A, "\"You don't have to bring lunch.\" What does it mean?",
      ("Bringing lunch is optional", "Yes. Don't have to = not necessary."),
      [("You're not allowed to bring lunch", "That would be mustn't."),
       ("You should bring lunch", "Should gives advice to do it."),
       ("You brought lunch", "It isn't about the past.")]),
    m(CD, "were", D, "Which is the most formal, correct second conditional?",
      ("If I were you, I would apologise.", "Yes. In formal English, were is used with I in second conditionals."),
      [("If I was you, I will apologise.", "The result needs would, and formal English uses were."),
       ("If I would be you, I would apologise.", "No would in the if clause."),
       ("If I am you, I would apologise.", "The second conditional uses the past form: were.")]),
    m(AP, "hide", D, "A report says: \"The decision was taken to close the library.\" What effect does the passive have?",
      ("It hides who made the decision", "Yes. The passive lets the writer leave out the doer, so nobody is named as responsible."),
      [("It shows the library made the decision", "The library is what's being closed, not who decided."),
       ("It makes the sentence shorter than the active", "That's not its main effect here: it removes the doer."),
       ("It shows the decision is in the future", "Was taken is past.")]),
    # Tap
    TAP(AP, "tap-passive", E, "Tap both words of the passive verb.",
        "The new bridge [was] [opened] by the mayor.",
        "Was (be) + opened (participle) is the passive verb.", marks=1),
    TAP(MV, "tap-could-of", A, "Tap the word that is wrong.",
        "We could [of] won if we had trained harder.",
        "It's could have won (could've), never could of."),
    TAP(CD, "tap-would", D, "Tap the word in the if clause that is wrong.",
        "If I [would] have seen the sign, I would have stopped.",
        "Third conditional: If I had seen the sign… Would belongs only in the result clause."),
    # Sort
    GRID(MV, "sort-certainty", E, "How sure is the speaker?", ["Almost certain", "Possible", "Almost certainly not"],
         [("She must be home.", 0), ("She might be home.", 1), ("She can't be home.", 2), ("She could be home.", 1)],
         "Must = deduction (almost certain); might/could = possible; can't = almost certainly not."),
    GRID(CD, "sort-cond", A, "Which conditional is it?", ["Zero", "First", "Second", "Third"],
         [("If you drop glass, it breaks.", 0), ("If I finish early, I'll call you.", 1), ("If I were taller, I'd play basketball.", 2), ("If she had asked, I would have helped.", 3)],
         "Present + present; present + will; past + would; had + would have."),
    GRID(AP, "sort-voice", D, "Active or passive?", ["Active", "Passive"],
         [("The results will be published tomorrow.", 1), ("The school will publish the results.", 0), ("The cat has been fed.", 1), ("Someone has fed the cat.", 0), ("The thief was being chased.", 1)],
         "Be (any tense) + past participle is passive: will be published, has been fed, was being chased."),
    # Fix
    FIX(AP, "fix-active", E, "Rewrite in the active voice: \"The song was written by Ama.\"",
        ["Ama wrote the song."], "The doer becomes the subject: Ama wrote the song."),
    FIX(MV, "fix-should-have", E, "Correct the sentence: \"I should of called you.\"",
        ["I should have called you.", "I should've called you."], "Should have (should've), not should of."),
    FIX(CD, "fix-will", A, "Correct the sentence: \"If it will snow, school will close.\"",
        ["If it snows, school will close."], "No will in the if clause: If it snows…"),
    FIX(AP, "fix-passive", A, "Rewrite in the passive, leaving out the doer: \"Someone cleaned the classroom.\"",
        ["The classroom was cleaned."], "Object first, was + participle, and the unknown someone can go: The classroom was cleaned."),
    FIX(CD, "fix-third", D, "Correct the two mistakes: \"If we would have known, we will have come.\"",
        ["If we had known, we would have come."], "Third conditional: if + had + participle, would have + participle.", marks=2),
    FIX(MV, "fix-mustnt", D, "Rewrite with the right modal so it means \"not allowed\": \"You don't have to use phones in the exam.\"",
        ["You mustn't use phones in the exam.", "You must not use phones in the exam."], "Not allowed = mustn't. Don't have to means it's only optional."),
    # Short
    W(AP, "short-why-passive", "short", 2, E, "Give one reason a writer might use the passive voice, with an example. [2]",
      "A correct reason, e.g. the doer is unknown, unimportant or obvious, or the writer wants to focus on what was affected.\nA matching passive example, e.g. \"My bike was stolen.\""),
    W(MV, "short-should-must", "short", 2, A, "Explain the difference between \"You should see a doctor\" and \"You must see a doctor\". [2]",
      "Should gives advice: it's a good idea, but the choice is yours.\nMust shows it's necessary or urgent: there's no real choice."),
    W(CD, "short-second-third", "short", 3, D, "Explain the difference between \"If I had a bike, I would cycle to school\" and \"If I had had a bike, I would have cycled to school.\" [3]",
      "The first is a second conditional: it imagines the present (I don't have a bike now).\nThe second is a third conditional: it imagines a different past (I didn't have a bike then).\nSo the first is about now (or the future); the second is about a past that can't change."),
    # Writing
    W(MV, "write-rules", "writing", 3, E, "Write three rules for a school trip, using *must*, *should* and *don't have to* once each. [3]",
      "Uses must correctly for a rule that is necessary.\nUses should correctly for advice.\nUses don't have to correctly for something optional."),
    W(CD, "write-if", "writing", 4, A, "Write four sentences about the future of your town, one for each conditional (zero, first, second, third). [4]",
      "Writes a correct zero conditional (if + present, present).\nWrites a correct first conditional (if + present, will).\nWrites a correct second conditional (if + past, would).\nWrites a correct third conditional (if + had + participle, would have + participle)."),
    W(AP, "write-report", "writing", 5, D, "Write a short report (5–6 sentences) of a science experiment, such as growing seeds in different light. Use the passive voice for the method. [5]",
      "Describes a clear experiment and what was tested.\nUses the passive voice for the method steps (e.g. The seeds were planted…).\nUses correct passive forms (be + past participle) in the right tense.\nIncludes a result or conclusion.\nUses a formal, objective tone."),
    # Structured
    ST(AP, "st-news", E,
       "Read the news item.\n\"A rare painting was stolen from the city museum last night. The alarm was not triggered. Police are questioning the night guard.\"",
       [("tap", "Tap both words of the first passive verb.", "A rare painting [was] [stolen] from the city museum last night.",
         "Was (be) + stolen (participle): the painting received the action.", 1),
        ("mcq", "Why does the writer use the passive in the first sentence?",
         [("The thief is unknown", True, "Yes. Nobody knows who stole it, so the passive focuses on the painting."),
          ("To hide the museum's name", False, "The museum is named."),
          ("Because it's in the future", False, "Was stolen is past."),
          ("To show the painting stole something", False, "The painting received the action.")]),
        ("Is \"Police are questioning the night guard\" active or passive? Explain.", 2,
         "It is active, because the subject (the police) is doing the questioning.\nThe verb are questioning is be + -ing (the present continuous), not be + past participle, so it is not passive.")]),
    ST(MV, "st-advice", A,
       "Read the advice from a camping guide.\n\"You must tell someone where you're going. You should pack a torch. You don't have to bring a tent: shelters are provided. You mustn't light fires outside the marked areas.\"",
       [("grid", "What does each modal show?", ["Necessary", "Advice", "Optional", "Not allowed"],
         [("must tell", 0), ("should pack", 1), ("don't have to bring", 2), ("mustn't light", 3)],
         "Must = necessary; should = advice; don't have to = optional; mustn't = not allowed.", 4),
        ("mcq", "Why does the guide use *must* for telling someone where you're going?",
         [("It's essential for safety", True, "Yes. Must makes it a requirement, not a suggestion."),
          ("It's a nice idea but optional", False, "That would be should or could."),
          ("It isn't allowed", False, "That's mustn't."),
          ("It might happen", False, "Must here is about obligation, not possibility.")]),
        ("Explain why the writer uses *don't have to* rather than *mustn't* for the tent.", 2,
         "Don't have to means it isn't necessary, because shelters are provided.\nMustn't would mean tents are forbidden, which isn't what the writer means.")]),
    ST(CD, "st-regret", D,
       "Read the passage.\n\"If I had checked the timetable, I would have caught the train. Now I'm stuck here. If the next train comes soon, I'll still make the meeting. If I lived closer, none of this would happen.\"",
       [("grid", "Which conditional is each sentence?", ["First", "Second", "Third"],
         [("If I had checked the timetable…", 2), ("If the next train comes soon…", 0), ("If I lived closer…", 1)],
         "Had + would have (third); present + will (first); past + would (second).", 3),
        ("mcq", "Which sentence shows something that can still happen?",
         [("If the next train comes soon, I'll still make the meeting.", True, "Yes. The first conditional is a real future possibility."),
          ("If I had checked the timetable, I would have caught the train.", False, "That's about the past: it can't change."),
          ("If I lived closer, none of this would happen.", False, "That's imaginary: the speaker doesn't live closer."),
          ("Now I'm stuck here.", False, "That isn't a conditional.")]),
        ("Explain what the first sentence tells us about what actually happened.", 2,
         "It is a third conditional, imagining a different past.\nIn reality the speaker didn't check the timetable and so missed the train.")]),
]

build("english-foundation", "verb-forms", QS)
