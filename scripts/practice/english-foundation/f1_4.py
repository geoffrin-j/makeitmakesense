"""Foundation English 1.4 Vocabulary: practice bank.
Run: python3 scripts/practice/english-foundation/f1_4.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-foundation"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

CX, SY, SH, DT, ID = "meaning-from-context", "synonyms-antonyms", "shades-of-meaning", "dictionary-thesaurus", "idioms"
E, A, D = "easy", "average", "difficult"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


QS = [
    # ---------------- MCQ ----------------
    m(SY, "synonym-happy", E, "Which word is a synonym of *happy*?",
      ("cheerful", "Yes. Cheerful means happy and positive."),
      [("gloomy", "Gloomy is an antonym: sad and dark."), ("angry", "Angry is a different feeling."), ("tired", "Tired is about energy, not mood.")]),
    m(ID, "piece-of-cake", E, "\"The quiz was a piece of cake.\" What does it mean?",
      ("The quiz was very easy", "Yes. It's an idiom meaning very easy."),
      [("There was cake at the quiz", "Idioms don't mean what their words say."),
       ("The quiz was about food", "Read as an idiom, not literally."),
       ("The quiz was short", "The idiom means easy, not short.")]),
    m(CX, "context-timid", E, "\"Unlike his bold sister, Ravi was timid and hid behind his mum.\" What does *timid* mean?",
      ("Shy and easily frightened", "Yes. Unlike signals the opposite of bold, and hiding behind his mum confirms it."),
      [("Brave", "Unlike tells you he's the opposite of his bold sister."),
       ("Tall", "Nothing in the sentence is about height."),
       ("Angry", "Hiding suggests fear, not anger.")]),
    m(SH, "strongest", A, "Which word is the strongest?",
      ("terrified", "Yes. Uneasy, nervous, scared, terrified: terrified is fear at its most extreme."),
      [("nervous", "Nervous is mild fear."), ("uneasy", "Uneasy is the mildest."), ("scared", "Scared is stronger than nervous but weaker than terrified.")]),
    m(DT, "first", A, "Which word comes first in a dictionary?",
      ("abroad", "Yes. a-b-r comes before a-b-s (absent, absolute) and a-c (accent)."),
      [("absent", "a-b-s comes after a-b-r (abroad)."), ("accent", "a-c comes after a-b."), ("absolute", "a-b-s-o comes after a-b-s-e (absent) and a-b-r.")]),
    m(ID, "collocation", A, "Which phrase is a natural collocation?",
      ("make a mistake", "Yes. We make mistakes (and decisions and plans)."),
      [("do a mistake", "We do homework, but make a mistake."),
       ("take a mistake", "We take photos, but make mistakes."),
       ("have a mistake", "We make a mistake.")]),
    m(SH, "connotation", D, "A writer calls a politician's plan *ambitious*. Another calls the same plan *reckless*. What does this show?",
      ("The two writers judge the plan differently: one admires it, one criticises it", "Yes. The same plan, but the connotations show each writer's attitude."),
      [("The plans are different", "It's the same plan; only the words differ."),
       ("The words mean exactly the same", "Their basic meanings overlap, but their connotations are opposite."),
       ("Both writers dislike the plan", "Ambitious has a positive connotation.")]),
    m(CX, "context-sound", D, "\"The doctor said his heart was sound.\" What does *sound* mean here?",
      ("Healthy and in good condition", "Yes. A doctor reporting on a heart means it's healthy."),
      [("Making a noise", "Context rules that out: the doctor is giving a verdict on its health."),
       ("Asleep", "\"Sound asleep\" uses that meaning, but not here."),
       ("Loud", "The sentence isn't about volume.")]),
    m(DT, "thesaurus-bright", D, "You want a synonym for *bright* in \"She is a bright student.\" A thesaurus offers: shining, vivid, clever, sunny. Which fits?",
      ("clever", "Yes. Here bright means intelligent; the others are about light or colour."),
      [("shining", "That's bright as in light (a shining lamp)."),
       ("vivid", "That's bright as in colour (vivid red)."),
       ("sunny", "That's bright as in weather, or a cheerful mood.")]),

    # ---------------- Tap ----------------
    TAP(SY, "tap-antonym", E, "Tap the word that is an antonym of *ancient*.",
        "The [modern] stadium stood next to the ruins of an ancient temple.",
        "Modern (new) is the opposite of ancient (very old)."),
    TAP(ID, "tap-idiom", E, "Tap the first word of the idiom.",
        "I only see my cousins [once] in a blue moon.",
        "\"Once in a blue moon\" means very rarely."),
    TAP(CX, "tap-clue", A, "Tap the word that helps you work out what *parched* means.",
        "After hours in the sun without water, the hikers were parched and desperately [thirsty].",
        "Thirsty restates parched: extremely dry and thirsty. \"Without water\" supports it."),
    TAP(SH, "tap-negative", A, "Tap the two words with a negative connotation.",
        "The [gang] of teenagers [loitered] outside the shop.",
        "Gang suggests a threatening group (group would be neutral); loitered suggests hanging around for no good reason (waited would be neutral)."),
    TAP(SH, "tap-positive", D, "Tap the three words that show the writer admires the chef.",
        "The [talented] chef [carefully] arranged each [exquisite] dish while the waiters rushed past.",
        "Talented, carefully and exquisite all praise the chef's work. Rushed describes the waiters, not the chef."),
    TAP(ID, "tap-cliches", D, "This formal report contains two idioms. Tap the first word of each.",
        "The new library is excellent, but the coffee machine [costs] an arm and a leg and is used [once] in a blue moon.",
        "\"Costs an arm and a leg\" (very expensive) and \"once in a blue moon\" (very rarely) are too casual for a report."),

    # ---------------- Sort ----------------
    GRID(SY, "sort-pairs", E, "Synonyms or antonyms?", ["Synonyms", "Antonyms"],
         [("begin / start", 0), ("cheap / expensive", 1), ("quick / rapid", 0), ("victory / defeat", 1)],
         "Begin/start and quick/rapid mean the same; cheap/expensive and victory/defeat are opposites."),
    GRID(SH, "sort-connotation", A, "Positive or negative connotation?", ["Positive", "Negative"],
         [("thrifty", 0), ("stingy", 1), ("relaxed", 0), ("lazy", 1), ("confident", 0)],
         "Thrifty, relaxed and confident praise; stingy and lazy criticise similar behaviour."),
    GRID(ID, "sort-make-do", D, "Make or do?", ["make", "do"],
         [("___ a plan", 0), ("___ your homework", 1), ("___ a favour", 1), ("___ a noise", 0), ("___ the dishes", 1)],
         "Make a plan, make a noise; do homework, do a favour, do the dishes."),

    # ---------------- Correct it ----------------
    FIX(SY, "fix-collocation", E, "Correct the word that doesn't sound natural: \"I drink powerful coffee every morning.\"",
        ["I drink strong coffee every morning."], "English says strong coffee (and strong tea)."),
    FIX(ID, "fix-formal", A, "\"The repairs cost an arm and a leg.\" Write the one plain word that completes the formal version: \"The repairs were very ___.\"",
        [["expensive", "costly", "dear"]],
        "\"Cost an arm and a leg\" means very expensive; formal writing says so plainly.", fmt="text"),
    FIX(SY, "fix-said", D, "Replace *said* with a more precise verb from: whispered, snapped, pleaded. \"'Please let me come too,' she said.\"",
        ["'Please let me come too,' she pleaded.", "\"Please let me come too,\" she pleaded."],
        "\"Please\" shows she is begging, so pleaded fits best."),

    # ---------------- Short answers ----------------
    W(SY, "short-synonym", "short", 2, E, "Explain what a synonym is and give an example pair. [2]",
      "A synonym is a word with the same or a similar meaning to another word.\nA correct example pair, e.g. big and large."),
    W(CX, "short-clue", "short", 2, E, "\"The path was treacherous, or dangerous, after the storm.\" What does *treacherous* mean, and what clue tells you? [2]",
      "Treacherous means dangerous (unsafe).\nThe clue is the synonym given straight after it: \"or dangerous\"."),
    W(SH, "short-home", "short", 2, A, "Explain why a writer might choose *home* rather than *house*. [2]",
      "Both have the same basic meaning: a building where people live.\nHome has a warmer connotation, suggesting family, comfort and belonging, so it makes the reader feel more emotion."),
    W(DT, "short-thesaurus", "short", 2, A, "Explain one danger of choosing a word from a thesaurus without checking it. [2]",
      "A thesaurus lists words for every meaning of a word (and doesn't explain differences in feeling or formality).\nSo you might choose a word with the wrong meaning or tone for your sentence, e.g. spicy for a hot day."),
    W(SH, "short-swarmed", "short", 3, D, "\"Shoppers swarmed into the store when the doors opened.\" Explain the effect of *swarmed*. [3]",
      "Swarmed means many people moved in quickly together.\nIt is usually used for insects such as bees, so it suggests a huge, uncontrolled crowd.\nThis makes the shoppers seem overwhelming or frantic (and the scene chaotic)."),
    W(CX, "short-strategies", "short", 3, D, "Describe the steps you would take to work out an unfamiliar word in a reading exam. [3]",
      "Look for context clues in the sentence and nearby (definition, synonym, contrast or examples).\nUse word parts (prefix, root, suffix) to get close to the meaning.\nCheck by putting your meaning in place of the word to see if the sentence still makes sense."),

    # ---------------- Writing ----------------
    W(SY, "write-market", "writing", 3, E, "Write three sentences describing a storm, using a precise synonym instead of each of these plain words: *big*, *loud*, *wet*. [3]",
      "Writes three sentences describing a storm.\nReplaces big, loud and wet with precise synonyms (e.g. enormous, deafening, soaked).\nEach synonym is used correctly and sounds natural."),
    W(SH, "write-two-views", "writing", 4, A, "Describe the same busy street twice in two short paragraphs: first so the reader likes it, then so the reader dislikes it. Change mainly your word choices. [4]",
      "Writes two short descriptions of the same street.\nThe first uses words with positive connotations (e.g. lively, bustling, colourful).\nThe second uses words with negative connotations (e.g. chaotic, crammed, noisy).\nThe events stay the same: the difference comes from word choice."),
    W(ID, "write-formal", "writing", 5, D, "Write a formal email (5–6 sentences) to your head teacher asking for a new after-school club. Avoid idioms and casual phrases. [5]",
      "Uses a formal greeting and closing (e.g. Dear Ms … / Yours sincerely).\nClearly states the request and the club wanted.\nGives at least two reasons for the request.\nUses formal vocabulary with no idioms, slang or contractions.\nWritten in clear, accurate, polite sentences."),

    # ---------------- Structured ----------------
    ST(CX, "st-cave", E,
       "Read the passage.\n\"The cave was murky, so dark that we could barely see our hands. A faint, musty smell, like old wet clothes, hung in the air.\"",
       [("mcq", "What does *murky* mean?",
         [("Dark and hard to see through", True, "Yes. \"So dark that we could barely see\" explains it."),
          ("Bright", False, "The sentence says they could barely see."),
          ("Wide", False, "Nothing is said about size."),
          ("Warm", False, "Nothing is said about temperature.")]),
        ("tap", "Tap the word that shows what *musty* smells like.", "A faint, musty smell, like old wet [clothes], hung in the air.",
         "\"Like old wet clothes\" is an example clue: musty means stale and damp.", 1),
        ("Name the kind of context clue used for *murky* and explain how it helps.", 2,
         "It is a restatement (definition) clue: the words after it explain it.\n\"So dark that we could barely see our hands\" tells you murky means very dark.")]),
    ST(SH, "st-review", A,
       "Read the passage.\n\"The new shopping centre is a monstrous concrete box that has swallowed the old market. Crowds of shoppers shuffle past its gloomy windows.\"",
       [("tap", "Tap the three words with a negative connotation.", "The new shopping centre is a [monstrous] concrete box that has [swallowed] the old market. Crowds of shoppers shuffle past its [gloomy] windows.",
         "Monstrous, swallowed and gloomy all make the building seem ugly and threatening.", 3),
        ("mcq", "What is the writer's attitude to the shopping centre?",
         [("Critical: the writer dislikes it", True, "Yes. Almost every word choice is negative."),
          ("Admiring", False, "Monstrous and gloomy aren't praise."),
          ("Neutral", False, "Neutral writing would say large building, not monstrous concrete box."),
          ("Excited", False, "Nothing suggests excitement.")]),
        ("Explain the effect of the word *swallowed*.", 2,
         "Swallowed suggests the centre has eaten up or destroyed the old market, as if it were a monster.\nIt makes the reader see the centre as greedy and threatening, and feel sad about the market's loss.")]),
    ST(ID, "st-letter", D,
       "Read the email.\n\"Dear Mr Tan, At the end of the day, the school trip was a piece of cake to organise, but the coach cost an arm and a leg. I think we should hit the ground running next year. Cheers, Maya\"",
       [("tap", "Tap the first word of each of the three idioms that are wrong for a formal email.", "At the end of the day, the school trip was a [piece] of cake to organise, but the coach [cost] an arm and a leg. I think we should [hit] the ground running next year.",
         "\"A piece of cake\", \"cost an arm and a leg\" and \"hit the ground running\" are idioms. (\"At the end of the day\" is a cliché too.)", 3),
        ("Rewrite the last sentence formally, without the idiom.", 1,
         "A formal rewrite with the same meaning and no idiom, e.g. \"I suggest that we begin our planning early next year.\""),
        ("Give two other changes Maya should make to make the email formal.", 2,
         "Replace the closing \"Cheers\" with a formal one, such as \"Yours sincerely\".\nReplace the other idioms and clichés with plain words, e.g. \"Overall, the trip was easy to organise, but the coach was very expensive.\""),
        ("mcq", "Which meaning of *hit the ground running* is correct?",
         [("Start quickly and effectively", True, "Yes."),
          ("Fall over while running", False, "Read it as an idiom, not literally."),
          ("Run a race", False, "Nothing to do with racing."),
          ("Be very tired", False, "It's about starting well.")])]),
]

build("english-foundation", "vocabulary", QS)
