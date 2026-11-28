"""IGCSE First Language English 0500, Unit 3, chapter 3.3 The language task: practice bank.
Run: python3 scripts/practice/igcse-english/u3_3.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-english"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build
from u3_full import TASK_FULL

E, A, D = "easy", "average", "difficult"
C = "igcse-english"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


def mo(right, *wrongs):
    return [(right, True, "Yes.")] + [(t, False, f) for t, f in wrongs]


D_STEM = "Choose {} powerful words or phrases from the extract to analyse how the writer uses language to describe {}.\n'{}'\nWrite about {} words. [{}]"

SL, LR = "short-language-questions", "language-response"
QS = TASK_FULL + [
    # ---- MCQ: 2 per level ----
    m(SL, "marks-3b", E, "How many marks is Question 3(b) worth?",
      ("3: one for each word explained", "Yes."), [("1", "One per word, three words."), ("5", "That's 3(c)."), ("10", "That's 3(d).")]),
    m(LR, "length", E, "About how long should a Question 3(d) answer be?",
      ("200 to 250 words", "Yes."), [("120 words", "That's the Question 2 summary limit."), ("50 words", "Far too short for 10 marks."), ("500 words", "Far too long.")]),
    m(SL, "find-phrase", A, "3(a): The guard **was not at all welcoming**. Text: *The guard eyed us like unwanted insects and jerked his head towards the door.* Which phrase suggests the same idea?",
      ("eyed us like unwanted insects", "Yes. It suggests contempt, the opposite of a welcome."),
      [("the guard", "Names him; no idea of welcome."), ("towards the door", "Only a direction."), ("jerked his head", "Unfriendly, but it's an instruction to leave; the insect image carries the idea of being unwelcome.")]),
    m(LR, "opening", A, "Which is the best opening sentence for a 3(d) answer on an extract describing a storm?",
      ("The writer presents the storm as a living, furious creature that attacks the village.", "Yes. An overall impression, ready to be developed."),
      [("In this answer I am going to write about three words.", "Wastes words: say something about the extract."), ("The storm happened at night.", "Retells the story."), ("There are lots of techniques in this extract.", "Vague: which, and doing what?")]),
    m(SL, "best-3b", D, "3(b): The speech was met with **derision**. Which answer would get the mark?",
      ("mockery and scorn", "Yes. Own words, same word class (a noun), right meaning."),
      [("derisive laughter", "Reuses part of the word."), ("people listened carefully", "Wrong meaning."), ("mocked", "Right idea, but a verb: *met with mocked* doesn't work. Keep the word class.")]),
    m(LR, "level-5", D, "What most often lifts a 3(d) answer from level 3 to level 5?",
      ("Moving from what the words mean to what they suggest, with images explained precisely and the writer's purpose shown", "Yes. Level 3 mostly explains meanings."),
      [("Choosing more than ten quotations", "Quality, not quantity, is rewarded."), ("Naming as many techniques as possible", "Device-spotting is level 2."), ("Writing over 400 words", "Length doesn't raise the level.")]),
    # ---- Tap: 1 per level ----
    TAP(SL, "tap-3a-easy", E, "3(a): The children **were very excited**. Tap the phrase that suggests the same idea.",
        "On the morning of the trip, the children were [fizzing like shaken lemonade].", "*Fizzing like shaken lemonade* suggests excitement bubbling over."),
    TAP(LR, "tap-retell", A, "Tap the sentence in this 3(d) paragraph that retells the story instead of analysing language.",
        "'The sky bruised purple' personifies the sky as an injured body, suggesting violence is coming. [Then the storm arrived and everyone ran inside.] The colour also hints at pain.",
        "Retelling what happens earns nothing: stick to the words."),
    TAP(SL, "tap-3a-hard", D, "3(a): The manager **wanted to be in control of everything**. Tap the phrase that suggests the same idea.",
        "Mrs Shah ran the hotel like a ship's captain, [her hand on every rope], her eye on every guest.",
        "*Her hand on every rope* suggests she personally controls every part of the hotel, as a captain controls a ship."),
    # ---- Table: 1 per level ----
    GRID(SL, "sort-3b", E, "3(b): explain *hesitated* in *She hesitated at the door*. Would each answer get the mark?", ["Mark", "No mark"],
         [("paused, unsure", 0), ("hesitation", 1), ("hurried through", 1), ("stopped for a moment, uncertain", 0)],
         "Own words with the right meaning get the mark; reusing the word or the wrong meaning doesn't."),
    GRID(LR, "sort-levels", A, "Comments on *the city choked on its own smoke*. Level 3 (meaning) or level 5 (associations)?", ["Level 3", "Level 5"],
         [("There was a lot of smoke in the city.", 0), ("Choked personifies the city as a person struggling to breathe, suggesting its pollution is suffocating it.", 1), ("Its own smoke implies the city is poisoning itself, so the damage is self-inflicted.", 1)],
         "Level 3 restates; level 5 explores associations and the writer's purpose."),
    GRID(SL, "sort-3a", D, "3(a): The old man **refused to give up**. Which phrases from a story suggest the same idea?", ["Suggests it", "Doesn't"],
         [("he clung on like a limpet to a rock", 0), ("he sat by the window", 1), ("he would not be beaten", 0), ("he was eighty-four years old", 1)],
         "*Clung on like a limpet* and *would not be beaten* both suggest stubborn determination."),
    # ---- Fix: 1 per level ----
    FIX(SL, "fix-enormous", E, "3(b) style. Type one word meaning the same as *enormous* in: *An enormous wave rose behind the boat.*",
        [["huge", "gigantic", "vast", "immense", "massive", "colossal", "giant", "mountainous", "tremendous"]], "e.g. *huge* or *immense*.", fmt="text"),
    FIX(SL, "fix-petrified", A, "3(a) style. Type the word from the sentence that suggests the same idea as *extremely frightened*: *Alone in the forest, she was petrified by every sound.*",
        [["petrified"]], "*Petrified* means so frightened you can't move, as if turned to stone.", fmt="text"),
    FIX(SL, "fix-surged", D, "3(a) style. Type the word that suggests the crowd *moved forward suddenly and powerfully*: *When the gates opened, the crowd surged towards the stage.*",
        [["surged"]], "*Surged* suggests a sudden, powerful rush, like a wave.", fmt="text"),
    # ---- Short answers: 2 per level ----
    W(SL, "short-3b-easy", "short", 2, E,
      "3(b): Use your own words to explain what the writer means by the words in bold: 'The **weary** travellers finally reached the **remote** village.' (i) weary (ii) remote [2]",
      "(i) weary: very tired, exhausted.\n(ii) remote: far away from other places, isolated."),
    W(LR, "short-image", "short", 2, E,
      "Why should a 3(d) answer include at least one image? [2]",
      "The top level asks you to explain images with precision and imagination.\nImages have layers of meaning, so they give the most to analyse."),
    W(SL, "short-3a3b", "short", 2, A,
      "Text: *The hall was packed. Latecomers squeezed into gaps along the walls, and the air grew stale with the breath of three hundred people.*\n(a) Identify a phrase that suggests the same idea as: the hall **had no space left**. (b) Use your own words to explain *stale*. [2]",
      "(a) The hall was packed, or squeezed into gaps.\n(b) stale: no longer fresh, stuffy and unpleasant."),
    W(LR, "short-level5", "short", 2, A,
      "Text: *The silence in the room was thick enough to cut.* Write a level 5 comment on *thick enough to cut*. [2]",
      "It turns silence into something solid, like a heavy block that could be sliced.\nIt suggests the tension is so intense it can almost be felt physically, making the room uncomfortable."),
    W(SL, "short-3b-hard", "short", 3, D,
      "3(b): Use your own words to explain what the writer means by the words in bold: 'The **meagre** meal did little to **revive** the climbers, who sat in **sullen** silence.' (i) meagre (ii) revive (iii) sullen [3]",
      "(i) meagre: small and not enough.\n(ii) revive: restore their strength or energy.\n(iii) sullen: bad-tempered and gloomy, refusing to talk."),
    W(LR, "short-conclusion", "short", 3, D,
      "A 3(d) answer has analysed *the market roared*, *a kaleidoscope of stalls* and *spices that slapped the nose*. Write a concluding sentence or two that shows how the choices work together and why the writer used them. [3]",
      "Together the choices make the market overwhelming to every sense: sound, sight and smell.\nThe violent, energetic verbs and the shifting kaleidoscope image suggest constant movement and noise.\nThe writer wants the reader to feel the narrator's excitement and sensory overload on arriving."),
    # ---- Writing (3(d) style): 1 per level ----
    W(LR, "write-fair", "writing", 6, E,
      D_STEM.format("three", "the fairground at night",
                    "The fairground blazed with light. The big wheel turned slowly against the stars like a giant's necklace, music thumped from every ride, and the smell of candyfloss hung sweetly in the air.",
                    "120 to 150", 6),
      "blazed with light: suggests bright, fierce light, like fire, making the fair dazzling and exciting.\nIt contrasts with the dark night, so the fair seems magical.\nlike a giant's necklace: the simile makes the wheel a huge, sparkling jewel, suggesting beauty and wonder.\nThumped: onomatopoeic, a loud, heavy beat that seems to pulse through the body.\nhung sweetly in the air: the smell seems to float and linger, adding a sense of pleasure.\nTogether, the choices appeal to sight, sound and smell to create an exciting, festive atmosphere.",
      words=150),
    W(LR, "write-classroom", "writing", 8, A,
      D_STEM.format("three", "the classroom before the exam",
                    "The classroom held its breath. Thirty pens lay waiting like soldiers before a battle, the clock's tick grew louder with every second, and the radiator hissed a warning nobody understood.",
                    "150 to 200", 8),
      "Overview: the classroom is presented as tense and threatening before the exam.\nheld its breath: personification of the whole room waiting anxiously, as people do before something frightening.\nIt suggests the silence is tense, not peaceful.\nlike soldiers before a battle: the simile makes the pens an army, suggesting the exam is a fight.\nIt conveys dread and the sense that the students face an ordeal.\ngrew louder with every second: time seems to press on the students; the clock becomes impossible to ignore.\nhissed a warning nobody understood: the radiator is like a snake or a nervous whisper, adding menace.\nConclusion: everyday objects are made to seem alive and alarming, showing the students' nerves.",
      words=200),
    W(LR, "write-harbour", "writing", 10, D,
      D_STEM.format("three", "the harbour at dawn",
                    "Dawn crept into the harbour on grey feet. The fishing boats rocked and muttered at their moorings, gulls bickered over yesterday's scraps, and out beyond the wall the sea lay flat and silver, a sheet of beaten metal waiting for the sun to strike it.",
                    "200 to 250", 10),
      "Overview: the harbour wakes slowly, presented as a living place, from grey stillness to the promise of light.\nDawn crept… on grey feet: personification of dawn as a quiet, careful person or cat, suggesting a slow, almost secret arrival.\nGrey feet adds dullness and cold: the morning has not yet brought colour.\nrocked and muttered: the boats are personified as people grumbling in their sleep, restless and uneasy.\nMuttered also suggests the creak of ropes and wood, so sound and meaning work together.\nbickered over yesterday's scraps: the gulls quarrel like petty, squabbling people, a lively, slightly comic note.\nYesterday's scraps hints at the harbour's working life and the leftovers of the day before.\na sheet of beaten metal: the metaphor makes the sea flat, hard and shining, as if made by a craftsman.\nwaiting for the sun to strike it: the sun becomes a hammer, so the sea is ready to blaze into light, building anticipation.\nConclusion: the images move from sleepy grey to bright expectation, so the reader feels the day about to begin."),
    # ---- Structured: 1 per level ----
    ST(SL, "st-snow", E,
       "Read the extract from Text C.\nOvernight, snow had smothered the village. Cars became soft white humps, the church spire wore a pointed cap, and the only sound was the crunch of our boots.",
       [("tap", "3(a): The snow **covered the village completely**. Tap the word that suggests the same idea.", "Overnight, snow had [smothered] the village.", "*Smothered* suggests covered so thickly it is suffocated."),
        ("mcq", "3(b): What does *humps* mean here?", mo("rounded mounds or lumps", ("animals", "The cars only look like shapes."), ("hills", "Too large."), ("holes", "The opposite."))),
        ("3(c): Explain how *the church spire wore a pointed cap* suggests the effect of the snow. [2]", 2, "The spire is personified as a person wearing a hat of snow.\nIt makes the snowy village seem playful and charming, as if dressed up.")]),
    ST(LR, "st-storm", A,
       "Read the extract from Text C.\nThe storm hit the island at midnight. Palm trees bowed and thrashed like panicking dancers, the sea flung itself at the harbour wall, and rain drilled into the tin roofs until the whole village drummed.",
       [("grid", "Which choices would you analyse in 3(d)?", ["Choose", "Don't choose"],
         [("like panicking dancers", 0), ("at midnight", 1), ("flung itself", 0), ("drilled into the tin roofs", 0)], "Images and powerful verbs; a time gives nothing to analyse."),
        ("Write a 3(d) paragraph on *like panicking dancers*. [3]", 3,
         "The simile compares the trees bending in the wind to dancers moving wildly.\nPanicking turns the graceful image of dance into one of terror, so the trees seem frightened and out of control.\nIt conveys the violence of the storm, which forces even the landscape to move in fear."),
        ("Explain how sound and meaning work together in *rain drilled into the tin roofs until the whole village drummed*. [2]", 2,
         "Drilled suggests rain hitting hard and repeatedly, like a machine boring holes.\nDrummed is onomatopoeic, so the reader hears the relentless noise filling the whole village.")]),
    ST(SL, "st-station", D,
       "Read the extract from Text C.\nThe station was a cathedral of iron and glass. Pigeons flickered between the girders, announcements echoed and dissolved before anyone could understand them, and travellers streamed across the concourse, each one fixed on a destination nobody else could see.",
       [("3(a): Identify a phrase that suggests the same idea as: the travellers **were completely focused on where they were going**. [1]", 1, "each one fixed on a destination nobody else could see."),
        ("3(b): Use your own words to explain *dissolved* and *streamed*. [2]", 2, "dissolved: faded away into nothing.\nstreamed: moved quickly in a steady, continuous flow, like water."),
        ("3(c): Use one example to explain how the writer suggests the size and grandeur of the station. [3]", 3,
         "Example: a cathedral of iron and glass.\nThe metaphor compares the station to a cathedral, a huge, high, impressive building.\nIt suggests the station is awe-inspiring and almost sacred, with its soaring roof of iron and glass.")]),
]

build(C, "language-task", QS)
