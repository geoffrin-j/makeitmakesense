"""IGCSE First Language English 0500, Unit 2, chapter 2.3 Attitudes and opinions: practice bank, including three full
Question 2s (u2_full.py). Run: python3 scripts/practice/igcse-english/u2_3.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-english"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build
from u2_full import ATTITUDE_FULL

E, A, D = "easy", "average", "difficult"
C = "igcse-english"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


def mo(right, *wrongs):
    return [(right, True, "Yes.")] + [(t, False, f) for t, f in wrongs]


AA, AB = "assessing-attitude", "answering-2b"
QS = ATTITUDE_FULL + [
    # ---- MCQ: 2 per level ----
    m(AA, "admittedly", E, "*Admittedly, the new bridge is expensive.* What does *admittedly* show?",
      ("The writer supports the bridge but accepts a weakness", "Yes. A concession."),
      [("The writer is against the bridge", "A concession gives ground; it doesn't switch sides."), ("The writer thinks it's cheap", "They admit it's expensive."), ("Nothing about attitude", "It's a strong attitude signal.")]),
    m(AB, "marks", E, "How many marks is Question 2(b) worth?",
      ("5", "Yes."), [("15", "That's 2(a)."), ("20", "That's the whole of Question 2."), ("2", "No.")]),
    m(AA, "precise", A, "Text: *Yet again, the council has promised to fix the roads. We have heard this before.* Which word best describes the writer's attitude?",
      ("Sceptical", "Yes. *Yet again* and *heard this before* show doubt."),
      [("Delighted", "No praise here."), ("Nostalgic", "Not about fond memories."), ("Neutral", "*Yet again* shows feeling.")]),
    m(AB, "detail", A, "Which detail best supports *the writer admires the nurses*?",
      ("They call the nurses' work \"tireless and quietly heroic\"", "Yes. Evaluative words."),
      [("There are twelve nurses on the ward", "A fact."), ("The ward opened in 2015", "A fact."), ("The nurses work night shifts", "A fact with no judgement.")]),
    m(AA, "layers", D, "Text: *The festival is a joy: the music, the food, the crowds. Of course, the litter afterwards is a disgrace, and the organisers must do better. But those who want it banned have clearly never danced in the square at midnight.* Which assessment is most complete?",
      ("Delighted by the festival, critical of the litter and the organisers, and dismissive of those who want a ban", "Yes. Three sides."),
      [("Positive about the festival", "Only one side."), ("Against the festival because of the litter", "The writer still loves it."), ("Angry with everyone", "Too broad and inaccurate.")]),
    m(AB, "judgement", D, "Which opening sentence for a 2(b) answer is strongest?",
      ("The writer enthusiastically supports the scheme, while admitting it has been slow to start.", "Yes. Precise and two-sided."),
      [("The writer has opinions about the scheme.", "Says nothing."), ("The writer is positive.", "Vague."), ("I agree with the writer about the scheme.", "Your view isn't asked for.")]),
    # ---- Tap: 2 per level ----
    TAP(AA, "tap-praise", E, "Tap the word that shows the writer's admiration.",
        "The volunteers did a [remarkable] job of clearing the beach in a single day.", "*Remarkable* is evaluative."),
    TAP(AB, "tap-concession", E, "Tap the words where the writer admits a weakness in the plan they support.",
        "The plan will save lives. [It is true that] it will cost more than expected.", "A concession."),
    TAP(AA, "tap-scorn", A, "Tap the phrase that shows the writer scorns the opponents.",
        "Wind farms are cheap and clean, whatever [the usual doom-mongers] may say.", "*Doom-mongers* mocks them."),
    TAP(AB, "tap-frustration", A, "Tap the word that shows the writer's frustration.",
        "[Disappointingly], only two schools have taken up the scheme so far.", "*Disappointingly* shows frustration."),
    TAP(AA, "tap-two", D, "Tap the two phrases that show different sides of the writer's attitude: affection and impatience.",
        "I adore this [scruffy, generous little town], but its council's [endless dithering] over the bypass is maddening.",
        "*Scruffy, generous* is affectionate; *endless dithering* is impatient."),
    TAP(AB, "tap-fact", D, "Tap the sentence that is a plain fact and shows no attitude.",
        "The new stadium is a triumph of design. [It holds forty thousand people.] Its critics have simply run out of arguments.",
        "Capacity is a fact; the other sentences judge."),
    # ---- Table: 1 per level ----
    GRID(AA, "sort-sides", E, "Which side of the attitude does each phrase show?", ["Enthusiasm", "Concession", "Dismissing critics"],
         [("\"a brilliant step forward\"", 0), ("\"admittedly, it isn't cheap\"", 1), ("\"the predictable grumbling of a few\"", 2)], "Three sides of one attitude."),
    GRID(AB, "sort-attitude-fact", A, "Shows the writer's attitude, or just a fact?", ["Attitude", "Fact"],
         [("\"a shameful waste of money\"", 0), ("\"the bridge opened in May\"", 1), ("\"astonishingly, nobody was consulted\"", 0), ("\"the project cost two million\"", 1)], "Evaluative words show attitude."),
    GRID(AA, "sort-word", D, "Which precise attitude word fits each sentence?", ["Nostalgic", "Sceptical", "Scornful", "Ambivalent"],
         [("\"Those long summers at my grandmother's still feel like home.\"", 0), ("\"The firm promises zero waste; we have heard such promises before.\"", 1), ("\"The so-called experts clearly haven't read the report.\"", 2), ("\"The tower is magnificent, and a blot on the skyline.\"", 3)],
         "Precise words earn more than *positive* or *negative*."),
    # ---- Fix: 1 per level ----
    FIX(AA, "fix-word-e", E, "Type the one word that means *doubtful, not easily convinced* (it begins with *s* and ends with *-ical*).",
        [["sceptical", "skeptical"]], "*Sceptical* (British spelling).", fmt="text"),
    FIX(AB, "fix-quote", A, "Text: *The plan is, frankly, a shambles.* Type the single word that shows the writer's attitude most strongly.",
        [["shambles"]], "*Shambles* is a damning judgement.", fmt="text"),
    FIX(AA, "fix-word-d", D, "Type the one word that means *having mixed feelings* (it begins with *a*).",
        [["ambivalent"]], "*Ambivalent*.", fmt="text"),
    # ---- Short answers: 2 per level ----
    W(AA, "short-attitude-e", "short", 2, E,
      "Text: *What a wonderful idea the new night bus is! At last, students can get home safely.* What is the writer's attitude to the night bus? Support your answer. [2]",
      "The writer is delighted and strongly supports it, calling it \"wonderful\".\n\"At last\" shows relief after a long wait."),
    W(AB, "short-shape", "short", 2, E,
      "What two things does a top-level 2(b) answer need, according to the mark scheme? [2]",
      "A clear, precise understanding of the writer's attitude.\nRelevant supporting details from the text, explained."),
    W(AA, "short-attitude-a", "short", 3, A,
      "Text: *The museum's new wing is, I admit, beautifully designed. But a building that charges families a day's wages to enter is not a museum for everyone.* Assess the writer's attitude to the new wing. [3]",
      "The writer admires the design, admitting it is \"beautifully designed\".\nThey are critical of the high price, a \"day's wages\" for families.\nOverall they disapprove because it excludes ordinary people: \"not a museum for everyone\"."),
    W(AB, "short-improve", "short", 3, A,
      "A student writes for 2(b): *The writer is positive. \"Great idea.\" \"Huge success.\" \"Well done.\"* Explain three ways to improve the answer. [3]",
      "Give a precise judgement instead of the vague word positive.\nExplain what each quotation shows about the attitude.\nChoose details that show different sides of the attitude, such as any doubts or criticisms."),
    W(AA, "short-attitude-d", "short", 3, D,
      "Text: *Once again the ferry was cancelled. Islanders, endlessly patient, simply shrugged. The company, meanwhile, issued another statement full of regret and empty of plans.* Assess the writer's attitude to the ferry company and to the islanders. [3]",
      "The writer is frustrated with the company, as \"once again\" shows.\nThey are scornful of its statement, \"full of regret and empty of plans\".\nThey admire or sympathise with the islanders, who are \"endlessly patient\"."),
    W(AB, "short-2b", "short", 4, D,
      "Text: *Admittedly, the new school timetable has teething problems: lessons overrun and the canteen queues are long. But students are calmer, teachers say the longer lessons allow real depth, and attendance is up. Those calling for a return to the old system are, frankly, panicking too soon.* Assess the writer's attitude to the new timetable, using three details. [4]",
      "The writer strongly supports the new timetable while admitting some problems.\nThey concede it has \"teething problems\", which suggests they expect the problems to pass.\nThey stress its benefits, such as students being \"calmer\" and attendance being up.\nThey dismiss critics as \"panicking too soon\", showing confidence and impatience."),
    # ---- Structured: 1 per level ----
    ST(AA, "st-cafe", E,
       "Read the extract from Text B.\nThe new café on the corner is a delight. Its coffee is excellent and the staff remember your name. Admittedly, it can be noisy at lunchtime, but that hardly matters.",
       [("mcq", "What is the writer's main attitude to the café?", mo("Delighted", ("Disappointed", "The judgements are positive."), ("Sceptical", "No doubt shown."), ("Indifferent", "*A delight* shows strong feeling."))),
        ("tap", "Tap the word that admits a weakness.", "[Admittedly], it can be noisy at lunchtime.", "A concession."),
        ("Give two details that show the writer likes the café. [2]", 2, "It is \"a delight\" with \"excellent\" coffee.\nThe staff are friendly and \"remember your name\".")]),
    ST(AB, "st-bridge", A,
       "Read the extract from Text B.\nAfter years of delays, the bridge has finally opened, and it is magnificent. Yes, it went over budget. Yes, the opening ceremony was absurdly long. But for the first time, villagers can reach the hospital in minutes rather than hours.",
       [("grid", "Which side of the attitude does each detail show?", ["Frustration", "Delight", "Concession"],
         [("\"After years of delays… finally\"", 0), ("\"it is magnificent\"", 1), ("\"Yes, it went over budget\"", 2)], "Three sides."),
        ("Assess the writer's attitude to the bridge in two sentences. [2]", 2, "The writer is delighted with the bridge, calling it \"magnificent\", after frustration at the delays.\nThey admit its faults, such as going over budget, but think its benefit to villagers matters more."),
        ("mcq", "Why does the writer mention the hospital last?", mo("To end on the most important benefit, outweighing the faults", ("To complain about the hospital", "No."), ("To change the subject", "It supports the main view."), ("Because it is a fact with no attitude", "Its placement shows what matters most.")))]),
    ST(AA, "st-zoo", D,
       "Read the extract from Text B.\nI grew up visiting the city zoo, and I will always be grateful for the wonder it gave me. But wonder is not enough. Many of its animals pace small enclosures in a way that is painful to watch, and its so-called conservation work amounts to a few posters. Zoos that genuinely protect species deserve support; this one does not.",
       [("Assess the writer's attitude to the city zoo. Support your answer with three details. [4]", 4,
         "The writer has mixed feelings, but is mainly critical of the zoo.\nThey are nostalgic and grateful for the \"wonder\" it gave them as a child.\nThey are troubled by the animals' suffering, \"painful to watch\".\nThey are scornful of its \"so-called conservation work\", which is only \"a few posters\"."),
        ("tap", "Tap the phrase that shows the writer is not against all zoos.", "[Zoos that genuinely protect species deserve support]; this one does not.", "The criticism is aimed at this zoo."),
        ("mcq", "What does *so-called* suggest?", mo("The writer doesn't believe the work deserves to be called conservation", ("The work is excellent", "The opposite."), ("The writer is quoting a name", "It's mockery."), ("Nothing", "It's a strong signal.")))]),
]

build(C, "attitudes-opinions", QS)
