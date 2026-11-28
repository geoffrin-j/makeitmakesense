import type { Topic } from "../../schema";

export const impliedMeaning: Topic = {
  id: "implied-meaning",
  title: "Implied meaning and intended effect",
  summary: "Reading below the surface: subtext in dialogue, what characters don't say, layers of inference, and linking an inference to the writer's intended effect on the reader.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"How was the interview?\" Mum asked.\n\"Fine,\" said Leo, and went straight to his room."],
      question: {
        kind: "mcq",
        id: "implied-meaning.hook",
        question: "What is implied?",
        options: [
          { text: "The interview didn't go well and Leo doesn't want to talk", correct: true, feedback: "Yes. His one-word answer and leaving say more than \"fine\"." },
          { text: "The interview went fine", feedback: "His actions contradict his word." },
          { text: "Leo is tired", feedback: "Possible, but leaving straight away suggests he's avoiding the question." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Subtext** is the meaning beneath the words. In dialogue, look for gaps between what's said and what's done, short or evasive answers, changes of subject and silence.",
        "**Layers of inference:** *Leo is upset* (surface) → *he feels he has failed* (deeper) → *he may fear disappointing his mum* (deeper still). Good answers go beyond the first layer, always with evidence.",
      ],
    },
    {
      type: "name-it",
      term: "Subtext and intended effect",
      statement: "Subtext is meaning that is implied rather than stated. To analyse it, make an inference supported by evidence, explore more than one layer if possible, and explain the writer's intended effect: why the writer chose to imply this rather than state it, and how it makes the reader feel.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "implied-meaning.why",
        question: "Why might a writer imply a character's grief rather than state \"She was grieving\"?",
        options: [
          { text: "Readers work it out themselves, so they feel it more deeply and the character seems real", correct: true, feedback: "Yes. Implication involves the reader." },
          { text: "To make the story shorter", feedback: "It's about effect, not length." },
          { text: "Because the writer forgot", feedback: "It's deliberate." },
          { text: "To confuse readers", feedback: "To involve them, not confuse them." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Clues to read:** actions that contradict words, objects (a laid place at the table for someone absent), setting that mirrors mood, and other characters' reactions.",
        "**Intended effect:** link the inference to the reader's response: *This creates sympathy… builds tension… makes us suspicious of…*",
      ],
    },
    {
      type: "trap",
      messages: ["\"Ana smiled brightly and said she was happy for her sister's success. Then she deleted every photo of the party.\" A student writes: \"Ana is happy for her sister.\""],
      question: {
        kind: "mcq",
        id: "implied-meaning.surface",
        question: "What have they missed?",
        options: [
          { text: "The subtext: her action suggests jealousy or hurt behind the smile", correct: true, feedback: "Yes. When actions contradict words, trust the actions." },
          { text: "Nothing", feedback: "The deleted photos tell a different story." },
          { text: "Ana dislikes photos", feedback: "That misses the point." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse the subtext: \"Dad set out four plates, then paused, and quietly put one back.\"",
      steps: [
        "Surface: he puts one plate away.",
        "Inference: one family member is gone (perhaps died or left), and he forgot for a moment.",
        "Intended effect: the small, quiet action creates sadness and sympathy without any statement of grief.",
      ],
      answer: "Dad's habit of setting four plates, then quietly removing one, implies that a family member is no longer there and that the loss is recent enough for him to forget. The quiet action creates a moving sense of grief without stating it, so the reader feels sympathy.",
    },
    {
      type: "explain-it",
      id: "implied-meaning.teach",
      prompt: "Teach it: how do you write a strong answer about implied meaning?",
      modelAnswer:
        "Make an inference that goes beyond what's stated, and support it with a short quotation. Look for clues like actions that contradict words, evasive dialogue, objects and other characters' reactions, and try to explore a deeper layer of meaning. Then explain the writer's intended effect: why implying it is more powerful than stating it, and how it makes the reader feel.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "implied-meaning.exam-sort",
          question: "\"Thanks for coming,\" Priya said, not looking up from her phone. What is stated and what is implied?",
          columns: ["Stated", "Implied"],
          rows: [
            { label: "Priya thanked the visitor.", answer: [0] },
            { label: "Priya isn't really pleased to see them.", answer: [1] },
            { label: "Priya was looking at her phone.", answer: [0] },
          ],
          explanation: "Her action contradicts her polite words.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "implied-meaning.exam-tap",
          question: "Tap the action that suggests Sam is lying.",
          text: "\"I was home all evening,\" said Sam, [wiping the mud from his shoes].",
          explanation: "Muddy shoes contradict his claim.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "implied-meaning.exam-short",
          question: "\"Grandma still kept his coat on the hook by the door.\" What is implied, and what is the effect? [3]",
          modelAnswer: "Implies that the coat's owner (perhaps Grandpa) has died or left.\nGrandma can't bring herself to move it, suggesting grief or hope he'll return.\nThe effect is a quiet sadness that creates sympathy for her.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Subtext", meaning: "Meaning implied beneath the surface of words or actions." }],
      points: [
        "Clues: actions vs words, evasive dialogue, silence, objects, reactions.",
        "Go deeper than the first inference.",
        "Explain the intended effect on the reader.",
        "When actions contradict words, trust the actions.",
      ],
      mistakes: ["Don't take characters' words at face value."],
      examTips: ["\"What does this suggest?\" questions reward layered inference."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "implied-meaning.p-subtext",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is subtext?",
      "options": [
        {
          "text": "A type of rhyme",
          "feedback": "No."
        },
        {
          "text": "The title of a text",
          "feedback": "No."
        },
        {
          "text": "A footnote",
          "feedback": "No."
        },
        {
          "text": "Meaning implied beneath the words",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "implied-meaning.p-action",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Of course I'm happy for you,\" she said, and didn't look up. What is implied?",
      "options": [
        {
          "text": "She's delighted",
          "feedback": "Her action suggests otherwise."
        },
        {
          "text": "She's reading",
          "feedback": "Possible, but not the point."
        },
        {
          "text": "She isn't really happy",
          "correct": true,
          "feedback": "Yes. Her action contradicts her words."
        },
        {
          "text": "She's asleep",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "implied-meaning.p-layers",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Dad set four places at the table, paused, and put one plate back.\" What is the deepest inference?",
      "options": [
        {
          "text": "A family member has gone, and Dad is still adjusting to the loss",
          "correct": true,
          "feedback": "Yes. It goes beyond the surface action."
        },
        {
          "text": "They have too many plates",
          "feedback": "Misses the point."
        },
        {
          "text": "Dad can't count",
          "feedback": "Too literal."
        },
        {
          "text": "Someone is late",
          "feedback": "Putting the plate away suggests more permanence."
        }
      ]
    },
    {
      "id": "implied-meaning.p-tap-lie",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the detail that suggests Mia is lying.",
      "text": "\"I haven't touched the cake,\" said Mia, [licking chocolate off her fingers].",
      "explanation": "Her action contradicts her words.",
      "form": "tap"
    },
    {
      "id": "implied-meaning.p-sort-stated",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "\"Thanks for nothing,\" Jo muttered, slamming the door.\" Stated or implied?",
      "columns": [
        "Stated",
        "Implied"
      ],
      "rows": [
        {
          "label": "Jo slammed the door.",
          "answer": [
            0
          ]
        },
        {
          "label": "Jo feels let down.",
          "answer": [
            1
          ]
        },
        {
          "label": "Jo spoke quietly.",
          "answer": [
            0
          ]
        },
        {
          "label": "Jo blames the other person.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Muttered and slammed are stated; feelings are inferred.",
      "form": "table"
    },
    {
      "id": "implied-meaning.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why might a writer imply a character's feelings instead of stating them? [2]",
      "modelAnswer": "Readers work out the feeling themselves, so they feel more involved.\nIt makes characters seem more realistic and complex.",
      "form": "short"
    },
    {
      "id": "implied-meaning.p-write-subtext",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a two-line dialogue in which a character says they're fine but their action shows they're not. [3]",
      "modelAnswer": "Sets out a short dialogue.\nThe character claims to be fine.\nAn action contradicts the words, creating subtext.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
