"""IGCSE First Language English 0500, Unit 2, chapter 2.2 Writing the summary: practice bank, including three full
Question 2s (u2_full.py). Writing tasks are short summaries of a given extract, with a word limit and a check for
copied phrases. Run: python3 scripts/practice/igcse-english/u2_2.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-english"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build
from u2_full import SUMMARY_FULL

E, A, D = "easy", "average", "difficult"
C = "igcse-english"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


def mo(right, *wrongs):
    return [(right, True, "Yes.")] + [(t, False, f) for t, f in wrongs]


SO, S1, OR = "summary-own-words", "summary-120", "organising-summary"

# Extracts for the summary-writing tasks.
X_GARDENS = ("Community gardens are springing up on empty plots in many cities. They give residents without gardens a place to grow "
             "their own fruit and vegetables, which is cheaper and often healthier than buying them. Working outdoors relieves stress, "
             "and gardeners say the hours they spend weeding are the calmest of their week. The gardens also turn neglected land, once "
             "full of rubbish, into green spaces that attract birds and insects.")
X_SLEEP = ("Teenagers need more sleep than most of them get. Lack of sleep makes it harder to concentrate, so lessons are less "
           "productive, and tired students remember less of what they learn. It affects mood too: sleep-deprived teenagers are more "
           "irritable and more likely to feel low. Over time, poor sleep weakens the immune system, so illnesses are caught more easily. "
           "Tired teenagers are also more likely to have accidents, whether on a bicycle or, later, behind the wheel.")
X_MARKET = ("When the old covered market reopened after its restoration, few expected it to succeed. Yet within a year almost every stall "
            "was let. Shoppers come for produce that is fresher than supermarket food and often cheaper, and many enjoy chatting with "
            "traders who know them by name. Young businesses, unable to afford high-street rents, have found affordable space to start "
            "out. The market also hosts evening concerts and festivals, drawing people into a town centre that used to be empty after six. "
            "Nearby cafés and shops report that trade has risen, as market visitors stay on to spend elsewhere.")

QS = SUMMARY_FULL + [
    # ---- MCQ: 2 per level ----
    m(SO, "lifted", E, "Text: *The bridge was in a state of dangerous disrepair.* Which is in own words?",
      ("The bridge was falling apart and unsafe.", "Yes. Own words, same meaning."),
      [("The bridge was in a state of dangerous disrepair.", "Lifted."), ("The bridge was in dangerous disrepair.", "Still lifted."), ("The bridge was old.", "Loses the danger and the damage.")]),
    m(S1, "rules", E, "Which is a rule of the Question 2(a) summary?",
      ("Write in continuous sentences, not notes", "Yes."),
      [("Start with an introduction", "That wastes words."), ("Use bullet points to save words", "Note form isn't allowed."), ("End with your own opinion", "No opinions.")]),
    m(SO, "strength", A, "Text: *Residents were vehemently opposed to the plan.* Which own-words version keeps the meaning?",
      ("Residents strongly objected to the plan.", "Yes. Strong opposition kept."),
      [("Residents had some doubts.", "Far too weak."), ("Residents were vehemently against it.", "Lifted."), ("Residents liked the plan.", "The opposite.")]),
    m(OR, "group", A, "Which is the best grouping for these advantages of electric buses: quiet; no fumes; cheap to run; fewer repairs; comfortable ride?",
      ("Environment (quiet, no fumes); cost (cheap to run, fewer repairs); passengers (comfortable)", "Yes. Related ideas together."),
      [("In the order listed", "That isn't organised by idea."), ("Shortest first", "Length isn't logical."), ("All in one long sentence", "Hard to follow.")]),
    m(S1, "wide-range", D, "Two summaries are both 110 words. Summary X gives 4 ideas with examples; Summary Y gives 10 ideas briefly. Which is likely to score higher for reading, and why?",
      ("Y: the reading mark rewards a wide range of relevant ideas, well selected", "Yes. Examples cost words without earning marks."),
      [("X: examples show understanding", "Examples are support, not extra ideas."), ("Both the same: same length", "Reading marks depend on the range of ideas."), ("X: fewer ideas is more focused", "Focus means relevance, not fewer ideas.")]),
    m(OR, "reader", D, "Why should a summary make sense to someone who hasn't read Text B?",
      ("The writing marks reward clear communication; vague references like *it also failed* confuse that reader", "Yes."),
      [("Because the examiner hasn't read Text B", "The examiner has; the task is to be clear anyway."), ("So you can add explanations of your own", "No: only the text's ideas."), ("It doesn't matter", "Clarity is part of the writing mark.")]),
    # ---- Tap: 1 per level ----
    TAP(S1, "tap-intro", E, "Tap the part of this summary that earns nothing and should be cut.",
        "[In this summary I am going to explain the benefits.] Cycling saves money and keeps people fit.", "An introduction gives no ideas."),
    TAP(SO, "tap-padding", A, "Tap the wordy phrase that could be replaced with one word.",
        "The trial ended [due to the fact that] the money ran out.", "*Because*."),
    TAP(OR, "tap-vague", D, "Tap the word that a reader who hasn't seen Text B couldn't understand.",
        "Farmers lost their crops. [It] also damaged the bridge.", "*It* is unclear: say *the flood*."),
    # ---- Table: 1 per level ----
    GRID(S1, "sort-keep", E, "Keep or cut in a 2(a) summary?", ["Keep", "Cut"],
         [("Many residents feel unsafe at night.", 0), ("I think this is a very important issue.", 1), ("Crime has risen by 4% since 2019, according to police.", 1)], "Ideas stay; opinions and statistics go."),
    GRID(SO, "sort-version", A, "Text: *The museum's collection has been ravaged by damp.* How good is each version?", ["Lifted", "Own words, accurate", "Meaning changed"],
         [("The collection has been ravaged by damp.", 0), ("Damp has badly damaged the exhibits.", 1), ("The museum is a bit wet.", 2)], "Recast, keeping the strength."),
    GRID(OR, "sort-groups", D, "Group these problems of a new airport.", ["Environment", "Local people", "Cost"],
         [("Noise over nearby homes", 1), ("Destruction of wetlands", 0), ("Billions spent by the government", 2), ("Villages must be moved", 1), ("More carbon emissions", 0)],
         "Three groups, each a sentence.", marks=5),
    # ---- Fix: 1 per level ----
    FIX(SO, "fix-because", E, "Replace the wordy phrase with one word and type the sentence: *We stayed in **due to the fact that** it was snowing.*",
        [["We stayed in because it was snowing.", "We stayed in as it was snowing.", "We stayed in since it was snowing."]], "*Because*."),
    FIX(SO, "fix-many", A, "Replace the wordy phrase with one word and type the sentence: ***A large number of** shops have closed.*",
        [["Many shops have closed."]], "*Many*."),
    FIX(OR, "fix-link", D, "Replace the wordy link with one word and type the sentence: *Prices are high. **Another thing the text says is that** wages are low.* (Use *Also,*)",
        [["Prices are high. Also, wages are low.", "Also, wages are low."]], "One-word links save words."),
    # ---- Short answers: 2 per level ----
    W(SO, "short-recast-e", "short", 2, E,
      "Recast in your own words, concisely: *The bus service is infrequent and frequently unreliable.* [2]",
      "Buses don't come very often.\nThey often run late or don't turn up at all."),
    W(S1, "short-marks", "short", 2, E,
      "How are the 15 marks for Question 2(a) split, and what does each part reward? [2]",
      "10 marks are for reading: a wide range of relevant ideas, well selected.\n5 marks are for writing: clear, organised and concise expression in own words."),
    W(SO, "short-recast-a", "short", 3, A,
      "Recast in your own words, concisely: *The scheme was abandoned after costs spiralled and local residents mounted a determined campaign against it.* [3]",
      "The plan was dropped.\nIts costs rose rapidly.\nLocal people fought hard against it."),
    W(OR, "short-why-group", "short", 2, A,
      "Give two reasons why grouping ideas improves a summary. [2]",
      "It makes the summary clearer and easier for the reader to follow.\nRelated ideas can share a sentence, so it is more concise."),
    W(S1, "short-fix-summary", "short", 3, D,
      "A student's summary begins *This text is about plastic and I will summarise it*, uses bullet points, and ends *I think plastic should be banned.* Explain three things they should change. [3]",
      "Cut the introduction, which gives no ideas and wastes words.\nWrite in continuous sentences instead of bullet points.\nRemove the final opinion, as the task asks only for ideas from the text."),
    W(OR, "short-reorder", "short", 3, D,
      "A plan for *the benefits of a city bike scheme* reads: 1 cheaper than taxis; 2 cleaner air; 3 exercise; 4 saves on bus fares; 5 less traffic noise; 6 reduces stress. Group the ideas and write one sentence for one of your groups. [3]",
      "Money: cheaper than taxis and saves on bus fares (1, 4).\nEnvironment: cleaner air and less traffic noise (2, 5); health: exercise and less stress (3, 6).\nA sentence such as: Riders get exercise and feel less stressed."),
    # ---- Writing: summaries to write (2 per level) ----
    W(SO, "write-gardens", "writing", 5, E,
      f"Read the extract and summarise the benefits of community gardens in no more than 50 words, in your own words.\n{X_GARDENS} [5]",
      "Home-grown food is cheaper and healthier.\nGardening outdoors reduces stress.\nNeglected land becomes green space.\nThe gardens attract birds and insects.\nContinuous writing in own words, within 50 words.",
      words=50, source=X_GARDENS),
    W(S1, "write-gardens-120", "writing", 5, E,
      f"Summarise the benefits of community gardens from the extract as continuous writing with no introduction or conclusion, in no more than 40 words.\n{X_GARDENS} [5]",
      "Starts straight with a point: no introduction.\nCovers cheaper and healthier food.\nCovers stress relief.\nCovers improved land and wildlife.\nNo conclusion or opinion; within 40 words.",
      words=40, source=X_GARDENS),
    W(SO, "write-sleep", "writing", 6, A,
      f"Read the extract and summarise the effects of too little sleep on teenagers, in your own words, in no more than 60 words.\n{X_SLEEP} [6]",
      "Harder to concentrate in lessons.\nThey remember less.\nMore irritable and more likely to feel low.\nWeaker immune system, so they fall ill more easily.\nMore likely to have accidents.\nOwn words, continuous writing, within 60 words.",
      words=60, source=X_SLEEP),
    W(OR, "write-sleep-org", "writing", 6, A,
      f"Summarise the effects of too little sleep on teenagers, grouping the ideas (learning, feelings, health and safety), in no more than 60 words.\n{X_SLEEP} [6]",
      "Learning: poorer concentration and memory.\nFeelings: irritable and low.\nHealth: weaker immunity, more illness.\nSafety: more accidents.\nIdeas grouped with brief links.\nOwn words, within 60 words.",
      words=60, source=X_SLEEP),
    W(S1, "write-market", "writing", 8, D,
      f"Read the extract and summarise the benefits of the restored market, in continuous writing, in your own words, in no more than 70 words.\n{X_MARKET} [8]",
      "Food is fresher than in supermarkets.\nFood is often cheaper.\nShoppers enjoy friendly contact with traders.\nNew businesses get affordable space.\nEvening events bring life to the town centre.\nNearby shops and cafés do more business.\nContinuous writing in own words, no examples or opinion.\nConcise: within 70 words.",
      words=70, source=X_MARKET),
    W(OR, "write-market-org", "writing", 8, D,
      f"Summarise the benefits of the restored market, organised into groups (shoppers, businesses, the town), in no more than 70 words.\n{X_MARKET} [8]",
      "Shoppers: fresher food.\nShoppers: cheaper food and friendly traders.\nBusinesses: affordable space for new firms.\nBusinesses: nearby shops and cafés gain trade.\nThe town: evening events revive the centre.\nIdeas grouped, not in the text's order.\nShort links and clear references.\nOwn words, within 70 words.",
      words=70, source=X_MARKET),
    # ---- Structured: 1 per level ----
    ST(SO, "st-library", E,
       "Read the sentence from Text B.\nThe library's opening hours have been drastically reduced, and its once-busy reading room now lies empty for much of the week.",
       [("mcq", "Which word shows how much the hours were cut?", mo("drastically", ("opening", "Not about amount."), ("busy", "Describes the past."), ("week", "No."))),
        ("tap", "Tap the phrase you would need to recast because it's the writer's image.", "its once-busy reading room now [lies empty] for much of the week.", "*Lies empty*: say *is hardly used*."),
        ("Recast the whole sentence in your own words, concisely. [2]", 2, "The library now opens for far fewer hours.\nIts reading room, once full, is often unused.")]),
    ST(S1, "st-check", A,
       "A student's summary: *This article is about volunteering. Volunteering gives people new skills, such as cooking, first aid and coaching. It helps people make friends. In my opinion everyone should volunteer.*",
       [("grid", "Keep or cut?", ["Keep", "Cut"], [("This article is about volunteering.", 1), ("Volunteering gives people new skills", 0), ("such as cooking, first aid and coaching", 1), ("In my opinion everyone should volunteer.", 1)], "Keep only ideas."),
        ("mcq", "What is wrong with *In my opinion everyone should volunteer*?", mo("A summary gives the text's ideas, not your opinion", ("It is too short", "Length isn't the problem."), ("It needs a quotation", "No."), ("It should come first", "It shouldn't be there at all."))),
        ("Rewrite the summary so it follows the 2(a) rules. [2]", 2, "Volunteering gives people new skills.\nIt also helps them make friends.")]),
    ST(OR, "st-order", D,
       "A plan for *the drawbacks of online shopping*: 1 parcels create packaging waste; 2 local shops close; 3 you can't try clothes on; 4 delivery vans add to traffic; 5 high-street jobs are lost; 6 returns are a nuisance.",
       [("grid", "Group the drawbacks.", ["Environment", "Local economy", "Shoppers"], [("Packaging waste", 0), ("Local shops close", 1), ("Can't try clothes on", 2), ("Delivery vans add traffic", 0), ("High-street jobs lost", 1), ("Returns are a nuisance", 2)], "Three groups."),
        ("mcq", "Which link is most concise?", mo("Moreover,", ("Another thing that should be mentioned is that", "Far too long."), ("As well as that, it is also the case that", "Wordy."), ("Something else the text says is", "Empty."))),
        ("Write the drawbacks as three grouped sentences. [3]", 3, "Packaging and delivery vans harm the environment.\nLocal shops close and high-street jobs disappear.\nShoppers can't try clothes on and find returns a nuisance.")]),
]

build(C, "writing-summary", QS)
