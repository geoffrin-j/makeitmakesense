import type { Topic } from "../../schema";
import { ICE_ROAD, textOf } from "../../texts";

// 0500 Paper 1, Question 1 (R1): words and phrases in context ("as used in the text", "Identify a word that means…").
// Notes, then a workshop (docs/english.md).

export const wordsInContext: Topic = {
  id: "words-in-context",
  title: "Words and phrases in context",
  summary: "Working out what a word means as used in the text: reading the sentence around it, matching the word class, testing a substitute, choosing the right meaning of a word with several, and finding a word in a paragraph that matches a given meaning.",
  minutes: 16,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Two kinds of question",
          text: "- **Meaning in context:** *Give the meaning of 'dashed' as it is used in the text.* Many words have several meanings; only one fits here.\n- **Find the word:** *Identify the word in paragraph 2 that means 'very old'.* Give just that one word, from that paragraph.\nUnfamiliar words are tested too: the **context** (the sentence and the ones around it) lets you work them out.",
        },
        {
          heading: "Three checks",
          text: "1. **Word class.** Is it a noun, verb, adjective or adverb here? Your answer should be the same class: *will temper the heat* → a verb, *make milder*.\n2. **Context clues.** What's happening in the sentence? *Hopes were dashed when the rains failed* → hopes ruined, not running.\n3. **Substitution.** Put your meaning in place of the word. Does the sentence still make sense?",
        },
        {
          heading: "A cautious ascent",
          tone: "example",
          text: "Text: *The climbers made a cautious ascent, testing every hold before trusting it with their weight.* Item: *Give the meaning of 'cautious' as used in the text.* [1]\n1. Word class: it describes *ascent*, so it's an adjective.\n2. Context: *testing every hold* → taking care to avoid danger.\n3. Substitute: *a careful ascent*. It makes sense.\nAnswer: **careful (avoiding risk).**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- For *Identify the word*, copy exactly one word: copying the whole sentence doesn't show you found it.\n- Always do the substitution test before you move on.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Giving the most common meaning instead of the one in context (*striking coat* → *hitting*).\n- An answer of the wrong word class.\n- Choosing a word from outside the named paragraph.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Context", meaning: "The words and sentences around a word, which show what it means here." },
        { term: "Substitution test", meaning: "Putting your meaning in place of the word to check the sentence still makes sense." },
      ],
      points: [
        "*As used in the text* means: choose the meaning that fits here.",
        "Match the word class: verb for verb, adjective for adjective.",
        "Use context clues for unfamiliar words.",
        "For *Identify a word that means…*, give just one word from the named paragraph.",
      ],
      mistakes: ["Giving the most common meaning instead of the one in context."],
      examTips: ["Always do the substitution test before you move on."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Words from *The ice road*: find them, choose their meaning in context, then explain one.",
    },
    {
      type: "read",
      label: "Text A",
      title: "The ice road",
      intro: "Reread Text A if you need to. It stays one tap away at the top of the screen.",
      text: textOf(ICE_ROAD),
    },
    {
      type: "try",
      label: "Find the word",
      question: {
        kind: "typed",
        id: "words-in-context.w-painstaking",
        question: "Identify the word in paragraph 2 that means 'done with great care and effort'. [1]",
        fields: [{ answers: ["painstaking"], format: "text" }],
        explanation: "*Building the road is painstaking work.*",
      },
    },
    {
      type: "try",
      label: "Find the word",
      question: {
        kind: "typed",
        id: "words-in-context.w-fragile",
        question: "Identify the word in paragraph 6 that means 'easily damaged'. [1]",
        fields: [{ answers: ["fragile"], format: "text" }],
        explanation: "*It would… cross fragile ground.*",
      },
    },
    {
      type: "try",
      label: "Meaning in context",
      question: {
        kind: "mcq",
        id: "words-in-context.w-bear",
        question: "Paragraph 2: *as soon as the ice can bear the weight of a light vehicle*. What does *bear* mean here?",
        options: [
          { text: "Support, hold up", correct: true, feedback: "Yes. The ice must hold the vehicle up without breaking." },
          { text: "A large wild animal", feedback: "A noun meaning; here *bear* is a verb after *can*." },
          { text: "Put up with something unpleasant", feedback: "Ice can't feel or tolerate anything." },
          { text: "Give birth to", feedback: "Doesn't fit the context." },
        ],
      },
    },
    {
      type: "samples",
      id: "words-in-context.samples",
      prompt: "Item: *Give the meaning of 'blank' as it is used in paragraph 4 ('the landscape is a white blank').* [1] Rate each answer.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        { name: "Answer A", text: "an empty space with nothing to see", level: 2, verdict: "The meaning in context: the landscape has no features at all." },
        { name: "Answer B", text: "a blank page with no writing", level: 0, verdict: "The usual meaning of *blank*, not its meaning in this sentence about a landscape." },
        { name: "Answer C", text: "white", level: 1, verdict: "Repeats the colour already given and misses the idea of emptiness." },
      ],
    },
    {
      type: "try",
      label: "Explain it",
      question: {
        kind: "written",
        id: "words-in-context.w-rumble",
        question: "Give the meaning of 'rumble' as it is used in paragraph 1 ('lorries rumble over four hundred kilometres of ice'), and explain how the context helps. [2]",
        modelAnswer: "Rumble means to move along making a deep, heavy, continuous noise.\nThe context of heavy lorries crossing ice shows it describes their loud, slow movement.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "words-in-context.teach",
      prompt: "Teach it: how do you work out the meaning of a word *as it is used in the text*?",
      modelAnswer:
        "Read the whole sentence, and those around it, to see what is happening. Work out the word class, because your answer should be the same kind of word. Choose the meaning that fits this context, not just the most common one, since many words have several. Then substitute your meaning into the sentence: if it makes sense and keeps the idea, it is probably right.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "words-in-context.exam-fix",
          question: "Text: *The ancient walls, worn smooth by centuries of wind, still guarded the town.* Type the word from the text that means *very old*.",
          fields: [{ answers: ["ancient"], format: "text" }],
          explanation: "*Ancient* means very old; *centuries* is a time span, not a describing word.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "words-in-context.exam-mcq",
          question: "Text: *The manager agreed to waive the fee because the delay was the company's fault.* What does *waive* mean here?",
          options: [
            { text: "Not charge (give up the right to)", correct: true, feedback: "Yes. The company's fault, so no fee." },
            { text: "Move a hand from side to side", feedback: "That's *wave*." },
            { text: "Double", feedback: "It was the company's fault, so they wouldn't increase it." },
            { text: "Explain", feedback: "Doesn't fit the sentence." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "words-in-context.exam-short",
          question: "Text: *The proposal met with fierce opposition, and the council was forced to shelve it.* Give the meaning of *shelve* as used here, and explain how the context helps. [2]",
          modelAnswer: "Shelve means to put a plan aside or postpone it, not to put it on a shelf.\nThe context of fierce opposition forcing the council shows the plan was stopped for now.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "words-in-context.p-dashed",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Text: *Her hopes of a place in the team were dashed by the injury.* What does *dashed* mean here?",
      "options": [
        {
          "text": "Raised",
          "feedback": "The opposite."
        },
        {
          "text": "Ran quickly",
          "feedback": "Hopes can't run: another meaning of *dash*."
        },
        {
          "text": "Destroyed",
          "correct": true,
          "feedback": "Yes. Hopes that are dashed are ruined."
        },
        {
          "text": "Drawn as a line",
          "feedback": "Another meaning, not this one."
        }
      ]
    },
    {
      "id": "words-in-context.p-temper",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *A cool breeze tempered the afternoon heat.* What does *tempered* mean here?",
      "options": [
        {
          "text": "Hardened",
          "feedback": "That's tempered steel: a different meaning."
        },
        {
          "text": "Made angry",
          "feedback": "A breeze can't be angry."
        },
        {
          "text": "Made milder",
          "correct": true,
          "feedback": "Yes. The breeze reduced the heat."
        },
        {
          "text": "Made hotter",
          "feedback": "A cool breeze does the opposite."
        }
      ]
    },
    {
      "id": "words-in-context.p-reverse",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Paragraph: *The square was usually crowded, but that morning it was deserted. A single pigeon pecked at the stones.* Which word in the paragraph means *empty of people*?",
      "options": [
        {
          "text": "usually",
          "feedback": "An adverb of frequency."
        },
        {
          "text": "deserted",
          "correct": true,
          "feedback": "Yes. An adjective meaning empty of people."
        },
        {
          "text": "crowded",
          "feedback": "The opposite."
        },
        {
          "text": "single",
          "feedback": "Means only one."
        }
      ]
    },
    {
      "id": "words-in-context.p-tap-means",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that means *very tired*.",
      "text": "After the long climb, the walkers were [exhausted] and sat down without a word.",
      "explanation": "*Exhausted* means very tired.",
      "form": "tap"
    },
    {
      "id": "words-in-context.p-tap-context",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word used in the sense of *made something less severe*.",
      "text": "The judge [mitigated] the sentence because the boy had confessed, and the court soon emptied.",
      "explanation": "*Mitigated* means made less severe.",
      "form": "tap"
    },
    {
      "id": "words-in-context.p-sort-meaning",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which meaning does *cast* have in each sentence?",
      "columns": [
        "Threw",
        "Actors",
        "Shape made in a mould"
      ],
      "rows": [
        {
          "label": "The fisherman cast his line into the river.",
          "answer": [
            0
          ]
        },
        {
          "label": "The whole cast came on stage to bow.",
          "answer": [
            1
          ]
        },
        {
          "label": "The statue was a bronze cast of the original.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Context decides the meaning.",
      "form": "table"
    },
    {
      "id": "words-in-context.p-fix-ancient",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Text: *The ancient walls had stood for a thousand years.* Type the word from the text that means *very old*.",
      "fields": [
        {
          "answers": [
            "ancient"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Ancient* means very old.",
      "form": "fix"
    },
    {
      "id": "words-in-context.p-fix-reluctantly",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Text: *She handed over the keys reluctantly, as if they were precious.* Type the word from the text that means *unwillingly*.",
      "fields": [
        {
          "answers": [
            "reluctantly"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Reluctantly* means unwillingly.",
      "form": "fix"
    },
    {
      "id": "words-in-context.p-fix-scarce",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *Water was scarce that summer, so the farmers rationed every drop.* Type the word from the text that means *in short supply*.",
      "fields": [
        {
          "answers": [
            "scarce"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Scarce* means in short supply; *rationed* is what they did about it.",
      "form": "fix"
    },
    {
      "id": "words-in-context.p-fix-candid",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *In a candid interview, the minister admitted the plan had failed.* Type the word from the text that means *honest and direct*.",
      "fields": [
        {
          "answers": [
            "candid"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Candid* means frank and honest.",
      "form": "fix"
    },
    {
      "id": "words-in-context.p-short-bright",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Text: *She was a bright student who solved the puzzle in minutes.* Give the meaning of *bright* as it is used in the text. [1]",
      "modelAnswer": "Clever or intelligent (not shining), shown by solving the puzzle quickly.",
      "form": "short"
    },
    {
      "id": "words-in-context.p-short-shelve",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *After the protests, the council decided to shelve the plan for the new road.* Give the meaning of *shelve* as used here, and explain how the context helps. [2]",
      "modelAnswer": "Shelve means to put the plan aside or postpone it, not to put it on a shelf.\nThe protests explain why the council stopped the plan for now.",
      "form": "short"
    },
    {
      "id": "words-in-context.p-short-striking",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Text: *The most striking feature of the town was its silence.* Give the meaning of *striking* as used here, and explain why the most common meaning doesn't fit. [2]",
      "modelAnswer": "Here striking means very noticeable or impressive.\nThe common meaning, hitting, makes no sense because silence can't hit anything.",
      "form": "short"
    },
    {
      "id": "words-in-context.p-st-letter",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract.\nThe letter was brief and formal. The company regretted that it could not honour the original price, citing a sharp rise in costs. It offered, by way of compensation, a modest discount on future orders. Mrs Adeyemi read it twice, then filed it, unimpressed, under *Disputes*.",
      "parts": [
        {
          "kind": "written",
          "id": "words-in-context.p-st-letter-1",
          "question": "Give the meaning of *honour* as it is used in the extract. [1]",
          "modelAnswer": "Keep to, or stick to, an agreement (here, the price that was promised).",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "words-in-context.p-st-letter-2",
          "question": "Type the word from the extract that means *giving as a reason*.",
          "fields": [
            {
              "answers": [
                "citing"
              ],
              "format": "text"
            }
          ],
          "explanation": "*Citing* means giving as a reason or example.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "words-in-context.p-st-letter-3",
          "question": "Using your own words, explain what *a modest discount* means. [2]",
          "modelAnswer": "A small, not very generous reduction.\nIn the amount she would pay for later orders.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "words-in-context.p-st-letter-4",
          "question": "Explain what *filed it, unimpressed, under Disputes* suggests about Mrs Adeyemi's reaction. [2]",
          "modelAnswer": "She was not satisfied by the offer or persuaded by the reason.\nShe intends to challenge or argue about it, treating it as a disagreement.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
