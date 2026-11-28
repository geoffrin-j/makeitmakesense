"""IGCSE First Language English 0500, Unit 3, chapter 3.2 Writing about effects: practice bank.
Run: python3 scripts/practice/igcse-english/u3_2.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-english"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build
from u3_full import EFFECTS_FULL

E, A, D = "easy", "average", "difficult"
C = "igcse-english"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


def mo(right, *wrongs):
    return [(right, True, "Yes.")] + [(t, False, f) for t, f in wrongs]


C_STEM = "Use one example from the extract to explain how the writer uses language to suggest {}. Use your own words in your explanation.\n'{}' [5]"

PW, EE = "powerful-words", "explaining-effects"
QS = EFFECTS_FULL + [
    # ---- MCQ: 2 per level ----
    m(PW, "most-powerful", E, "Extract: *The wind howled around the house and the old door groaned on its hinges.* Which is the least powerful choice to analyse?",
      ("*the house*", "Yes. It only names the place."),
      [("*howled*", "Strong: like a wild animal or someone in pain."), ("*groaned*", "Strong: the door seems to suffer."), ("*old door groaned on its hinges*", "Strong: personification.")]),
    m(EE, "verb", E, "Which verb is the most precise way to begin a comment on an effect?",
      ("suggests", "Yes. It shows you are explaining a meaning beyond the literal."),
      [("says", "Too plain: it only reports."), ("is", "Doesn't explain anything."), ("uses", "Names a technique, not an effect.")]),
    m(PW, "precise", A, "Which quotation is most precisely selected for analysis?",
      ("*clawed at the window*", "Yes. Short, and every word does work."),
      [("*The branches of the tree outside, moved by the wind, clawed at the window of my room*", "Too long: the powerful part is lost."), ("*the*", "A single function word has no effect."), ("*my room*", "Plain: nothing to analyse.")]),
    m(EE, "own-words", A, "Text: *The crowd erupted when the goal went in.* Which explains *erupted* in the student's own words?",
      ("The crowd suddenly burst into a huge, explosive roar, like a volcano", "Yes. New words, plus what the image suggests."),
      [("The crowd erupted", "Repeats the writer's word."), ("It is a verb about the crowd", "Names a word class; explains nothing."), ("The crowd was a volcano", "Restates the image without explaining it.")]),
    m(PW, "most-to-say", D, "Extract: *The city at night was a jewellery box spilled across the valley.* Which choice gives the most to analyse?",
      ("*a jewellery box spilled across the valley*", "Yes. A metaphor with layers: precious, glittering, scattered carelessly."),
      [("*The city at night*", "Sets the scene; nothing beyond its meaning."), ("*across the valley*", "Location only."), ("*was*", "A linking verb: no effect on its own.")]),
    m(EE, "associations", D, "Comments on *the moon was a thin, cold coin*. Which adds the most meaning and associations?",
      ("A coin is small, hard and metallic, so the moon seems distant, unfeeling and almost worthless, adding to the loneliness of the scene", "Yes: what is shared, the associations, and the effect."),
      [("This is a metaphor comparing the moon to a coin", "Identifies and restates, nothing more."), ("The moon was thin and cold", "Repeats the writer's words."), ("It creates a vivid image for the reader", "A stock phrase: which image, and what does it do?")]),
    # ---- Tap: 2 per level ----
    TAP(PW, "tap-powerful", E, "Tap the most powerful word in the sentence.",
        "The hungry children [wolfed] down the bread.", "*Wolfed* suggests eating fast and desperately, like a wild animal."),
    TAP(EE, "tap-vague", E, "A student wrote this comment. Tap the vague phrase that earns no marks.",
        "The writer uses the word 'crept', which [creates a vivid image].", "Which image? Say what *crept* suggests: slow, secret, cautious movement."),
    TAP(PW, "tap-image", A, "Tap the image you would choose to analyse.",
        "The old man sat by the window all afternoon, [his face a map of a hundred winters].", "A metaphor: the lines on his face record years of hardship."),
    TAP(EE, "tap-repeat", A, "Tap the part of the student's comment that only repeats the writer's word.",
        "'The waves battered the cliffs' suggests the sea was violent, because [the waves battered the cliffs].", "Explain *battered* in new words: repeated, heavy blows."),
    TAP(PW, "tap-two", D, "Tap the two most powerful words or phrases to analyse how the writer describes the abandoned house.",
        "The abandoned house stood at the end of the lane. Ivy had [strangled] its walls, and its windows [stared blankly] at the road.",
        "*Strangled* makes the ivy a killer; *stared blankly* gives the house empty, lifeless eyes. The first sentence is literal."),
    TAP(EE, "tap-focus", D, "Question: *how does the writer suggest the girl's fear?* Tap the part of the student's comment that links back to the focus.",
        "'Her heart hammered' compares her heartbeat to blows of a hammer, loud and violent, [which shows how terrified she is of being caught].",
        "The final clause ties the effect back to her fear."),
    # ---- Table: 1 per level ----
    GRID(PW, "sort-powerful", E, "Extract: *The giant oak towered over the cottage, its branches cradling the roof, its roots gripping the earth like an old man's fingers.* Worth analysing or plain?", ["Powerful", "Plain"],
         [("towered", 0), ("the cottage", 1), ("cradling the roof", 0), ("like an old man's fingers", 0)],
         "*Towered*, *cradling* and the simile carry meaning beyond the literal; *the cottage* only names."),
    GRID(EE, "sort-precise", A, "Comments on *the soldiers trudged through the mud*. Precise or vague?", ["Precise", "Vague"],
         [("Trudged suggests slow, heavy steps, as if every movement drains their strength.", 0), ("It is a really good word.", 1), ("It makes the reader want to know what happens.", 1), ("Trudged conveys exhaustion and low spirits after a long march.", 0)],
         "Precise comments explain what the word suggests; vague ones could be said of any word."),
    GRID(EE, "sort-steps", D, "Comment on *the city's heart stopped*. Which step of the explanation is each sentence?", ["Meaning", "Connotation", "Effect"],
         [("All movement and noise in the city ceased.", 0), ("A heart stopping suggests death, as if the city itself had died.", 1), ("This makes the blackout feel shocking and final.", 2)],
         "Meaning (what happened), connotation (what it suggests), effect (what that does)."),
    # ---- Fix: 1 per level ----
    FIX(EE, "fix-verb", E, "Type a more precise verb to replace *shows* in: *'Howled' shows the wind was wild.*",
        [["suggests", "implies", "conveys", "emphasises", "hints", "evokes", "indicates", "highlights", "reveals"]], "e.g. *suggests* or *conveys*.", fmt="text"),
    FIX(PW, "fix-word", A, "Type the single most powerful word in: *The thief crept along the dark corridor.*",
        [["crept"]], "*Crept* suggests slow, silent, secret movement.", fmt="text"),
    FIX(PW, "fix-phrase", D, "Type the two-word phrase that contains the metaphor: *Her laugh was a bright bell in the quiet room.*",
        [["bright bell", "a bright bell"]], "Her laugh **is** a bell: clear, ringing and cheerful.", fmt="text"),
    # ---- Short answers: 2 per level ----
    W(PW, "short-why", "short", 2, E,
      "Extract: *The kitten tumbled across the rug.* Why is *tumbled* a better choice to analyse than *rug*? [2]",
      "Tumbled has connotations beyond its meaning: clumsy, playful rolling, suggesting the kitten is young and lively.\nRug only names an object, so there is nothing to explain about its effect."),
    W(EE, "short-snapped", "short", 2, E,
      "Text: *\"Leave it,\" she snapped.* Explain what *snapped* suggests about her. [2]",
      "Snapped means she spoke suddenly and sharply.\nLike a dog snapping or a twig breaking, it suggests she is irritated or losing patience."),
    W(PW, "short-improve", "short", 2, A,
      "Extract: *Tired commuters were packed into the train like sardines, their faces grey, their eyes fixed on nothing.* A student chose *Tired commuters*, *the train* and *their eyes*. Suggest two better choices and say why. [2]",
      "like sardines: a simile suggesting they are crammed together, uncomfortable and treated like objects.\ntheir eyes fixed on nothing or their faces grey: suggests exhaustion and emptiness, so there is more to analyse."),
    W(EE, "short-rewrite", "short", 3, A,
      "A student wrote: *'The sun was a furnace' is a metaphor. It creates a vivid image and makes the reader want to read on.* Rewrite the comment so that it explains the effect precisely. [3]",
      "The metaphor compares the sun to a furnace, an enclosed fire used to melt metal.\nIt suggests the heat was intense, relentless and almost industrial, impossible to escape.\nThe reader feels how oppressive and exhausting the day was for the characters."),
    W(PW, "short-justify", "short", 3, D,
      "Extract: *The motorway roared all night, a river of red and white lights that never ran dry.* Choose the most powerful phrase and explain why you chose it. [3]",
      "a river of red and white lights that never ran dry is the most powerful choice.\nThe metaphor turns the stream of cars into an endless flowing river, suggesting constant, unstoppable movement.\nNever ran dry stresses that the traffic never stops, making the motorway seem tireless and overwhelming."),
    W(EE, "short-image", "short", 3, D,
      "Text: *Grief sat in the house like an uninvited guest who would not leave.* Explain the image with precision. [3]",
      "The simile personifies grief as a guest who arrived without being asked.\nAn unwelcome guest makes everyone uncomfortable and changes how the household behaves, as grief does.\nWould not leave suggests the sadness is stubborn and long-lasting, and the family cannot get rid of it."),
    # ---- Writing (3(c) style): 1 per level ----
    W(EE, "write-garden", "writing", 5, E,
      C_STEM.format("how the narrator feels about her grandmother's garden",
                    "My grandmother's garden was a riot of colour. Sunflowers stood guard by the gate, and the roses, heavy with scent, nodded at me as I passed, as if they had been expecting me."),
      "Example: the roses nodded at me as I passed, as if they had been expecting me.\nThe roses bend in the breeze as she walks by.\nThe personification makes them seem like friendly people greeting her.\nAs if they had been expecting me suggests she belongs there and is welcome.\nIt conveys her warm, affectionate feelings for the garden, as if it were part of the family."),
    W(EE, "write-office", "writing", 5, A,
      C_STEM.format("the atmosphere in the office on the narrator's first day",
                    "The office was a hive of grey desks. Nobody looked up. Keyboards clattered like rain on a tin roof, and the manager's door stayed firmly shut, as though guarding a secret."),
      "Example: The office was a hive of grey desks.\nThe desks are arranged in rows, with everyone busy.\nA hive suggests worker bees, all identical and endlessly busy with no time for anyone.\nGrey adds dullness and a lack of personality, making the place feel colourless and cold.\nIt conveys an unwelcoming, impersonal atmosphere, so the new worker feels unnoticed and alone."),
    W(EE, "write-rescue", "writing", 5, D,
      C_STEM.format("the danger the climbers faced",
                    "The mountain had turned against them. Ice spat from the ridge, the wind tore at their ropes, and below them the glacier waited, its blue cracks opening like mouths."),
      "Example: the glacier waited, its blue cracks opening like mouths.\nThe glacier lies below them, with deep cracks in the ice.\nWaited personifies it as a patient predator, expecting them to fall.\nThe simile turns the crevasses into hungry mouths ready to swallow them, suggesting death if they slip.\nTogether with the mountain having turned against them, it suggests nature itself is hostile, making the danger feel deliberate and terrifying."),
    # ---- Structured: 1 per level ----
    ST(PW, "st-beach", E,
       "Read the extract from a story.\nThe beach was deserted. A lone gull screamed overhead, and grey waves dragged themselves up the sand, then slid back, exhausted.",
       [("tap", "Tap the most powerful word describing the gull.", "A lone gull [screamed] overhead.", "*Screamed* suggests distress or alarm, not just noise."),
        ("mcq", "Which phrase is the best choice to analyse the waves?", mo("dragged themselves up the sand", ("grey waves", "Less rich: colour only."), ("the sand", "Names a place."), ("then", "A connective: no effect."))),
        ("Explain what *dragged themselves* and *exhausted* suggest about the waves. [2]", 2, "They personify the waves as tired people struggling to move.\nIt suggests a weary, lifeless mood, matching the deserted, lonely beach.")]),
    ST(EE, "st-train", A,
       "Read the extract from a story.\nThe night train hurtled through the dark. Inside, passengers dozed in the dim light, their heads nodding like flowers on broken stems.",
       [("grid", "Which step of an explanation is each comment on *hurtled*?", ["Meaning", "Connotation", "Effect"],
         [("The train moved very fast.", 0), ("It suggests speed that is almost out of control.", 1), ("It creates a sense of danger outside, in contrast with the sleepy carriage.", 2)], "Meaning, then connotation, then effect."),
        ("Explain the simile *their heads nodding like flowers on broken stems*. [3]", 3,
         "The passengers' heads droop and sway as they fall asleep, like flowers whose stems have snapped.\nBroken stems suggests weakness and helplessness, as if they cannot hold their heads up.\nIt conveys deep exhaustion and makes the passengers seem fragile and vulnerable."),
        ("mcq", "Which word would be weakest to choose from this extract?", mo("Inside", ("hurtled", "Powerful."), ("dozed", "Suggests light, uneasy sleep."), ("broken stems", "Part of a powerful image.")))]),
    ST(PW, "st-city", D,
       "Read the extract from a story.\nBy midnight the city had swallowed its own noise. Traffic lights blinked at empty crossings, a lone taxi prowled the avenue, and high above the towers the moon hung like a forgotten lantern.",
       [("tap", "Tap the two words or phrases that personify the city or its traffic.", "By midnight the city had [swallowed] its own noise. … a lone taxi [prowled] the avenue.", "The city *swallows*; the taxi *prowls* like a hunting animal."),
        ("Choose one powerful phrase from the extract and explain what it suggests about the city at night. [3]", 3,
         "the moon hung like a forgotten lantern.\nThe simile suggests the moon is a light someone has left behind, faint and neglected.\nIt makes the city seem abandoned and lonely at night, as if people have gone and forgotten it."),
        ("Explain why *Traffic lights blinked at empty crossings* is a good choice for a 3(d) answer. [2]", 2,
         "Blinked personifies the lights as tired or puzzled eyes, carrying on with no one to see them.\nEmpty crossings emphasises the city's emptiness, so there are several ideas to analyse.")]),
]

build(C, "writing-about-effects", QS)
