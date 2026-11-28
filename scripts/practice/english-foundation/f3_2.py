"""Foundation English 3.2 Apostrophes: practice bank.
Run: python3 scripts/practice/english-foundation/f3_2.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-foundation"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

OM, PO, IT = "apostrophes-omission", "apostrophes-possession", "its-its"
E, A, D = "easy", "average", "difficult"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


QS = [
    # MCQ
    m(OM, "cant", E, "What is the contraction of *cannot*?",
      ("can't", "Yes. Cannot is one word, so one apostrophe where the no was."),
      [("ca'nt", "The apostrophe goes where the missing letters were: can't."), ("cant", "It needs an apostrophe."), ("cann't", "Only one n: can't.")]),
    m(PO, "one-owner", E, "The bike belonging to my brother:",
      ("my brother's bike", "Yes. One owner: brother + 's."),
      [("my brothers bike", "Possession needs an apostrophe."), ("my brothers' bike", "That would mean several brothers."), ("my brother bike's", "The apostrophe goes on the owner, not the thing owned.")]),
    m(IT, "its", A, "\"The school changed ___ uniform.\"",
      ("its", "Yes. Belonging to the school: possessive pronoun, no apostrophe."),
      [("it's", "It's means it is: \"changed it is uniform\" doesn't work."), ("its'", "Not a word.")]),
    m(PO, "plural-s", A, "Bags belonging to several girls:",
      ("the girls' bags", "Yes. Plural ending in s: add just an apostrophe."),
      [("the girl's bags", "That's one girl's bags."), ("the girls's bags", "A plural ending in s takes just '."), ("the girls bag's", "The apostrophe goes on the owner.")]),
    m(OM, "s-has", D, "In \"She's lived here for years\", what does *'s* stand for?",
      ("has", "Yes. She has lived (has + past participle)."),
      [("is", "She is lived doesn't work: it's she has lived."), ("was", "'s never stands for was."), ("possession", "It's a contraction, not ownership.")]),
    m(PO, "women", D, "Which is correct?",
      ("the women's changing room", "Yes. Women doesn't end in s, so add 's."),
      [("the womens' changing room", "Write the owner first: women. Womens isn't a word."),
       ("the womens changing room", "It needs an apostrophe."),
       ("the women' changing room", "Women doesn't end in s, so add 's.")]),
    # Tap
    TAP(OM, "tap-contractions", E, "Tap the two contractions spelt wrongly.",
        "I [have'nt] seen it, and I [do'nt] want to.",
        "Have not → haven't; do not → don't."),
    TAP(IT, "tap-its", E, "Tap the word that is wrong.",
        "The bird built [it's] nest in our garden.",
        "Belonging to the bird: its (no apostrophe)."),
    TAP(PO, "tap-plural", A, "Tap the two words that should NOT have an apostrophe.",
        "Fresh [mango's] and [banana's] are sold at Mrs Ade's stall.",
        "Mangoes and bananas are plain plurals. Mrs Ade's stall (her stall) is correct."),
    TAP(IT, "tap-pronouns", A, "Tap the two words with an apostrophe that shouldn't be there.",
        "The red car is [our's] and the blue one is [their's].",
        "Ours and theirs never take apostrophes."),
    TAP(PO, "tap-owners", D, "Tap the two wrongly placed apostrophes.",
        "All the [player's] boots were muddy, but the [childrens'] kit was clean.",
        "Many players: players'. Children is the owner (no s): children's."),
    TAP(OM, "tap-were", D, "Tap the two words that have apostrophes but shouldn't.",
        "They [we're] late because the [bus'] broke down, but they're here now.",
        "Were is a past verb, and bus is the subject here (no possession). They're (they are) is correct."),
    # Sort
    GRID(OM, "sort-full", E, "What does each contraction stand for?", ["will not", "I am", "they are", "could have"],
         [("won't", 0), ("I'm", 1), ("they're", 2), ("could've", 3)],
         "won't = will not (irregular); I'm = I am; they're = they are; could've = could have."),
    GRID(PO, "sort-owners", A, "How many owners?", ["One", "More than one"],
         [("the dog's bowl", 0), ("the dogs' bowls", 1), ("the teacher's desk", 0), ("the teachers' lounge", 1)],
         "Apostrophe before s = one owner; after the plural s = more than one."),
    GRID(IT, "sort-pairs", D, "Which word fits?", ["whose", "who's", "your", "you're"],
         [("___ turn is it?", 0), ("___ coming with us?", 1), ("Is this ___ coat?", 2), ("___ welcome to stay.", 3)],
         "Whose turn (belonging); who is coming; your coat (belonging); you are welcome."),
    # Fix
    FIX(OM, "fix-isnt", E, "Correct the apostrophe: \"It is'nt fair.\"",
        ["It isn't fair."], "Is not → isn't: the apostrophe replaces the o."),
    FIX(PO, "fix-cat", E, "Add the apostrophe: \"My cats name is Pepper.\" (One cat.)",
        ["My cat's name is Pepper."], "One owner: cat's."),
    FIX(IT, "fix-yours", E, "Correct the sentence: \"Is this pen your's?\"",
        ["Is this pen yours?"], "Yours never takes an apostrophe."),
    FIX(PO, "fix-children", A, "Add the apostrophe: \"The childrens playground is closed.\"",
        ["The children's playground is closed."], "Children (no s) + 's."),
    FIX(OM, "fix-formal", A, "Rewrite formally, without contractions: \"We're sure it's the best plan.\"",
        ["We are sure it is the best plan."], "We're → we are; it's → it is.", marks=2),
    FIX(IT, "fix-its-its", A, "Correct the sentence: \"Its clear the team has lost it's way.\"",
        ["It's clear the team has lost its way."], "It's (it is) clear; its way (belonging).", marks=2),
    FIX(PO, "fix-james", D, "Add the apostrophes: \"Jamess sister borrowed her parents car.\" (James is one person; the car belongs to both parents.)",
        ["James's sister borrowed her parents' car.", "James' sister borrowed her parents' car."], "James's (or James'); parents' (plural owners ending in s).", marks=2),
    FIX(IT, "fix-whose", D, "Correct the sentence: \"Who's bag is this, and whose going to carry it?\"",
        ["Whose bag is this, and who's going to carry it?"], "Whose bag (belonging); who's going (who is).", marks=2),
    FIX(PO, "fix-weeks", D, "Add the apostrophes: \"After two weeks work, she earned a days rest.\"",
        ["After two weeks' work, she earned a day's rest."], "Two weeks (plural in s) + '; a day (one) + 's.", marks=2),
    # Short
    W(OM, "short-where", "short", 2, E, "Explain where the apostrophe goes in *shouldn't* and why. [2]",
      "It goes between the n and the t (shouldn't).\nIt replaces the missing letter o from not (should not)."),
    W(PO, "short-rule", "short", 2, A, "Explain the difference between \"the student's essays\" and \"the students' essays\". [2]",
      "The student's essays belong to one student (student + 's).\nThe students' essays belong to several students (students + ')."),
    W(IT, "short-its", "short", 3, D, "Explain why \"The country celebrated its independence\" has no apostrophe, and when *it's* would be correct. [3]",
      "Its is a possessive pronoun (belonging to the country), like his or hers.\nPossessive pronouns never take an apostrophe.\nIt's is only correct when it means it is or it has (e.g. It's a holiday)."),
    # Writing
    W(OM, "write-chat", "writing", 3, E, "Write a short, informal message (3 sentences) to a friend using at least three contractions correctly. [3]",
      "Writes three sentences in an informal, friendly tone.\nUses at least three contractions.\nPlaces every apostrophe where the missing letters were."),
    W(PO, "write-family", "writing", 4, A, "Write 3–4 sentences about your family's belongings using possessive apostrophes: at least one singular owner, one plural owner ending in s, and one plural not ending in s. [4]",
      "Uses a singular possessive correctly (e.g. my mum's car).\nUses a plural possessive ending in s' correctly (e.g. my parents' room).\nUses an irregular plural possessive correctly (e.g. the children's toys).\nNo apostrophes in plain plurals."),
    W(IT, "write-review", "writing", 5, D, "Write a short review (4–5 sentences) of a place, using each of these correctly: its, it's, their, they're, whose. [5]",
      "Uses its correctly for belonging.\nUses it's correctly for it is or it has.\nUses their and they're correctly.\nUses whose correctly.\nWrites a coherent review with no other apostrophe errors."),
    # Structured
    ST(OM, "st-note", E,
       "Read the note.\n\"Mum, I'm at Leah's house. We've finished our homework and we'll be home by six. Don't worry!\"",
       [("grid", "What does each contraction stand for?", ["I am", "we have", "we will", "do not"],
         [("I'm", 0), ("We've", 1), ("we'll", 2), ("Don't", 3)],
         "Each apostrophe replaces missing letters.", 4),
        ("mcq", "Why does *Leah's* have an apostrophe?",
         [("To show the house belongs to Leah", True, "Yes. Possession: one owner + 's."),
          ("Because it's short for Leah is", False, "Here it shows ownership: Leah's house."),
          ("Because it's plural", False, "Plurals don't take apostrophes."),
          ("It's a mistake", False, "It's correct.")]),
        ("Rewrite \"we'll be home by six\" formally, and say why.", 2,
         "We will be home by six.\nFormal writing usually spells out contractions in full.")]),
    ST(PO, "st-sports", A,
       "Read the notice.\n\"The boys football team and the girls netball team will meet in the head teachers office. The childrens choir will practise in Mr Patels room.\"",
       [("tap", "Tap the five words that need an apostrophe.", "The [boys] football team and the [girls] netball team will meet in the head [teachers] office. The [childrens] choir will practise in Mr [Patels] room.",
         "boys' (plural owners), girls' (plural owners), teacher's (one head teacher), children's, Patel's.", 5),
        ("typed", "Write the correct form of *childrens*.", [(None, ["children's"], "text")], "Children (no s) + 's."),
        ("Explain why *head teachers* needs 's but *boys* needs just '.", 2,
         "There is one head teacher, so the owner is singular: teacher + 's.\nThere are many boys, a plural already ending in s, so you add just an apostrophe: boys'.")]),
    ST(IT, "st-email", D,
       "Read the email.\n\"Its been a busy week. The club has changed it's rules, and members are unhappy because their not sure who's decision it was. The new hall is our's from Monday.\"",
       [("tap", "Tap the five words that are wrong.", "[Its] been a busy week. The club has changed [it's] rules, and members are unhappy because [their] not sure [who's] decision it was. The new hall is [our's] from Monday.",
         "It's (it has) been; its rules; they're not sure; whose decision; ours.", 5),
        ("mcq", "\"…not sure who's decision it was.\" Which word should replace *who's*?",
         [("whose", True, "Yes. It asks about ownership: whose decision."),
          ("who", False, "The sentence needs a word showing ownership."),
          ("who is", False, "\"Who is decision\" doesn't make sense."),
          ("whom", False, "Whom is an object pronoun, not possessive.")]),
        ("Explain the test for choosing between *their* and *they're*, using the email.", 2,
         "Expand they're to they are and see if it fits.\n\"Members are unhappy because they are not sure\" fits, so they're is correct there.")]),
]

build("english-foundation", "apostrophes", QS)
