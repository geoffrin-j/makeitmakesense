"""IGCSE First Language English 0500, Unit 2, chapter 2.1 Selecting ideas: practice bank.
Run: python3 scripts/practice/igcse-english/u2_1.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-english"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

E, A, D = "easy", "average", "difficult"
C = "igcse-english"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


def mo(right, *wrongs):
    return [(right, True, "Yes.")] + [(t, False, f) for t, f in wrongs]


RP, CE = "relevant-points", "cutting-examples"
QS = [
    # ---- MCQ: 2 per level ----
    m(RP, "text-b", E, "Which text is the Question 2 summary based on?",
      ("Text B", "Yes."), [("Text A", "That's Question 1."), ("Text C", "That's Questions 3 and 4."), ("All three texts", "Only Text B.")]),
    m(CE, "example", E, "Text: *Sport builds confidence. For example, my cousin became far more outgoing after joining a team.* What should a summary keep?",
      ("Sport builds confidence", "Yes. The cousin is an example."),
      [("The cousin's story", "An anecdote: cut it."), ("Both sentences", "The second only supports the first."), ("Neither", "The first is a relevant idea.")]),
    m(RP, "focus", A, "Question: *What are the reasons why the festival was cancelled?* Which idea is relevant?",
      ("Ticket sales were far lower than expected", "Yes. A reason for cancelling."),
      [("Last year's festival was a great success", "Not a reason for cancelling."), ("The festival began in 1998", "Background, not a reason."), ("Many people were disappointed", "A result, not a reason.")]),
    m(CE, "repeat", A, "Text: *The bridge is unsafe. Its supports are crumbling. Engineers say it could collapse. Frankly, it is a danger to anyone who crosses it.* How many distinct ideas for *the problems of the bridge*?",
      ("Two: it is unsafe and could collapse; its supports are crumbling", "Yes. Unsafe, danger and could collapse repeat one idea; crumbling supports is the cause."),
      [("Four: one per sentence", "Several sentences repeat the same idea."), ("One", "The crumbling supports add a separate idea."), ("Five", "Fewer than there are sentences.")]),
    m(RP, "hidden", D, "Question: *What are the advantages of living in a small town?* Text: *Everyone knows the baker by name, and if you fall ill, a neighbour will be round with soup before you've phoned anyone.* What relevant idea is hidden here?",
      ("Small towns have a close, caring community", "Yes. It isn't labelled as an advantage, but it is one."),
      [("Small towns have good bakers", "Too literal."), ("Illness is common in small towns", "Misreads the example."), ("There's no relevant idea", "There is: community support.")]),
    m(CE, "umbrella", D, "Text: *The park now has otters, kingfishers, herons and several kinds of rare dragonfly.* Best umbrella point for a summary of the park's benefits?",
      ("It has attracted a wide range of wildlife, including rare species", "Yes. One idea, briefly."),
      [("It has otters, kingfishers, herons and dragonflies", "A list: lifted and wordy."), ("It has otters", "Loses most of the idea."), ("It is a park", "Says nothing.")]),
    # ---- Tap: 2 per level ----
    TAP(RP, "tap-adv", E, "Question: *What are the advantages of the new cycle lanes?* Tap the advantage.",
        "The lanes cost a great deal to build, but [cyclists now feel much safer on busy roads].", "Building cost is a disadvantage."),
    TAP(CE, "tap-example", E, "Tap the example that should be cut from a summary.",
        "Reading for pleasure improves vocabulary; [one study followed 2,000 children for ten years].", "The study is support, not an idea."),
    TAP(RP, "tap-turn", A, "Tap the word that signals the text is turning to the other side of the argument.",
        "Solar panels lower electricity bills. [However], they can be costly to install.", "*However* signals a switch."),
    TAP(CE, "tap-repeat", A, "Question: *What are the problems with the old hospital?* Tap the sentence that only repeats an earlier idea.",
        "The wards are badly overcrowded. Patients wait hours to be seen. [There are simply too many patients for the space.]", "Overcrowding again."),
    TAP(RP, "tap-two", D, "Question: *Why do some people oppose the new dam?* Tap the two relevant ideas.",
        "The dam will supply power to thousands of homes, yet [it will flood three villages] and [fish will no longer be able to swim upstream to breed].",
        "Supplying power is an argument for the dam."),
    TAP(CE, "tap-quote", D, "Question: *What are the benefits of learning a second language?* Tap the part a summary should cut.",
        "Learning another language can improve memory, [and as Professor Adeyemi put it, \"the bilingual brain is a well-exercised brain\"].",
        "The expert's name and quotation are support, and lifting them wastes words."),
    # ---- Table: 2 per level ----
    GRID(RP, "sort-focus", E, "Question: *What are the disadvantages of tourism for the island?* Relevant or not?", ["Relevant", "Not relevant"],
         [("Beaches are crowded and littered.", 0), ("Hotels have created many jobs.", 1), ("Rents have risen beyond what locals can pay.", 0)], "Jobs are an advantage."),
    GRID(CE, "sort-support", E, "Idea or support?", ["Idea", "Support"],
         [("Trees reduce flooding.", 0), ("In 2015, a town lost 200 homes to floods after its forest was cleared.", 1), ("Trees provide homes for wildlife.", 0)], "The 2015 town is an example."),
    GRID(RP, "sort-side", A, "Question: *What are the arguments for a later school start?* For or against?", ["For (relevant)", "Against (not relevant)"],
         [("Teenagers' body clocks make early mornings hard.", 0), ("Parents would struggle to get to work.", 1), ("Students would be more alert in lessons.", 0), ("After-school clubs would finish in the dark.", 1)],
         "Only arguments for are relevant."),
    GRID(CE, "sort-cut", A, "Keep or cut in a summary of *why the market is popular*?", ["Keep", "Cut"],
         [("Its produce is fresh and cheap.", 0), ("\"I come every Saturday,\" says shopper Ravi.", 1), ("It has a friendly atmosphere.", 0), ("It opened in 1952.", 1)],
         "Quotations and dates are support or background."),
    GRID(RP, "sort-hidden", D, "Question: *What are the advantages of remote working for employers?* Relevant or not?", ["Relevant", "Not relevant"],
         [("Companies need smaller, cheaper offices.", 0), ("Staff save hours of commuting.", 1), ("Firms can hire talented people from anywhere.", 0), ("Some workers feel lonely.", 1)],
         "Saving commuting time benefits staff, not employers: read the focus closely."),
    GRID(CE, "sort-same", D, "Question: *What are the problems of plastic packaging?* Are these pairs one idea or two?", ["One idea", "Two ideas"],
         [("It takes centuries to break down / It stays in the environment for hundreds of years", 0), ("It harms sea creatures / It is hard to recycle", 1), ("Most is used only once / It is thrown away after a single use", 0)],
         "Same idea in different words counts once."),
    # ---- Fix: 1 per level ----
    FIX(CE, "fix-umbrella-e", E, "Type one umbrella word for: *apples, mangoes, bananas and grapes*.",
        [["fruit", "fruits"]], "One word covers the list.", fmt="text"),
    FIX(CE, "fix-umbrella-a", A, "Type one umbrella word for: *floods, droughts, storms and heatwaves*.",
        [["extreme weather", "weather", "disasters", "natural disasters", "extreme weather events"]], "One phrase covers them.", fmt="text"),
    FIX(CE, "fix-umbrella-d", D, "Type a two-word umbrella phrase for: *doctors, nurses, paramedics and pharmacists*.",
        [["health workers", "healthcare workers", "medical staff", "health professionals", "medical workers", "healthcare staff", "medical professionals"]], "e.g. *health workers*.", fmt="text"),
    # ---- Short answers: 2 per level ----
    W(RP, "short-focus", "short", 2, E,
      "Question: *What are the benefits of school trips?* Text: *Trips bring lessons to life. They are expensive to organise. Pupils often make new friends on them.* Give the two relevant ideas. [2]",
      "Trips make lessons more real and memorable.\nPupils make new friends on them."),
    W(CE, "short-cut", "short", 2, E,
      "Text: *Pets reduce stress. Owners of dogs, cats and even goldfish report feeling calmer. One woman said stroking her cat was better than any medicine.* What should a summary keep, and what should it cut? [2]",
      "Keep the idea that pets reduce stress or make owners calmer.\nCut the list of animals and the woman's comment, which are only examples."),
    W(RP, "short-method", "short", 3, A,
      "Explain three steps for finding the relevant ideas in Text B before writing the summary. [3]",
      "Underline the focus words of the question, such as the arguments against.\nRead Text B and mark every idea that answers that focus, wherever it appears.\nCheck each idea really answers this question and cross out ideas from the other side."),
    W(CE, "short-umbrella", "short", 2, A,
      "Text: *The storm brought down power lines, flooded the underground railway, closed the airport and shut every school.* Write one umbrella point for a summary, and explain why it is better than the list. [2]",
      "The storm disrupted transport, power and schools across the city.\nIt gives the whole idea in fewer words, leaving space for other ideas."),
    W(RP, "short-other-side", "short", 3, D,
      "Question: *What are the drawbacks of the new shopping centre?* A student's plan includes: *more choice for shoppers*, *traffic jams*, *small shops closing*, *new jobs*. Which belong in the summary, and why? [3]",
      "Traffic jams and small shops closing are drawbacks, so they belong.\nMore choice and new jobs are advantages, so they do not answer the question.\nIncluding them wastes words and shows weak selection."),
    W(CE, "short-statistic", "short", 3, D,
      "Text: *Microplastics are now everywhere: they have been found in 94% of tap water samples tested in one survey, in Arctic snow, and in the bodies of fish we eat.* Write the idea concisely for a summary of the problems of microplastics, and explain what you left out and why. [3]",
      "Tiny pieces of plastic have spread everywhere, even into drinking water and food.\nThe percentage and the particular places were left out.\nThey are support or examples, not new ideas, and would waste words."),
    # ---- Structured: 1 per level ----
    ST(RP, "st-library", E,
       "Read the extract from Text B.\nThe town's library is busier than ever. It offers free internet, which many families can't afford at home. Older residents attend its computer classes. However, the building is cold in winter and the roof leaks.",
       [("mcq", "Which idea is NOT a benefit of the library?", mo("The roof leaks", ("Free internet", "A benefit."), ("Computer classes", "A benefit."), ("It is busy", "Shows it's valued."))),
        ("tap", "Tap the word that signals a switch to problems.", "Older residents attend its computer classes. [However], the building is cold.", "*However* turns to the other side."),
        ("Give two benefits of the library for a summary. [2]", 2, "It offers free internet to families who can't afford it.\nIt runs computer classes for older people.")]),
    ST(CE, "st-coffee", A,
       "Read the extract from Text B.\nCoffee farmers are struggling. Prices have fallen sharply: in one region, a sack that once earned enough to feed a family for a week now pays for two days. Many farmers' children are leaving for the cities. As one grower told me, \"There is no future here for them.\" Extreme weather is also ruining harvests.",
       [("grid", "Idea or support?", ["Idea", "Support"], [("Prices have fallen sharply", 0), ("A sack once fed a family for a week", 1), ("\"There is no future here for them\"", 1), ("Extreme weather ruins harvests", 0)], "Keep ideas, cut support."),
        ("tap", "Tap the grower's quotation, which a summary should cut.", "As one grower told me, \"[There is no future here for them].\"", "Quotations are support."),
        ("Write the problems facing coffee farmers as three concise summary points. [3]", 3, "Coffee prices have dropped steeply.\nYoung people are leaving farming for the cities.\nBad weather is destroying crops.")]),
    ST(RP, "st-zoo", D,
       "Read the extract from Text B.\nZoos, their defenders say, protect endangered species through breeding programmes, and some animals have been returned to the wild. Critics reply that most zoo animals belong to species in no danger at all, and that many suffer stress in small enclosures. Zoos also teach millions of visitors about wildlife, though how much they learn is disputed.",
       [("grid", "Question: *What are the arguments against zoos?* Relevant or not?", ["Relevant", "Not relevant"],
         [("Most zoo animals are not endangered", 0), ("Breeding programmes protect species", 1), ("Animals suffer stress in small spaces", 0), ("Visitors learn about wildlife", 1)], "Only the critics' arguments."),
        ("Explain why *though how much they learn is disputed* could add a relevant idea to a summary of the arguments against zoos. [2]", 2,
         "It suggests the educational benefit of zoos may be exaggerated.\nSo it can count as an argument against zoos, even though it appears in a sentence about their advantages."),
        ("mcq", "What does this extract show about where relevant ideas appear?", mo("They can be anywhere, even inside sentences about the other side", ("Only at the start", "Not here."), ("Only after *however*", "One is hidden in a positive sentence."), ("Only in the last paragraph", "No.")))]),
]

build(C, "selecting-ideas", QS)
