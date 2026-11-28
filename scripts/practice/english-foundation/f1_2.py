"""Foundation English 1.2 Building words: practice bank.
Run: python3 scripts/practice/english-foundation/f1_2.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-foundation"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

PR, SU, RO = "prefixes", "suffixes", "roots"
E, A, D = "easy", "average", "difficult"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


QS = [
    # ---------------- MCQ ----------------
    m(PR, "re", E, "What does *re-* mean in *rewrite* and *rebuild*?",
      ("again", "Yes. To rewrite is to write again."),
      [("before", "That's pre- (preview)."), ("not", "That's un-, dis- or in-."), ("under", "That's sub- (subway).")]),
    m(SU, "joyful", E, "Which word means \"full of joy\"?",
      ("joyful", "Yes. -ful means full of."),
      [("joyless", "-less means without: joyless is the opposite."),
       ("joyfully", "This is the adverb: it describes how something is done (she sang joyfully)."),
       ("enjoyment", "This is a noun for the feeling, not a word meaning full of joy.")]),
    m(RO, "destruction", A, "*Struct* means build. Which word means \"the act of tearing something down\"?",
      ("destruction", "Yes. De- (down, undo) + struct + -ion (the act of)."),
      [("construction", "Con- (together) + struct: building up, the opposite."),
       ("structure", "A structure is something that has been built."),
       ("instructor", "An instructor builds knowledge in someone: a teacher.")]),
    m(PR, "irregular", A, "Which word is spelt correctly?",
      ("irregular", "Yes. Before r, the \"not\" prefix in- becomes ir-, so you get a double r."),
      [("inregular", "In- changes to ir- before an r."),
       ("unregular", "This word takes the ir- form of in-, not un-."),
       ("iregular", "Ir + regular keeps both r's.")]),
    m(SU, "happiness", D, "Which word is spelt correctly?",
      ("happiness", "Yes. Happy ends in consonant + y, so the y changes to i before -ness."),
      [("happyness", "When a word ends in consonant + y, the y changes to i: happiness."),
       ("hapiness", "The root is happy, with two p's; the suffix doesn't change that."),
       ("happines", "The suffix is -ness, with two s's.")]),
    m(RO, "chron", D, "*Chron* means time. What is a *chronological* account of events?",
      ("One told in the order the events happened", "Yes. It follows time order: first, next, last."),
      [("One told in the order of importance", "That would be ranked order, not time order."),
       ("A very long account", "Chron is about time order, not length."),
       ("A made-up account", "Nothing in the parts suggests made-up: chron- is time.")]),

    # ---------------- Tap ----------------
    TAP(PR, "tap-again", E, "Tap the two words with a prefix meaning \"again\".",
        "She had to [rewrite] her essay and [restart] her laptop twice.",
        "Rewrite and restart both use re- (again). Laptop is a compound word, with no prefix."),
    TAP(SU, "tap-adjectives", A, "Tap the three adjectives made with a suffix.",
        "The [helpful] guide led us along a [dangerous] path to a [peaceful] lake.",
        "Help + -ful, danger + -ous, peace + -ful. Guide, path and lake are nouns."),
    TAP(RO, "tap-port", D, "Tap the three words that share a root meaning \"carry\".",
        "The [porter] loaded the van, ready to [transport] the [portable] stage to the next town.",
        "Porter, transport and portable all contain port (carry). Ready, stage and town don't."),

    # ---------------- Sort / tick tables ----------------
    GRID(PR, "sort-meanings", E, "What does the prefix mean in each word?", ["not", "again", "before", "wrongly"],
         [("unkind", 0), ("replay", 1), ("preheat", 2), ("misread", 3)],
         "Un- not, re- again, pre- before, mis- wrongly."),
    GRID(SU, "sort-classes", E, "Is each word a noun or an adjective?", ["Noun", "Adjective"],
         [("enjoyment", 0), ("careless", 1), ("creation", 0), ("famous", 1)],
         "-ment and -tion make nouns; -less and -ous make adjectives."),
    GRID(PR, "sort-negative", A, "Which prefix makes each word mean \"not\"?", ["im-", "il-", "ir-", "un-"],
         [("___possible", 0), ("___logical", 1), ("___relevant", 2), ("___afraid", 3), ("___mature", 0)],
         "Im- before p and m (impossible, immature), il- before l (illogical), ir- before r (irrelevant); afraid takes un-."),
    GRID(RO, "sort-roots", A, "What does the root in each word mean?", ["see", "hear", "write", "build"],
         [("vision", 0), ("audience", 1), ("autograph", 2), ("structure", 3)],
         "Vis (see), aud (hear), graph (write), struct (build)."),
    GRID(SU, "sort-able-ible", D, "Which ending completes each word?", ["-able", "-ible"],
         [("comfort___", 0), ("terr___", 1), ("enjoy___", 0), ("poss___", 1), ("depend___", 0)],
         "Comfort, enjoy and depend are whole words, so -able; terr- and poss- can't stand alone, so -ible: terrible, possible."),
    GRID(RO, "sort-aud", D, "Does each word share the root *aud* (hear)?", ["Shares the root", "Does not"],
         [("audible", 0), ("auditorium", 0), ("audacious", 1), ("audio", 0)],
         "Audible, auditorium (a hall where people listen) and audio all come from aud, to hear. Audacious (very bold) comes from a different Latin word meaning bold: same letters, different root."),

    # ---------------- Correct it ----------------
    FIX(PR, "fix-unnecessary", E, "Correct the spelling mistake: \"We had to rewrite the unnecesary paragraph.\"",
        ["We had to rewrite the unnecessary paragraph."],
        "Un + necessary keeps every letter of the root: unnecessary (one c, double s)."),
    FIX(SU, "fix-ful", E, "Correct the spelling mistake: \"The view was beautifull.\"",
        ["The view was beautiful."],
        "The suffix -ful has one l: beautiful."),
    FIX(SU, "fix-happiness", A, "Correct the spelling mistake: \"Her happyness was obvious.\"",
        ["Her happiness was obvious."],
        "Consonant + y changes to i before a suffix: happy → happiness."),
    FIX(PR, "fix-il-ir", A, "Correct the two spelling mistakes: \"The answer was inlogical and iresponsible.\"",
        ["The answer was illogical and irresponsible."],
        "In- becomes il- before l and ir- before r, keeping the root whole: illogical, irresponsible.", marks=2),
    FIX(RO, "fix-creator", D, "Correct the two spelling mistakes: \"The creater of the new desine was proud.\"",
        ["The creator of the new design was proud."],
        "Create + -or = creator. Design has a silent g, which you can hear in its family member designation.", marks=2),
    FIX(PR, "fix-disagree", D, "Correct the two spelling mistakes: \"He dissagreed about the mispelled sign.\"",
        ["He disagreed about the misspelled sign.", "He disagreed about the misspelt sign."],
        "Dis + agreed = disagreed (one s); mis + spelled = misspelled (two s's).", marks=2),

    # ---------------- Short answers ----------------
    W(PR, "short-prefix", "short", 2, E, "Explain what a prefix is, and give an example of a prefix that means \"not\". [2]",
      "A prefix is a group of letters added to the start of a word to change its meaning.\nA correct example of a \"not\" prefix in a word, e.g. un- in unkind (or dis-, in-, im-, il-, ir-)."),
    W(SU, "short-ness", "short", 2, A, "Explain how adding *-ness* changes the word *dark*, and give another example of the same suffix. [2]",
      "Adding -ness turns the adjective dark into the noun darkness.\nAnother correct example, e.g. kind → kindness or sad → sadness."),
    W(RO, "short-transatlantic", "short", 3, D, "Use the parts of the word to explain the meaning of *transatlantic*. [3]",
      "Trans- means across.\nAtlantic refers to the Atlantic Ocean.\nSo transatlantic means crossing the Atlantic Ocean, e.g. a flight between Europe and America."),

    # ---------------- Writing ----------------
    W(SU, "write-place", "writing", 3, E, "Write three sentences about a place you know well. Use at least three words with suffixes (for example -ful, -less, -ness, -ment). [3]",
      "Writes three complete sentences about one place.\nUses at least three different words with suffixes correctly.\nSpells the suffixes correctly (for example one l in -ful)."),
    W(PR, "write-mistake", "writing", 4, A, "Write a short paragraph (4–5 sentences) about a time you made a mistake and put it right. Use at least four words with prefixes (for example mis-, re-, un-, dis-). [4]",
      "Writes 4–5 connected sentences telling what happened and how it was put right.\nUses at least four words with prefixes correctly.\nThe prefixes are spelt correctly, keeping the root whole (for example misspell, disappear).\nThe paragraph is in a clear order (what went wrong, then the fix)."),
    W(RO, "write-guide", "writing", 5, D, "Write a paragraph (5–6 sentences) for younger students explaining how to work out the meaning of an unfamiliar word from its parts. Use at least two example words. [5]",
      "Explains that a word can be split into prefix, root and suffix.\nExplains using the meaning of each part to work out the whole word.\nGives at least two correct example words broken into their parts.\nWarns that the meaning should be checked against the sentence (or a dictionary).\nWritten clearly for younger readers, in a logical order."),

    # ---------------- Structured ----------------
    ST(PR, "st-mira", E,
       "Read the passage.\n\"Mira was unhappy. She had misread the timetable and missed the bus. She decided to rewrite her plan so it would never happen again.\"",
       [("tap", "Tap the three words with a prefix.", "Mira was [unhappy]. She had [misread] the timetable and missed the bus. She decided to [rewrite] her plan.",
         "Un-happy, mis-read and re-write. Missed is a verb in the past tense, not a prefix word.", 3),
        ("mcq", "What does *misread* mean?",
         [("Read wrongly", True, "Yes. Mis- means wrongly."),
          ("Read again", False, "That would be reread."),
          ("Didn't read at all", False, "She did read it; she read it wrongly."),
          ("Read before", False, "That would be pre-read.")]),
        ("Explain how the prefix changes the meaning of *happy* in the first sentence.", 2,
         "The prefix un- means not.\nSo unhappy means not happy: Mira was sad or upset.")]),
    ST(SU, "st-driver", A,
       "Read the passage.\n\"The careless driver caused a dangerous crash. Afterwards, his carelessness was clear to everyone, and he gave a nervous apology.\"",
       [("grid", "What word class is each word?", ["Noun", "Adjective"],
         [("careless", 1), ("carelessness", 0), ("dangerous", 1), ("apology", 0)],
         "Careless and dangerous describe nouns; carelessness and apology name things.", 4),
        ("typed", "Write the noun formed from *nervous* by adding a suffix.", [(None, ["nervousness"], "text")],
         "Nervous + -ness = nervousness."),
        ("Explain how the suffix in *careless* changes the meaning of *care*.", 2,
         "The suffix -less means without.\nSo careless means without care: not paying attention.")]),
    ST(RO, "st-inspector", D,
       "Read the passage.\n\"The inspector examined the structure of the old bridge. Her report predicted that, without repairs, it would soon be unsafe. The council decided to reconstruct it.\"",
       [("tap", "Tap the two words that contain the root *struct* (build).", "The inspector examined the [structure] of the old bridge. The council decided to [reconstruct] it.",
         "Structure and reconstruct both contain struct. Inspector contains spect (look), not struct.", 2),
        ("mcq", "*Dict* means say. What did the report do when it *predicted*?",
         [("It said what would happen before it happened", True, "Yes. Pre- (before) + dict (say)."),
          ("It described what had already happened", False, "Pre- means before: it looked ahead."),
          ("It refused to say anything", False, "It did say something: a prediction."),
          ("It repeated what someone else said", False, "Nothing in the parts means repeat.")]),
        ("Break *reconstruct* into its parts and explain what the council decided to do.", 2,
         "Re- means again and construct means build (con + struct).\nSo the council decided to build the bridge again."),
        ("The inspector's job title contains a root meaning \"look\". Explain how it fits what she does.", 2,
         "Inspector contains spect, meaning look, with in- (into) and -or (a person who).\nAn inspector is a person who looks closely into something to check it, as she did with the bridge.")]),
]

build("english-foundation", "building-words", QS)
