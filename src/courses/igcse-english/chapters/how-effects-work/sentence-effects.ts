import type { Topic } from "../../schema";
import { NIGHT_FERRY, textOf } from "../../texts";

// 0500 Paper 1 Question 3 (R4): sentence structure and punctuation. The 2027 specimen mark scheme credits comments on
// "grammar/syntax and punctuation devices" only in addition to comments on vocabulary, and only when linked to effect.
// Notes, then a workshop on "The night ferry".

export const sentenceEffects: Topic = {
  id: "sentence-effects",
  title: "Sentence structure for effect",
  summary: "How short and long sentences, lists, contrasts and punctuation change the pace and feeling of a story, and how to write about them as an extra to your comments on words. Practised on 'The night ferry'.",
  minutes: 16,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Structures and what they can do",
          text: "- **Short sentence:** a jolt. It can shock, build tension, or stress one fact: *I stared at her.*\n- **Long sentence:** can build up detail, speed up (breathless action) or slow down (calm, flowing description).\n- **List:** piles up details or actions, suggesting a lot happening or something overwhelming.\n- **Contrast side by side** (juxtaposition): two very different things in one sentence, so each stands out: *tossed about like a toy in a bath, and she was eating lunch*.\n- **Where a word is placed:** the end of a sentence, or a one-line paragraph, gets the most weight.\n- **Punctuation:** a colon pauses before a reveal; a semicolon balances two linked ideas; a dash adds a sudden extra; an ellipsis (…) trails off or builds suspense.",
        },
        {
          heading: "Writing about structure",
          text: "1. **Identify** the structure briefly: *a short sentence*, *a list of verbs*.\n2. **Link** it to what the words describe.\n3. **Explain the effect** on pace, tension or the reader.\nThe 2027 mark scheme credits structure comments only **in addition to** comments on words. Use one as an extra layer on a phrase you'd choose anyway.",
        },
        {
          heading: "Climbed… hung… and then plunged",
          tone: "example",
          text: "Text: *The ferry lurched, climbed a wall of water, hung for a sickening moment at the top and then plunged.*\n- Words: *lurched* (out of control), *sickening* (fear and nausea), *plunged* (a steep, sudden fall).\n- Structure: a list of verbs in order, like the ship's movement: up, a pause, then down. The phrase *hung for a sickening moment* delays the end of the sentence, so the reader waits, like the passengers, for the fall.\n- Effect: the sentence makes us feel the ride, not just read about it.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Short sentences are common: only comment on one when you can say **why it's short here**.\n- Look at the first and last sentence of a paragraph; writers put weight there.\n- A contrast inside one sentence often reveals character: notice what is set side by side.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- *The writer uses a short sentence to create tension*, with no link to what the sentence says.\n- Writing about punctuation instead of the words.\n- Counting words in sentences: the effect matters, not the number.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Juxtaposition", meaning: "Placing two very different things side by side so the contrast stands out." },
        { term: "Minor sentence", meaning: "A sentence without a main verb, used for emphasis, e.g. *Silence.*" },
      ],
      points: [
        "Short sentence: shock, tension or emphasis. Long sentence: build-up, breathless speed or slow calm.",
        "Lists pile up actions or details; contrasts in one sentence make each part stand out.",
        "Colon: pause before a reveal. Semicolon: balance. Dash: sudden extra. Ellipsis: suspense or trailing off.",
        "Comment on structure as an extra to comments on words, and always link it to effect.",
      ],
      mistakes: ["Saying a short sentence 'creates tension' without explaining why here."],
      examTips: ["Look at the first and last sentences of paragraphs: writers put weight there."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "The shape of the sentences in *The night ferry*: how they make the storm and the grandmother feel the way they do.",
    },
    {
      type: "read",
      label: "Text C",
      title: "The night ferry",
      intro: "Reread Text C if you need to. Notice where the sentences get short.",
      text: textOf(NIGHT_FERRY),
    },
    {
      type: "try",
      label: "The jolt",
      question: {
        kind: "tap",
        id: "sentence-effects.tap-short",
        question: "Paragraph 5. Tap the short sentence that shows the narrator's shock at her grandmother.",
        text: "My grandmother sat down, unwrapped a cheese sandwich and offered me half. [I stared at her.] The ship was being tossed about like a toy in a bath, and she was eating lunch.",
        explanation: "After the long, ordinary sentence about the sandwich, four words stop the reader: the narrator can't believe it.",
      },
    },
    {
      type: "try",
      label: "Feel the ride",
      question: {
        kind: "mcq",
        id: "sentence-effects.plunged",
        question: "*The ferry lurched, climbed a wall of water, hung for a sickening moment at the top and then plunged.* What does the structure add?",
        options: [
          { text: "The verbs follow the ship's movement in order, and the pause before *plunged* makes the reader wait for the fall", correct: true, feedback: "Yes. The sentence moves like the ship." },
          { text: "It is a long sentence, so it is boring", feedback: "Length isn't the point: what the structure does is." },
          { text: "It shows the ferry is moving slowly and calmly", feedback: "Every verb is violent or frightening." },
          { text: "It describes the passengers' feelings", feedback: "It's about the ship's movement, though *sickening* hints at feeling." },
        ],
      },
    },
    {
      type: "try",
      label: "Side by side",
      question: {
        kind: "mcq",
        id: "sentence-effects.lunch",
        question: "*The ship was being tossed about like a toy in a bath, and she was eating lunch.* Why join these two ideas in one sentence?",
        options: [
          { text: "Setting the danger right beside something so ordinary makes the grandmother's calm seem astonishing, even funny", correct: true, feedback: "Yes. The plain *and* puts the two side by side." },
          { text: "To show the grandmother was hungry", feedback: "It's about her calm, not her hunger." },
          { text: "To make the sentence longer", feedback: "Length isn't an effect." },
          { text: "To show that the storm has ended", feedback: "The ship is still being *tossed about*." },
        ],
      },
    },
    {
      type: "samples",
      id: "sentence-effects.samples",
      prompt: "Item: *Explain how the writer uses the sentence 'It started to shout soon enough.' at the start of paragraph 3.* [3] Rate each answer.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Answer A",
          text: "It is a short sentence. Short sentences create tension and make the reader want to read on.",
          level: 0,
          verdict: "A general claim that could be said of any short sentence. Nothing about this one.",
        },
        {
          name: "Answer B",
          text: "The short sentence opens the paragraph abruptly, like the storm itself. It picks up the grandmother's warning, *wait till it starts to shout*, so the reader knows at once that the worst is here, and *shout* continues the idea of the storm as an angry person.",
          level: 2,
          verdict: "Links the shape to the storm's suddenness, the echo of her warning, and the personification.",
        },
        {
          name: "Answer C",
          text: "It shows that the storm got worse, as the grandmother said it would.",
          level: 1,
          verdict: "Understands the meaning and the link to her warning, but says nothing about how the sentence works.",
        },
      ],
    },
    {
      type: "try",
      label: "Your turn",
      messages: ["Words first, then the structure as an extra layer."],
      question: {
        kind: "written",
        id: "sentence-effects.semicolon",
        question: "Paragraph 4: *A man in a business suit was praying under his breath; a teenage boy who had been laughing at the waves an hour earlier now sat hunched in a corner, his phone dark in his hand.* How do the words and the structure show the effect of the storm on the passengers? [3]",
        modelAnswer:
          "Praying and hunched suggest fear: one man is desperate and the boy shrinks into himself.\nThe semicolon sets two very different passengers side by side, suggesting the storm has frightened everyone, whatever their age.\nThe sentence contrasts the boy laughing an hour earlier with him now, and ends on his phone dark, an image of his confidence switched off.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "sentence-effects.teach",
      prompt: "Teach it: how should you write about sentence structure in Question 3?",
      modelAnswer:
        "Comment on the words first, then add structure as an extra layer. Name the structure briefly, such as a short sentence, a list or a contrast, then link it to what the sentence describes and explain its effect on pace, tension or the reader. Always explain why the structure is used here, because a general claim like 'short sentences create tension' earns nothing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "sentence-effects.exam-mcq",
          question: "Text: *She opened the letter. Rejected.* What is the effect of the one-word sentence?",
          options: [
            { text: "It hits hard, like the shock of the news itself", correct: true, feedback: "Yes. One word, all weight." },
            { text: "It shows the writer forgot the verb", feedback: "It's a deliberate minor sentence." },
            { text: "It slows the story down calmly", feedback: "It's abrupt, not calm." },
            { text: "It makes her seem happy", feedback: "*Rejected* is bad news." },
          ],
        },
        {
          format: "sort",
          kind: "grid",
          id: "sentence-effects.exam-sort",
          question: "Which effect does each punctuation mark usually create?",
          columns: ["Pause before a reveal", "Suspense or trailing off"],
          rows: [
            { label: "Colon: *There was only one thing left to do: run.*", answer: [0] },
            { label: "Ellipsis: *The footsteps stopped outside the door…*", answer: [1] },
          ],
          explanation: "The colon holds back *run*; the ellipsis leaves the reader waiting.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "sentence-effects.exam-short",
          question: "Text: *He ran past the station, past the market, past the river, past everything he had ever known.* Explain the effect of the structure. [2]",
          modelAnswer: "The repeated past builds a list that speeds up, like his running.\nEnding on everything he had ever known shows he is leaving his whole old life behind, which makes the moment feel huge.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sentence-effects.p-short-sentence",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *We searched the house all evening, calling her name in every room, under every bed and behind every door. Nothing.* What is the main effect of *Nothing.*?",
      "options": [
        {
          "text": "It makes the paragraph longer",
          "feedback": "It's one word."
        },
        {
          "text": "It's a mistake: a sentence needs a verb",
          "feedback": "A deliberate minor sentence."
        },
        {
          "text": "It shows they found her",
          "feedback": "It shows the opposite."
        },
        {
          "text": "After the long, busy search, the single word stops the reader with the shock of failure",
          "correct": true,
          "feedback": "Yes. Structure linked to meaning."
        }
      ]
    },
    {
      "id": "sentence-effects.p-juxtaposition",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *Outside, the city burned. Inside, my grandmother was icing a cake.* What does placing these two sentences side by side create?",
      "options": [
        {
          "text": "A description of the weather",
          "feedback": "Nothing about weather."
        },
        {
          "text": "A simile",
          "feedback": "There's no comparison with *like* or *as*."
        },
        {
          "text": "A shocking contrast between disaster and calm, everyday life that makes each more striking",
          "correct": true,
          "feedback": "Yes: juxtaposition."
        },
        {
          "text": "A list of events in time order",
          "feedback": "It's a contrast, not a sequence."
        }
      ]
    },
    {
      "id": "sentence-effects.p-tap-short",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the short sentence the writer uses to build tension.",
      "text": "I reached the top of the stairs and pushed open the door of my bedroom. [Someone had been there.] My books were scattered across the floor.",
      "explanation": "After the long, ordinary first sentence, the short one delivers the discovery like a jolt.",
      "form": "tap"
    },
    {
      "id": "sentence-effects.p-sort-structure",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which effect does each structure create here?",
      "columns": [
        "Speeds things up",
        "Slows things down"
      ],
      "rows": [
        {
          "label": "*Run. Now. Go.*",
          "answer": [
            0
          ]
        },
        {
          "label": "*The afternoon stretched on, slow and golden, as the river wound lazily between the fields towards the distant hills.*",
          "answer": [
            1
          ]
        },
        {
          "label": "*He grabbed the bag, jumped the fence, sprinted across the yard.*",
          "answer": [
            0
          ]
        },
        {
          "label": "*She waited… and waited… and waited.*",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Short sentences and quick lists of actions speed up; long, flowing sentences and ellipses slow down.",
      "form": "table"
    },
    {
      "id": "sentence-effects.p-short-list",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *The kitchen was chaos: pans boiling over, the dog barking, the baby crying, the phone ringing.* Explain the effect of the list. [2]",
      "modelAnswer": "The list piles up noises and problems one after another.\nIt makes the scene feel overwhelming and hectic, as if everything is happening at once.",
      "form": "short"
    },
    {
      "id": "sentence-effects.p-short-verbs",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *She ran, stumbled, fell, got up and ran again.* Explain how the structure creates an effect. [3]",
      "modelAnswer": "The sentence is a list of short verbs with no description.\nThe quick commas create a fast, breathless rhythm, like her running.\nThe sequence of falling and getting up shows her desperation and determination to escape.",
      "form": "short"
    },
    {
      "id": "sentence-effects.p-st-exam",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract from a story.\nThe exam hall was silent. Two hundred pens scratched. Somewhere a clock ticked, slow and heavy, each second dropping into the room like a stone into a well. I looked at the first question. I looked again. I knew none of it.",
      "parts": [
        {
          "kind": "tap",
          "id": "sentence-effects.p-st-exam-1",
          "question": "Tap the onomatopoeic word that describes the clock.",
          "text": "Somewhere a clock [ticked], slow and heavy.",
          "explanation": "*Ticked* imitates the clock's sound.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sentence-effects.p-st-exam-2",
          "question": "Explain the simile *each second dropping into the room like a stone into a well*. [2]",
          "modelAnswer": "It compares each second to a heavy stone falling into deep water.\nIt suggests time feels slow, heavy and ominous, as each second sinks without trace.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "sentence-effects.p-st-exam-3",
          "question": "Explain how the writer uses short sentences in the final three sentences to create an effect. [3]",
          "modelAnswer": "The short sentences slow the moment down and show the narrator's growing panic.\nThe repetition of I looked suggests disbelief, checking again in case of a mistake.\nThe last, blunt sentence I knew none of it lands like a blow, emphasising the shock.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
