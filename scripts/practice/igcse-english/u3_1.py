"""IGCSE First Language English 0500, Unit 3, chapter 3.1 How writers create effects: practice bank.
Run: python3 scripts/practice/igcse-english/u3_1.py"""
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


CN, FG, SR, SE = "connotation", "figurative-language", "sound-rhythm", "sentence-effects"
QS = [
    # ---- MCQ: 3 per level ----
    m(CN, "define", E, "What is a word's connotation?",
      ("The feelings and ideas it suggests beyond its dictionary meaning", "Yes. *Home* suggests warmth; *house* just names a building."),
      [("Its dictionary meaning", "That's its denotation."), ("Its word class", "Noun, verb and so on is grammar, not connotation."), ("How it is spelt", "Spelling doesn't affect connotation.")]),
    m(FG, "simile", E, "Which of these is a simile?",
      ("The baby's skin was as soft as silk", "Yes: a comparison using *as*."),
      [("The baby's skin was silk", "A metaphor: no *like* or *as*."), ("The baby slept peacefully", "Literal description."), ("The wind whispered to the baby", "Personification.")]),
    m(SR, "onomatopoeia", E, "Which word is onomatopoeic?",
      ("sizzle", "Yes. It sounds like food frying."), [("bright", "Describes light, not a sound."), ("slowly", "An adverb of manner."), ("happy", "A feeling, not a sound.")]),
    m(CN, "trudged", A, "Text: *After the match, the team trudged back to the changing room.* What does *trudged* suggest?",
      ("They were tired and disappointed, probably after losing", "Yes. Heavy, slow, unhappy steps."),
      [("They were excited and celebrating", "They'd skip or run."), ("They were in a hurry", "*Trudged* is slow."), ("They walked quietly so as not to be heard", "That would be *tiptoed* or *crept*.")]),
    m(FG, "sea-faces", A, "Text: *From the stage, she looked out at a sea of faces.* What does the metaphor suggest?",
      ("The audience was so huge it seemed endless and overwhelming, like the sea", "Yes: what is shared (vast, stretching away) and the effect."),
      [("The audience was wet", "Too literal."), ("The concert was at the beach", "There's no real sea."), ("The audience was small and friendly", "A sea is vast.")]),
    m(SE, "short-sentence", A, "Text: *We searched the house all evening, calling her name in every room, under every bed and behind every door. Nothing.* What is the main effect of *Nothing.*?",
      ("After the long, busy search, the single word stops the reader with the shock of failure", "Yes. Structure linked to meaning."),
      [("It makes the paragraph longer", "It's one word."), ("It shows they found her", "It shows the opposite."), ("It's a mistake: a sentence needs a verb", "A deliberate minor sentence.")]),
    m(CN, "devoured", D, "Text: *She devoured the novel in a single evening.* Why might the writer choose *devoured* rather than *read*?",
      ("It suggests she read hungrily and eagerly, as if starving, showing how much she loved the book", "Yes: the connotation of eating hungrily, linked to her enthusiasm."),
      [("It shows she ate while reading", "Too literal: it's a metaphor for reading."), ("It shows the book was short", "*Devoured* is about her eagerness, not length."), ("It shows she disliked the book", "The opposite.")]),
    m(FG, "personification", D, "Text: *Hunger gnawed at the travellers.* What is the effect of the personification?",
      ("Hunger seems like an animal chewing at them, constant and painful, wearing them down", "Yes: what *gnawed* suggests and its effect."),
      [("It shows they were eating", "They had nothing to eat."), ("Hunger is described as a person who talks", "*Gnawed* is chewing, like an animal."), ("It shows they were only slightly hungry", "Gnawing suggests long, painful hunger.")]),
    m(SE, "juxtaposition", D, "Text: *Outside, the city burned. Inside, my grandmother was icing a cake.* What does placing these two sentences side by side create?",
      ("A shocking contrast between disaster and calm, everyday life that makes each more striking", "Yes: juxtaposition."),
      [("A list of events in time order", "It's a contrast, not a sequence."), ("A simile", "There's no comparison with *like* or *as*."), ("A description of the weather", "Nothing about weather.")]),
    # ---- Tap: 2 per level ----
    TAP(CN, "tap-negative", E, "Tap the word with negative connotations.",
        "The new manager was described as [bossy] by the staff.", "*Bossy* suggests someone unpleasantly controlling; *confident* or *firm* would be positive."),
    TAP(SR, "tap-sound", E, "Tap the onomatopoeic word.",
        "Bacon [sizzled] in the pan while we waited.", "*Sizzled* imitates the sound of frying."),
    TAP(FG, "tap-simile", A, "Tap the simile.",
        "The old woman's hands were cold, and she held the cup [like a frightened bird].", "The comparison uses *like*."),
    TAP(SE, "tap-short", A, "Tap the short sentence the writer uses to build tension.",
        "I reached the top of the stairs and pushed open the door of my bedroom. [Someone had been there.] My books were scattered across the floor.",
        "After the long, ordinary first sentence, the short one delivers the discovery like a jolt."),
    TAP(FG, "tap-personify", D, "Tap the two verbs that personify the storm.",
        "All night the storm [prowled] around the cottage and [rattled] at the shutters, looking for a way in.",
        "The storm moves like a hunting animal or a burglar: *prowled* and *rattled at*, looking for a way in."),
    TAP(CN, "tap-field", D, "Tap the three words that build a word field of war to describe the shoppers.",
        "When the doors opened, the shoppers [charged] towards the sale rails, [seized] the bargains and [retreated] with their prizes.",
        "*Charged*, *seized* and *retreated* make the sale sound like a battle."),
    # ---- Table: 1 per level ----
    GRID(FG, "sort-images", E, "Simile or metaphor?", ["Simile", "Metaphor"],
         [("The road was a ribbon of moonlight.", 1), ("He ran like the wind.", 0), ("Her eyes were as cold as stone.", 0)], "Similes use *like* or *as*; a metaphor says one thing *is* another."),
    GRID(CN, "sort-connotation", A, "Positive or negative connotation?", ["Positive", "Negative"],
         [("slender", 0), ("scrawny", 1), ("thrifty", 0), ("stingy", 1)],
         "*Slender* and *scrawny* both mean thin; *thrifty* and *stingy* both mean careful with money. The connotation is the difference."),
    GRID(SE, "sort-structure", D, "Which effect does each structure create here?", ["Speeds things up", "Slows things down"],
         [("*Run. Now. Go.*", 0), ("*The afternoon stretched on, slow and golden, as the river wound lazily between the fields towards the distant hills.*", 1),
          ("*He grabbed the bag, jumped the fence, sprinted across the yard.*", 0), ("*She waited… and waited… and waited.*", 1)],
         "Short sentences and quick lists of actions speed up; long, flowing sentences and ellipses slow down."),
    # ---- Fix: 1 per level ----
    FIX(CN, "fix-thin", E, "Type a word meaning *thin* that has negative connotations (it suggests weakness or illness).",
        [["scrawny", "skinny", "bony", "gaunt", "emaciated", "skeletal", "weedy", "underweight", "haggard"]], "e.g. *scrawny* or *gaunt*.", fmt="text"),
    FIX(FG, "fix-metaphor", A, "Rewrite the simile as a metaphor and type the sentence: *The classroom was like a zoo.*",
        [["The classroom was a zoo."]], "Remove *like*: the classroom **is** a zoo."),
    FIX(CN, "fix-angry", D, "Type one verb to replace *walked* that suggests the man was angry: *He walked out of the room.*",
        [["stormed", "stomped", "marched", "stalked", "flounced", "thundered", "strode off"]], "e.g. *stormed* or *stomped*.", fmt="text"),
    # ---- Short answers: 3 per level ----
    W(CN, "short-home", "short", 2, E,
      "Explain the difference between *house* and *home* in connotation. [2]",
      "Both mean a building where people live: the same denotation.\nHome also suggests warmth, family and belonging, while house is neutral."),
    W(FG, "short-library", "short", 2, E,
      "Text: *The street was as quiet as a library.* Explain the simile. [2]",
      "It compares the street to a library, where people are expected to stay silent.\nIt suggests the street was completely, almost unnaturally, quiet."),
    W(SR, "short-crunched", "short", 2, E,
      "Text: *Our boots crunched through the frozen snow.* Explain the effect of *crunched*. [2]",
      "Crunched is onomatopoeic: it imitates the sound of feet breaking through hard snow.\nIt helps the reader hear the scene and feel how cold and frozen it is."),
    W(SE, "short-list", "short", 2, A,
      "Text: *The kitchen was chaos: pans boiling over, the dog barking, the baby crying, the phone ringing.* Explain the effect of the list. [2]",
      "The list piles up noises and problems one after another.\nIt makes the scene feel overwhelming and hectic, as if everything is happening at once."),
    W(FG, "short-ocean", "short", 2, A,
      "Text: *The desert was an ocean of sand.* Explain the metaphor. [2]",
      "It compares the desert to an ocean, suggesting it stretches endlessly in every direction.\nThe dunes are like waves, making the desert seem vast and possibly dangerous to cross."),
    W(SR, "short-sibilance", "short", 3, A,
      "Text: *The snake slipped silently through the long, still grass.* Explain how the sound of the sentence fits its meaning. [3]",
      "The sentence describes a snake moving quietly through grass.\nThe repeated s sounds create sibilance, like the hiss of a snake.\nThe soft sounds also match the silent, smooth movement, making it seem sly and threatening."),
    W(CN, "short-field", "short", 3, D,
      "Text: *The weeds invaded the garden, conquered the flower beds and occupied every corner of the lawn.* Explain how the word choice creates an effect. [3]",
      "Invaded, conquered and occupied come from the word field of war.\nThey present the weeds as an enemy army taking over territory.\nThis exaggerates how fast and aggressively they have spread, suggesting the gardener has lost a battle."),
    W(FG, "short-extended", "short", 3, D,
      "Text: *The fire woke in the night. It licked at the curtains, devoured the sofa and roared its approval as the roof gave way.* Explain the extended image. [3]",
      "The fire is personified as a living beast throughout: it wakes, licks, devours and roars.\nThe verbs of eating suggest it is hungry and greedy, consuming everything.\nRoared its approval makes it seem to enjoy the destruction, so it feels terrifying and alive."),
    W(SE, "short-verbs", "short", 3, D,
      "Text: *She ran, stumbled, fell, got up and ran again.* Explain how the structure creates an effect. [3]",
      "The sentence is a list of short verbs with no description.\nThe quick commas create a fast, breathless rhythm, like her running.\nThe sequence of falling and getting up shows her desperation and determination to escape."),
    # ---- Structured: 1 per level ----
    ST(CN, "st-market", E,
       "Read the extract from a story.\nThe market was crammed with people. Traders bellowed their prices, and the air was thick with the smell of spices and frying onions.",
       [("tap", "Tap the word that suggests the traders shouted very loudly.", "Traders [bellowed] their prices.", "*Bellowed* suggests a deep, loud roar, like an animal."),
        ("mcq", "What does *crammed* suggest about the market?", mo("It was packed so full there was hardly any space", ("It was empty", "The opposite."), ("It was clean", "Nothing about cleanliness."), ("It was quiet", "The traders are bellowing."))),
        ("Explain what *thick* suggests about the smells. [2]", 2, "Thick suggests the smells were so strong and dense they seemed almost solid.\nIt makes the market feel crowded and overwhelming to the senses.")]),
    ST(FG, "st-fog", A,
       "Read the extract from a story.\nThe fog crept in from the sea and swallowed the harbour. Boats became ghosts. The lighthouse beam swept the grey like a tired searchlight looking for something it had lost.",
       [("grid", "Which kind of image is each one?", ["Simile", "Metaphor", "Personification"],
         [("The fog crept in from the sea", 2), ("Boats became ghosts", 1), ("like a tired searchlight", 0)], "*Crept* gives the fog a living action; boats *became* ghosts; *like* makes a simile."),
        ("Explain the effect of *swallowed the harbour*. [2]", 2, "It personifies the fog as a huge creature eating the harbour.\nIt suggests the harbour disappeared completely and quickly, which feels threatening."),
        ("Explain the metaphor *Boats became ghosts*. [2]", 2, "The boats look pale, faint and shapeless in the fog, like ghosts.\nIt creates an eerie, haunted atmosphere, as if the harbour has become unreal.")]),
    ST(SE, "st-exam", D,
       "Read the extract from a story.\nThe exam hall was silent. Two hundred pens scratched. Somewhere a clock ticked, slow and heavy, each second dropping into the room like a stone into a well. I looked at the first question. I looked again. I knew none of it.",
       [("tap", "Tap the onomatopoeic word that describes the clock.", "Somewhere a clock [ticked], slow and heavy.", "*Ticked* imitates the clock's sound."),
        ("Explain the simile *each second dropping into the room like a stone into a well*. [2]", 2, "It compares each second to a heavy stone falling into deep water.\nIt suggests time feels slow, heavy and ominous, as each second sinks without trace."),
        ("Explain how the writer uses short sentences in the final three sentences to create an effect. [3]", 3,
         "The short sentences slow the moment down and show the narrator's growing panic.\nThe repetition of I looked suggests disbelief, checking again in case of a mistake.\nThe last, blunt sentence I knew none of it lands like a blow, emphasising the shock.")]),
]

build(C, "how-effects-work", QS)
