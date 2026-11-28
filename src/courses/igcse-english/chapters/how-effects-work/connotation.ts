import type { Topic } from "../../schema";
import { NIGHT_FERRY, annotate, textOf } from "../../texts";

// 0500 Paper 1 Question 3 (R1, R2, R4): what words suggest beyond their meaning. Notes, then a workshop on Text C,
// "The night ferry" (docs/english.md). The 2027 specimen mark scheme expects "words/phrases that carry connotations
// additional to general meaning", explained in context.

const CALM = annotate(
  NIGHT_FERRY,
  {
    3: { idea: 1, kind: "idea", note: "Idea 1: she *refused, on principle, to be frightened*: calm is a decision she has made, almost stubborn." },
    4: { idea: 2, kind: "idea", note: "Idea 2: *planted* suggests she is rooted like a tree, and *as calmly as if it were a field of wheat* turns the wild sea into something peaceful and ordinary." },
    5: { idea: 3, kind: "idea", note: "Idea 3: *only grumbling* shrinks the storm to a bad mood: she isn't impressed by it." },
    6: { idea: 3, kind: "support", note: "Same idea as *only grumbling*: she expected worse, and isn't worried." },
    16: { idea: 4, kind: "idea", note: "Idea 4: she sits down and shares a sandwich: ordinary, homely actions in the middle of danger." },
    19: { idea: 5, kind: "idea", note: "Idea 5: *chewing thoughtfully*: unhurried and reflective, as if she's at her kitchen table." },
    20: { idea: 5, kind: "support", note: "Her calm wisdom again: storms *never* last." },
  },
  "This describes the storm, the ship or the other passengers, not the grandmother's calm.",
);

