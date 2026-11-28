import type { Topic } from "../../schema";

export const layersOfMeaning: Topic = {
  id: "layers-of-meaning",
  title: "Layers of meaning",
  summary: "Reading a text on several levels at once: literal, inferential, symbolic and thematic. Exploring ambiguity, holding more than one interpretation, and writing tentative, well-supported readings.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A story ends: \"She left the gate open behind her.\""],
      question: {
        kind: "mcq",
        id: "layers-of-meaning.hook",
        question: "What could this final line mean?",
        options: [
          { text: "Several things: literally a gate, but perhaps she's leaving the way back open, or she no longer cares what escapes", correct: true, feedback: "Yes. Rich endings work on more than one level." },
          { text: "Only that she forgot to shut the gate", feedback: "That's the literal layer only." },
          { text: "Nothing: it's just a detail", feedback: "Final lines are chosen carefully." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Four layers:** **literal** (what happens), **inferential** (what it suggests about character or situation), **symbolic** (what objects or actions might stand for), **thematic** (what it says about life).",
        "**Ambiguity** is deliberate openness: the writer leaves room for more than one reading. Strong answers explore it rather than forcing one answer.",
      ],
    },
    {
      type: "name-it",
      term: "Layered reading",
      statement: "Layered reading moves from the literal to the inferential, symbolic and thematic, and recognises deliberate ambiguity. High-level responses offer more than one supported interpretation, using tentative language (perhaps, could suggest, might symbolise) and evidence for each.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "layers-of-meaning.tentative",
        question: "Which sentence shows a tentative, layered reading?",
        options: [
          { text: "The caged bird could symbolise her own trapped life, or perhaps the safety she is afraid to leave.", correct: true, feedback: "Yes. Two supported readings, tentatively expressed." },
          { text: "The bird is in a cage.", feedback: "Literal only." },
          { text: "The bird definitely means freedom.", feedback: "Too certain, and one reading only." },
          { text: "Birds are nice.", feedback: "Not analysis." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Tentative language** isn't weak; it's precise: *suggests, implies, could represent, perhaps, might be read as*.",
        "**Support each reading:** two interpretations without evidence are guesses; two with evidence are analysis.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes three wildly different interpretations of a story's ending, none with any quotation."],
      question: {
        kind: "mcq",
        id: "layers-of-meaning.unsupported",
        question: "What's the problem?",
        options: [
          { text: "Interpretations must be supported by the text; otherwise they're guesses", correct: true, feedback: "Yes. Alternative readings need evidence." },
          { text: "Three is too many", feedback: "The number isn't the problem." },
          { text: "Nothing", feedback: "Unsupported readings score little." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Read on four layers: \"Every evening, Grandpa wound the old clock, though it had stopped keeping time years ago.\"",
      steps: [
        "Literal: he winds a broken clock each evening.",
        "Inferential: he's a creature of habit, perhaps unwilling to accept change.",
        "Symbolic: the clock may stand for the past, or for someone he has lost.",
        "Thematic: the story may explore how people hold on to the past.",
      ],
      answer: "On the surface Grandpa simply winds a broken clock, but the ritual suggests he can't let go of habit. The clock could symbolise the past or a lost loved one, so the story may be exploring how we cling to what time has already taken.",
    },
    {
      type: "explain-it",
      id: "layers-of-meaning.teach",
      prompt: "Teach it: how do you write a layered interpretation of a text?",
      modelAnswer:
        "Start with what literally happens, then infer what it suggests about character or situation, consider what objects or actions might symbolise, and ask what the text says about life. Where the writer is ambiguous, offer more than one reading, using tentative language like 'could suggest' or 'perhaps', and support every interpretation with evidence from the text.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "layers-of-meaning.exam-sort",
          question: "\"He planted a tree on the day his son was born.\" Which layer is each reading?",
          columns: ["Literal", "Inferential", "Symbolic", "Thematic"],
          rows: [
            { label: "He planted a tree.", answer: [0] },
            { label: "He's hopeful and thinks about the future.", answer: [1] },
            { label: "The tree stands for the son's life and growth.", answer: [2] },
            { label: "The story explores how parents invest in the future.", answer: [3] },
          ],
          explanation: "Four layers of reading.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "layers-of-meaning.exam-tap",
          question: "Tap the tentative word in this interpretation.",
          text: "The broken mirror [might] represent her shattered sense of self.",
          explanation: "Might signals a tentative interpretation.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "layers-of-meaning.exam-short",
          question: "\"She left the gate open behind her.\" Offer two different interpretations of this ending, each with a reason. [3]",
          modelAnswer: "One reading: she is leaving the way open to return, suggesting hope or uncertainty.\nAnother reading: she no longer cares about what she leaves behind, suggesting she has moved on.\nUses tentative language and links each reading to the act of leaving the gate open.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Ambiguity", meaning: "Deliberate openness that allows more than one interpretation." }],
      points: [
        "Layers: literal, inferential, symbolic, thematic.",
        "Offer more than one supported reading.",
        "Tentative language: could suggest, perhaps, might represent.",
        "Every interpretation needs evidence.",
      ],
      mistakes: ["Don't stop at the literal layer.", "Don't offer unsupported guesses."],
      examTips: ["Top IGCSE answers explore alternative interpretations with evidence."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "layers-of-meaning.p-ambiguity",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is ambiguity in a text?",
      "options": [
        {
          "text": "A boring passage",
          "feedback": "No."
        },
        {
          "text": "A spelling error",
          "feedback": "No."
        },
        {
          "text": "Deliberate openness that allows more than one interpretation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A type of rhyme",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "layers-of-meaning.p-layer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"He kept his late wife's coat on the hook.\" Which reading is symbolic?",
      "options": [
        {
          "text": "Coats are useful",
          "feedback": "Not interpretation."
        },
        {
          "text": "The hook is strong",
          "feedback": "Literal."
        },
        {
          "text": "He owns a coat",
          "feedback": "Literal."
        },
        {
          "text": "The coat stands for his refusal to let go of her",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "layers-of-meaning.p-tentative",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which phrase signals a tentative interpretation?",
      "options": [
        {
          "text": "obviously means",
          "feedback": "Too certain."
        },
        {
          "text": "definitely proves",
          "feedback": "Too certain."
        },
        {
          "text": "could suggest",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the only meaning is",
          "feedback": "Too certain."
        }
      ]
    },
    {
      "id": "layers-of-meaning.p-tap-tentative",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the tentative word.",
      "text": "The empty swing [might] symbolise the lost childhood.",
      "explanation": "Might signals tentativeness.",
      "form": "tap"
    },
    {
      "id": "layers-of-meaning.p-sort-layers",
      "kind": "grid",
      "marks": 2,
      "level": "easy",
      "question": "\"She planted a seed on the day the war ended.\" Which layer?",
      "columns": [
        "Literal",
        "Symbolic"
      ],
      "rows": [
        {
          "label": "She planted a seed.",
          "answer": [
            0
          ]
        },
        {
          "label": "The seed stands for new life and hope.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Layers of meaning.",
      "form": "table"
    },
    {
      "id": "layers-of-meaning.p-fix-tentative",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make the claim tentative: \"The bird definitely symbolises freedom.\"",
      "fields": [
        {
          "answers": [
            "The bird could symbolise freedom.",
            "The bird might symbolise freedom.",
            "The bird may symbolise freedom.",
            "The bird perhaps symbolises freedom.",
            "Perhaps the bird symbolises freedom.",
            "The bird could suggest freedom."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Tentative language is precise.",
      "form": "fix"
    },
    {
      "id": "layers-of-meaning.p-short-two",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "\"The lighthouse light went out.\" (the last line of a story) Give two possible interpretations. [2]",
      "modelAnswer": "One reading, e.g. the keeper has died or left.\nAnother reading, e.g. hope or guidance has been lost.",
      "form": "short"
    },
    {
      "id": "layers-of-meaning.p-write-layers",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a two-sentence ending for a story that could be read in two ways. [3]",
      "modelAnswer": "Writes a two-sentence ending.\nThe ending is deliberately open to interpretation.\nAt least two readings are plausible.",
      "form": "writing"
    },
    {
      "id": "layers-of-meaning.p-st-ending",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the final line.\n\"She left the gate open behind her.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "layers-of-meaning.p-st-ending-1",
          "question": "Which layer is each reading?",
          "columns": [
            "Literal",
            "Symbolic"
          ],
          "rows": [
            {
              "label": "She didn't close the gate.",
              "answer": [
                0
              ]
            },
            {
              "label": "She leaves the way back open: she might return.",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Layers.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "layers-of-meaning.p-st-ending-2",
          "question": "What makes this ending ambiguous?",
          "options": [
            {
              "text": "It's unclear English",
              "feedback": "It's clear English."
            },
            {
              "text": "It's long",
              "feedback": "It's short."
            },
            {
              "text": "It has a spelling mistake",
              "feedback": "No."
            },
            {
              "text": "It can be read in more than one way",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "layers-of-meaning.p-st-ending-3",
          "question": "Give one more interpretation. [1]",
          "modelAnswer": "E.g. she no longer cares what she leaves behind.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
