import type { Topic } from "../../schema";
import { KEEPERS, textOf } from "../../texts";

// 0500 Paper 1, Question 1 (R3): analyse, evaluate and develop ideas, using appropriate support from the text.
// Notes, then a workshop (docs/english.md).

export const supportingEvidence: Topic = {
  id: "supporting-evidence",
  title: "Supporting answers with evidence",
  summary: "Backing up an answer with the right evidence: choosing short, precise quotations, embedding them in your sentence, linking them clearly to your point, and knowing when a quotation is needed and when it isn't.",
  minutes: 16,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "When you need evidence",
          text: "Items that say *Support your answer*, *Use details from the text* or *Explain how the writer shows…* want **evidence**: proof from the text that your point is right.\nItems that say **use your own words** want explanation, not quotation.",
        },
        {
          heading: "Point, short quotation, link",
          text: "1. **Point:** what you are claiming.\n2. **Short quotation:** the exact words that prove it, usually two to six words.\n3. **Link:** how they prove it: *which shows…*, *suggesting…*.\nEmbed the quotation in your own sentence: *The walls are \"cold\" and \"bare\", which makes the room feel unwelcoming.*",
        },
        {
          heading: "The ferry",
          tone: "example",
          text: "Text: *The old ferry groaned as it pulled away, its paint peeling and its engine coughing black smoke.* Item: *What impression does the writer give of the ferry? Support your answer.* [2]\n- Point: old and neglected → evidence *paint peeling*.\n- Point: struggling, unreliable → evidence *coughing black smoke*, *groaned*.\nAnswer: **The ferry seems old and neglected, with its \"paint peeling\", and it struggles, its engine \"coughing black smoke\".**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- If you can't explain why a quotation proves your point, choose another.\n- Choose different quotations for different points.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Copying long chunks: the examiner can't see which words you mean.\n- Dropping a quotation in with no link to the point.\n- General comments such as *the writer uses great imagery*.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Embedded quotation", meaning: "A short quotation built into your own sentence." },
        { term: "Evidence", meaning: "Words from the text that prove your point." },
      ],
      points: [
        "Point → short quotation → link (*which shows…*).",
        "Usually two to six words: the exact words that prove it.",
        "Embed quotations in your sentence.",
        "Don't quote when asked for your own words.",
      ],
      mistakes: ["Copying long chunks.", "Dropping a quotation in with no link to the point."],
      examTips: ["If you can't explain why the quotation proves the point, choose another one."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Back to *Keepers of the light*. Pick precise evidence, judge three answers, then write your own with embedded quotations.",
    },
    {
      type: "read",
      label: "Text A",
      title: "Keepers of the light",
      intro: "Reread Text A if you need to. It stays one tap away at the top of the screen.",
      text: textOf(KEEPERS),
    },
    {
      type: "try",
      label: "Pick the evidence",
      question: {
        kind: "tap",
        id: "supporting-evidence.w-repetitive",
        question: "Point: *the keepers' work was repetitive.* Tap the most precise evidence.",
        text: "Three men shared a tower for weeks at a time, [climbing the same hundred and twelve steps dozens of times a day] to wind the clockwork that turned the lens.",
        explanation: "*The same… dozens of times a day* proves repetition.",
      },
    },
    {
      type: "try",
      label: "Pick the evidence",
      question: {
        kind: "tap",
        id: "supporting-evidence.w-brave",
        question: "Point: *the keepers were brave.* Tap the most precise evidence.",
        text: "Their logbooks list dozens of rescues, often carried out by [rowing out into seas that larger boats would not attempt].",
        explanation: "Going where larger boats wouldn't shows courage.",
      },
    },
    {
      type: "samples",
      id: "supporting-evidence.samples",
      prompt: "Item: *How does the writer show the keepers were brave? Support your answer.* [2] Rate each answer.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        { name: "Answer A", text: "They were brave. \"One keeper, in his sixties, spent a whole night in an open boat holding an injured fisherman's head above the water.\"", level: 1, verdict: "Relevant, but a long quotation dropped in with no link explaining what it shows." },
        { name: "Answer B", text: "They rowed into seas \"that larger boats would not attempt\", taking risks others avoided, and one keeper in his sixties spent \"a whole night in an open boat\" to save a fisherman.", level: 2, verdict: "Two short, embedded quotations, each linked to the point." },
        { name: "Answer C", text: "The writer uses lots of description to show bravery.", level: 0, verdict: "A general comment, with no evidence." },
      ],
    },
    {
      type: "try",
      label: "Support it",
      messages: ["Your turn: point, short quotation, link. Twice."],
      question: {
        kind: "written",
        id: "supporting-evidence.w-impression",
        question: "What impression does the writer give of the keepers' working life? Support your answer with two short quotations. [3]",
        modelAnswer: "Their work was hard and repetitive, climbing \"the same hundred and twelve steps dozens of times a day\".\nIt was dangerous, as \"waves broke over the gallery\" in storms.\nIt was isolated, since supply boats \"could be delayed for a month\".",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "supporting-evidence.teach",
      prompt: "Teach it: how do you support an answer with evidence from the text?",
      modelAnswer:
        "Make your point first, then choose the shortest quotation that proves it: the exact word or phrase, usually a few words. Embed it in your own sentence rather than dropping it in on its own, and link it to the point with a phrase like 'which shows' or 'suggesting'. Don't copy long chunks, and don't quote when the question asks for your own words.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "supporting-evidence.exam-tap",
          question: "Point: *the writer felt out of place at the party.* Tap the most precise evidence.",
          text: "Everyone else seemed to know each other, and I [stood by the wall clutching my drink] as the music grew louder.",
          explanation: "Standing apart and clutching a drink shows awkwardness.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "supporting-evidence.exam-mcq",
          question: "Which sentence embeds a quotation best?",
          options: [
            { text: "The guard \"barked\" his orders, making him sound aggressive.", correct: true, feedback: "Yes. Short, embedded and linked." },
            { text: "The guard is aggressive. \"He barked his orders at the prisoners.\"", feedback: "Dropped in, with no link." },
            { text: "The guard barked his orders.", feedback: "No quotation marks and no explanation." },
            { text: "\"Barked.\"", feedback: "Not a sentence and no point." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "supporting-evidence.exam-short",
          question: "Text: *The old ferry groaned as it pulled away, its paint peeling and its engine coughing black smoke.* What impression does the writer give of the ferry? Support your answer. [2]",
          modelAnswer: "The ferry seems old and in poor condition, with its \"paint peeling\".\nIt seems to struggle or be unreliable, as the engine is \"coughing black smoke\" and it \"groaned\".",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "supporting-evidence.p-precise",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Point: *the town was poor.* Which quotation supports it best?",
      "options": [
        {
          "text": "\"on a Tuesday\"",
          "feedback": "Irrelevant."
        },
        {
          "text": "\"a town by the river\"",
          "feedback": "Neutral."
        },
        {
          "text": "\"the people\"",
          "feedback": "Not evidence of anything."
        },
        {
          "text": "\"boarded-up shops\"",
          "correct": true,
          "feedback": "Yes. Closed shops suggest poverty."
        }
      ]
    },
    {
      "id": "supporting-evidence.p-embed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence embeds a quotation best?",
      "options": [
        {
          "text": "The soldier trudged home.",
          "feedback": "No quotation marks or explanation."
        },
        {
          "text": "Trudged.",
          "feedback": "No point, no sentence."
        },
        {
          "text": "The soldier \"trudged\" home, which suggests exhaustion.",
          "correct": true,
          "feedback": "Yes. Short, embedded and linked."
        },
        {
          "text": "The soldier was tired. \"He trudged home slowly through the mud.\"",
          "feedback": "Dropped in with no link."
        }
      ]
    },
    {
      "id": "supporting-evidence.p-own-words-no-quote",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A question says *Using your own words, explain what the writer suggests about the island.* How should you use evidence?",
      "options": [
        {
          "text": "Quote as much as possible",
          "feedback": "That's lifting."
        },
        {
          "text": "Quote one long sentence",
          "feedback": "Still lifting."
        },
        {
          "text": "Leave evidence out and guess",
          "feedback": "Base your explanation on the text."
        },
        {
          "text": "Explain in your own words; don't rely on quotations",
          "correct": true,
          "feedback": "Yes. Quoting would be lifting here."
        }
      ]
    },
    {
      "id": "supporting-evidence.p-tap-proud",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Point: *the father was proud of his daughter.* Tap the best evidence.",
      "text": "At the ceremony, he [showed her medal to everyone near him] and kept checking his camera.",
      "explanation": "Showing the medal to everyone shows pride.",
      "form": "tap"
    },
    {
      "id": "supporting-evidence.p-tap-fear",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Point: *the narrator was terrified.* Tap the two most precise pieces of evidence.",
      "text": "In the dark corridor my [breath came in short gasps] and my legs [refused to move].",
      "explanation": "Physical signs of fear: gasping and freezing.",
      "form": "tap"
    },
    {
      "id": "supporting-evidence.p-sort-quote",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Point: *the market was chaotic.* Is each quotation good evidence?",
      "columns": [
        "Good evidence",
        "Weak evidence"
      ],
      "rows": [
        {
          "label": "\"traders shouting over each other\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"carts jammed in every lane\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"the market opens at six\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Evidence must prove the point.",
      "form": "table"
    },
    {
      "id": "supporting-evidence.p-fix-quote",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Text: *The puppy bounded across the garden, its tail a blur.* Type the single word that best shows the puppy was full of energy.",
      "fields": [
        {
          "answers": [
            "bounded"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Bounded* means leapt energetically.",
      "form": "fix"
    },
    {
      "id": "supporting-evidence.p-short-evidence",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *The cabin was freezing: frost covered the inside of the windows.* How does the writer show the cabin was cold? Support your answer. [2]",
      "modelAnswer": "The writer says it was \"freezing\".\nThere was \"frost\" on the inside of the windows, which shows how cold it was indoors.",
      "form": "short"
    },
    {
      "id": "supporting-evidence.p-short-workshop",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *The kitchen was a battlefield: pans clattered, steam billowed and the head chef barked orders.* What impression does the writer give of the kitchen? Support your answer. [2]",
      "modelAnswer": "It seems chaotic and noisy, a \"battlefield\" where \"pans clattered\".\nIt seems tense and pressured, as the chef \"barked orders\".",
      "form": "short"
    },
    {
      "id": "supporting-evidence.p-short-support",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *The old lighthouse keeper moved slowly, his eyes fixed on the horizon, and he spoke to his gulls more than to the visitors.* What impression does the writer give of the keeper? Support your answer with two short quotations. [3]",
      "modelAnswer": "He seems old or tired, as he \"moved slowly\".\nHe seems watchful or lost in thought, with \"his eyes fixed on the horizon\".\nHe seems solitary or prefers animals to people, speaking \"to his gulls more than to the visitors\".",
      "form": "short"
    },
    {
      "id": "supporting-evidence.p-st-climb",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the extract.\nThe last hundred metres were the worst. Each step took a full breath, and my legs trembled. Below, the clouds had swallowed the valley. Then the slope eased, and suddenly there was nowhere higher to go. I sat down on the summit and laughed for no reason at all.",
      "parts": [
        {
          "kind": "tap",
          "id": "supporting-evidence.p-st-climb-1",
          "question": "Tap the detail that shows the climb was physically exhausting.",
          "text": "Each step took a full breath, and [my legs trembled].",
          "explanation": "Trembling legs show exhaustion.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "supporting-evidence.p-st-climb-2",
          "question": "Explain what *the clouds had swallowed the valley* suggests. [2]",
          "modelAnswer": "The clouds had completely covered the valley so it could not be seen.\nIt suggests how high up they were, above the clouds.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "supporting-evidence.p-st-climb-3",
          "question": "What does *laughed for no reason at all* suggest about the writer's feelings at the summit? [2]",
          "modelAnswer": "Overwhelming joy or relief at having reached the top.\nThe emotion is so strong it comes out without a reason, after all the effort.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "supporting-evidence.p-st-climb-4",
          "question": "Which quotation best supports the idea that reaching the top felt sudden?",
          "options": [
            {
              "text": "\"suddenly there was nowhere higher to go\"",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "\"I sat down on the summit\"",
              "feedback": "Not about suddenness."
            },
            {
              "text": "\"Each step took a full breath\"",
              "feedback": "About effort."
            },
            {
              "text": "\"The last hundred metres were the worst\"",
              "feedback": "About difficulty."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "supporting-evidence.p-st-garden",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the extract.\nNobody had touched the garden since Grandma died. Roses she had pruned every spring now sprawled over the fence; the bird table leaned at an angle, empty. Only the bench by the pond had been kept clean, wiped, my aunt admitted, every Sunday.",
      "parts": [
        {
          "kind": "written",
          "id": "supporting-evidence.p-st-garden-1",
          "question": "What impression does the writer give of the garden? Support your answer with two quotations. [3]",
          "modelAnswer": "It is neglected and overgrown, since nobody had touched it.\nThe roses \"sprawled over the fence\", no longer pruned.\nThe bird table \"leaned at an angle, empty\", showing it is uncared for.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "supporting-evidence.p-st-garden-2",
          "question": "Why do you think the bench had been kept clean? [2]",
          "modelAnswer": "It was probably Grandma's special place, so it holds memories.\nThe aunt cleans it as a way to remember or honour her.",
          "marks": 2
        },
        {
          "kind": "tap",
          "id": "supporting-evidence.p-st-garden-3",
          "question": "Tap the word that suggests the aunt was a little embarrassed to tell them.",
          "text": "wiped, my aunt [admitted], every Sunday.",
          "explanation": "*Admitted* suggests a private habit she was shy about.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "supporting-evidence.p-st-garden-4",
          "question": "What does the contrast between the garden and the bench suggest?",
          "options": [
            {
              "text": "Nobody cared about Grandma",
              "feedback": "The bench shows they did."
            },
            {
              "text": "The garden is new",
              "feedback": "No."
            },
            {
              "text": "The aunt likes cleaning",
              "feedback": "Too literal."
            },
            {
              "text": "Grief: the family can't face the garden but keeps one memory alive",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