export const connotation: Topic = {
  id: "connotation",
  title: "Connotation and word choice",
  summary: "What Question 3 asks, and the core skill behind it: the difference between what a word means and what it suggests, how to answer 'why this word and not another?', and how groups of words build one impression. Practised on Text C, a story about a ferry in a storm.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What Question 3 asks",
          text: "Question 3 is on **Text C**, usually a story or a description, and is worth **20 marks**. It tests whether you understand **how writers use language to create effects**.\n- **3(a)** [2]: find a word or phrase that suggests the same idea as some words in the question.\n- **3(b)** [3]: explain three words in your own words.\n- **3(c)** [5]: explain how the language in one example creates an effect.\n- **3(d)** [10]: choose three powerful words or phrases from an extract and analyse them, in about 200–250 words.\nThis unit builds the skills first (word choice, images, sound, sentences), then the exam answers.",
        },
        {
          heading: "Meaning and connotation",
          text: "Every word has a **denotation**: its dictionary meaning. Many words also carry **connotations**: the feelings, ideas and associations they bring with them.\n- *House* and *home* mean nearly the same thing, but *home* suggests warmth, family and belonging.\n- *Slim*, *thin* and *scrawny* all mean not fat; *slim* is admiring, *scrawny* suggests weakness or neglect.\n- *Walked*, *strode* and *trudged*: *strode* suggests confidence, *trudged* suggests tiredness or misery.\nWriters choose the word whose connotations fit the effect they want. Question 3 rewards you for explaining **those extra meanings**.",
        },
        {
          heading: "Why this word and not another?",
          text: "1. **Meaning in context.** What does the word mean here? Say it plainly.\n2. **Connotations.** What does it suggest beyond that? Think of where else you meet the word, and what it is usually used for.\n3. **Effect.** What does it show about the character, place or mood, and how might the reader feel?\nA useful test: swap in a plainer word. What is lost? That loss is the effect.",
        },
        {
          heading: "The ferry lurched",
          tone: "example",
          text: "Text: *The ferry lurched, climbed a wall of water…*\n1. Meaning: the ferry moved suddenly to one side.\n2. Connotations: *lurch* is how a drunk person or someone who trips moves: jerky, unbalanced, out of control.\n3. Effect: the big ship seems helpless, not steered, so the danger feels real. A plain word like *moved* would lose all of that.\nAnswer: **Lurched** *suggests a sudden, unbalanced movement, as if the ferry has lost its footing like someone stumbling, so it seems to have no control in the storm, which makes the danger feel immediate.*",
        },
        {
          heading: "Groups of words",
          text: "Writers often build an impression from several words from the same area, a **word field** (or semantic field). In a war story, a storm may *attack*, *retreat* and *advance*; in Text C, the passengers *retreat* inside as if beaten in battle. When you notice a group, name the area and say what impression it builds.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Quote **short**: a word or a short phrase, not a whole sentence. Then you can explain exactly what each word does.\n- Comment on the word, not just the technique: naming *verb* or *adjective* earns nothing on its own.\n- Explanations must fit the word's meaning **in this context**.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Explaining only the dictionary meaning, not what the word suggests.\n- Vague effects: *it creates a vivid image*, *it makes the reader want to read on*. Say **what** image, and **why**.\n- Repeating the writer's word in the explanation (*'shattered' shows the crockery shattered*).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Denotation", meaning: "A word's dictionary meaning." },
        { term: "Connotation", meaning: "The feelings, ideas and associations a word suggests beyond its meaning, e.g. *home* suggests warmth and belonging." },
        { term: "Word field", meaning: "A group of words from the same area (war, illness, nature) that builds one impression." },
      ],
      points: [
        "Question 3: Text C, 20 marks. (a) find a word [2], (b) own words [3], (c) one example explained [5], (d) three powerful choices analysed in 200–250 words [10].",
        "Three steps: meaning in context → connotations → effect on the character, place, mood or reader.",
        "Swap in a plainer word: what is lost is the effect.",
        "Quote short, and explain each word.",
      ],
      mistakes: ["Giving only the dictionary meaning.", "Vague effects such as *it creates a vivid image*.", "Naming a word class instead of explaining the word."],
      examTips: ["Ask of every word you choose: why this word and not another?"],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Now on a full Text C: what words suggest, then how a group of words builds a character.",
    },
    {
      type: "read",
      label: "Text C",
      title: "The night ferry",
      intro: "Read Text C once, for the story: about three minutes. It stays one tap away at the top of the screen afterwards.",
      text: textOf(NIGHT_FERRY),
    },
    {
      type: "try",
      label: "What it suggests",
      messages: ["Start with one word. Paragraph 1: *Most of the passengers had already* **retreated** *inside.*"],
      question: {
        kind: "mcq",
        id: "connotation.retreated",
        question: "What does *retreated* suggest that *gone* would not?",
        options: [
          { text: "The passengers have been beaten back, like an army losing a battle with the storm", correct: true, feedback: "Yes. *Retreat* is a word from war: the storm has won the first round." },
          { text: "The passengers went inside to relax", feedback: "*Retreated* suggests being driven back, not choosing comfort." },
          { text: "The passengers walked slowly", feedback: "It says nothing about speed: it's about being forced back." },
          { text: "The passengers were brave", feedback: "The opposite: they've given way to the weather." },
        ],
      },
    },
    {
      type: "try",
      label: "Out of control",
      question: {
        kind: "tap",
        id: "connotation.tap-verbs",
        question: "Paragraph 3. Tap the two verbs that suggest a sudden, violent movement the ship can't control.",
        text: "The ferry [lurched], climbed a wall of water, hung for a sickening moment at the top and then [plunged].",
        explanation: "*Lurched* (stumbling, unbalanced) and *plunged* (a sudden, steep fall). *Climbed* and *hung* are slower: they build the pause before the fall.",
      },
    },
    {
      type: "try",
      label: "Positive or negative?",
      question: {
        kind: "grid",
        id: "connotation.sort",
        question: "Do these words from Text C carry positive or negative connotations here?",
        columns: ["Positive", "Negative"],
        rows: [
          { label: "*planted* (her feet planted wide)", answer: [0] },
          { label: "*sprawled* (passengers sprawled across the seats)", answer: [1] },
          { label: "*hunched* (sat hunched in a corner)", answer: [1] },
          { label: "*welcome* (lights… like a welcome)", answer: [0] },
        ],
        explanation: "*Planted* suggests steady and rooted; *welcome* suggests safety and relief. *Sprawled* suggests collapse and *hunched* suggests fear.",
      },
    },
    {
      type: "highlight",
      id: "connotation.highlight",
      prompt: "A group of words can build one impression. Tap every sentence where the writer's choice of words shows that the **grandmother is calm**. There are 5 different ideas.",
      segments: CALM,
      ideas: ["She refuses to be frightened", "She stands rooted, watching the sea calmly", "She dismisses the storm as grumbling", "She shares a sandwich as if nothing is wrong", "She chews thoughtfully and calmly explains"],
    },
    {
      type: "samples",
      id: "connotation.samples",
      prompt: "Item: *Explain what the word 'sprawled' suggests about the passengers in paragraph 4.* [3] Rate each answer as an examiner would.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Answer A",
          text: "The writer uses a verb to describe the passengers, which creates a vivid image in the reader's mind.",
          level: 0,
          verdict: "Names the word class and claims a *vivid image* without saying what it is. Nothing about the passengers.",
        },
        {
          name: "Answer B",
          text: "Sprawled means they were lying across the seats. It is a good word choice that makes the reader feel sorry for them.",
          level: 1,
          verdict: "Gives the meaning, and a reaction, but not what the word suggests or why we feel sorry for them.",
        },
        {
          name: "Answer C",
          text: "Sprawled suggests the passengers are lying awkwardly with their arms and legs spread out, as if they have collapsed. They are too ill or exhausted to sit properly or care how they look, which shows how completely the storm has defeated them.",
          level: 2,
          verdict: "Meaning, connotation (*as if they have collapsed*) and effect (*the storm has defeated them*), all tied to this word.",
        },
      ],
    },
    {
      type: "try",
      label: "Your turn",
      messages: ["Now write one yourself: meaning, connotation, effect. Then compare with the model answer and redraft."],
      question: {
        kind: "written",
        id: "connotation.crept",
        question: "Paragraph 6: *the ferry, battered but unbroken,* **crept** *towards the far harbour*. Explain what the word *crept* suggests about the ferry at the end of the storm. [3]",
        modelAnswer:
          "Crept means it moved very slowly and quietly.\nIt suggests the ship is exhausted and damaged, edging forward carefully, almost as if afraid of waking the storm again.\nIt contrasts with the violent lurching and plunging earlier, showing that the danger has passed.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "connotation.teach",
      prompt: "Teach it: how do you explain the effect of a writer's choice of word?",
      modelAnswer:
        "First say what the word means in this context. Then think about its connotations: what it suggests beyond its meaning, and where else you would meet it. Finally explain the effect: what it shows about the character, place or mood and how the reader might feel. It helps to swap in a plainer word, because whatever is lost is the effect. Quote short and explain the word itself, not just its word class.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "connotation.exam-mcq",
          question: "Text: *The old man* **shuffled** *to the door.* What does *shuffled* suggest?",
          options: [
            { text: "He is old, tired or unwell, dragging his feet", correct: true, feedback: "Yes. *Shuffle* suggests slow, dragging steps." },
            { text: "He is in a hurry", feedback: "*Shuffled* is slow." },
            { text: "He is angry", feedback: "*Stormed* would suggest anger." },
            { text: "He is dancing", feedback: "A different meaning of *shuffle*, not in this context." },
          ],
        },
        {
          format: "tap",
          kind: "tap",
          id: "connotation.exam-tap",
          question: "Tap the word that suggests the girl is proud and confident.",
          text: "She [strode] across the stage and took the microphone.",
          explanation: "*Strode* suggests long, confident steps.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "connotation.exam-short",
          question: "Text: *The new block of flats* **loomed** *over the little houses.* Explain the effect of *loomed*. [2]",
          modelAnswer: "Loomed means it appeared very large and close above them.\nIt suggests something threatening or menacing, so the flats seem to dominate and endanger the small houses.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "connotation.p-define",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a word's connotation?",
      "options": [
        {
          "text": "Its dictionary meaning",
          "feedback": "That's its denotation."
        },
        {
          "text": "Its word class",
          "feedback": "Noun, verb and so on is grammar, not connotation."
        },
        {
          "text": "The feelings and ideas it suggests beyond its dictionary meaning",
          "correct": true,
          "feedback": "Yes. *Home* suggests warmth; *house* just names a building."
        },
        {
          "text": "How it is spelt",
          "feedback": "Spelling doesn't affect connotation."
        }
      ]
    },
    {
      "id": "connotation.p-trudged",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *After the match, the team trudged back to the changing room.* What does *trudged* suggest?",
      "options": [
        {
          "text": "They were in a hurry",
          "feedback": "*Trudged* is slow."
        },
        {
          "text": "They were tired and disappointed, probably after losing",
          "correct": true,
          "feedback": "Yes. Heavy, slow, unhappy steps."
        },
        {
          "text": "They were excited and celebrating",
          "feedback": "They'd skip or run."
        },
        {
          "text": "They walked quietly so as not to be heard",
          "feedback": "That would be *tiptoed* or *crept*."
        }
      ]
    },
    {
      "id": "connotation.p-devoured",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *She devoured the novel in a single evening.* Why might the writer choose *devoured* rather than *read*?",
      "options": [
        {
          "text": "It suggests she read hungrily and eagerly, as if starving, showing how much she loved the book",
          "correct": true,
          "feedback": "Yes: the connotation of eating hungrily, linked to her enthusiasm."
        },
        {
          "text": "It shows the book was short",
          "feedback": "*Devoured* is about her eagerness, not length."
        },
        {
          "text": "It shows she disliked the book",
          "feedback": "The opposite."
        },
        {
          "text": "It shows she ate while reading",
          "feedback": "Too literal: it's a metaphor for reading."
        }
      ]
    },
    {
      "id": "connotation.p-tap-negative",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word with negative connotations.",
      "text": "The new manager was described as [bossy] by the staff.",
      "explanation": "*Bossy* suggests someone unpleasantly controlling; *confident* or *firm* would be positive.",
      "form": "tap"
    },
    {
      "id": "connotation.p-tap-field",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three words that build a word field of war to describe the shoppers.",
      "text": "When the doors opened, the shoppers [charged] towards the sale rails, [seized] the bargains and [retreated] with their prizes.",
      "explanation": "*Charged*, *seized* and *retreated* make the sale sound like a battle.",
      "form": "tap"
    },
    {
      "id": "connotation.p-sort-connotation",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Positive or negative connotation?",
      "columns": [
        "Positive",
        "Negative"
      ],
      "rows": [
        {
          "label": "slender",
          "answer": [
            0
          ]
        },
        {
          "label": "scrawny",
          "answer": [
            1
          ]
        },
        {
          "label": "thrifty",
          "answer": [
            0
          ]
        },
        {
          "label": "stingy",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*Slender* and *scrawny* both mean thin; *thrifty* and *stingy* both mean careful with money. The connotation is the difference.",
      "form": "table"
    },
    {
      "id": "connotation.p-fix-thin",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type a word meaning *thin* that has negative connotations (it suggests weakness or illness).",
      "fields": [
        {
          "answers": [
            "scrawny",
            "skinny",
            "bony",
            "gaunt",
            "emaciated",
            "skeletal",
            "weedy",
            "underweight",
            "haggard"
          ],
          "format": "text"
        }
      ],
      "explanation": "e.g. *scrawny* or *gaunt*.",
      "form": "fix"
    },
    {
      "id": "connotation.p-fix-angry",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type one verb to replace *walked* that suggests the man was angry: *He walked out of the room.*",
      "fields": [
        {
          "answers": [
            "stormed",
            "stomped",
            "marched",
            "stalked",
            "flounced",
            "thundered",
            "strode off"
          ],
          "format": "text"
        }
      ],
      "explanation": "e.g. *stormed* or *stomped*.",
      "form": "fix"
    },
    {
      "id": "connotation.p-short-home",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between *house* and *home* in connotation. [2]",
      "modelAnswer": "Both mean a building where people live: the same denotation.\nHome also suggests warmth, family and belonging, while house is neutral.",
      "form": "short"
    },
    {
      "id": "connotation.p-short-field",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *The weeds invaded the garden, conquered the flower beds and occupied every corner of the lawn.* Explain how the word choice creates an effect. [3]",
      "modelAnswer": "Invaded, conquered and occupied come from the word field of war.\nThey present the weeds as an enemy army taking over territory.\nThis exaggerates how fast and aggressively they have spread, suggesting the gardener has lost a battle.",
      "form": "short"
    },
    {
      "id": "connotation.p-st-market",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract from a story.\nThe market was crammed with people. Traders bellowed their prices, and the air was thick with the smell of spices and frying onions.",
      "parts": [
        {
          "kind": "tap",
          "id": "connotation.p-st-market-1",
          "question": "Tap the word that suggests the traders shouted very loudly.",
          "text": "Traders [bellowed] their prices.",
          "explanation": "*Bellowed* suggests a deep, loud roar, like an animal.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "connotation.p-st-market-2",
          "question": "What does *crammed* suggest about the market?",
          "options": [
            {
              "text": "It was packed so full there was hardly any space",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It was quiet",
              "feedback": "The traders are bellowing."
            },
            {
              "text": "It was clean",
              "feedback": "Nothing about cleanliness."
            },
            {
              "text": "It was empty",
              "feedback": "The opposite."
            }
          ]
        },
        {
          "kind": "written",
          "id": "connotation.p-st-market-3",
          "question": "Explain what *thick* suggests about the smells. [2]",
          "modelAnswer": "Thick suggests the smells were so strong and dense they seemed almost solid.\nIt makes the market feel crowded and overwhelming to the senses.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
