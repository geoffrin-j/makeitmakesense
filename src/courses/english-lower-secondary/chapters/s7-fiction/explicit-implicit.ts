import type { Topic } from "../../schema";

export const explicitImplicit: Topic = {
  id: "explicit-implicit",
  title: "Explicit and implicit meaning",
  summary: "The difference between what a text states directly (explicit) and what it suggests (implicit), how to infer from clues, and how to support an inference with a quotation and explanation.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"Kemi checked her phone again. Still nothing. She put it face down, then picked it up a minute later.\""],
      question: {
        kind: "mcq",
        id: "explicit-implicit.hook",
        question: "What can you work out about Kemi?",
        options: [
          { text: "She's anxiously waiting for a message", correct: true, feedback: "Yes. The text never says anxious, but her repeated checking shows it." },
          { text: "Her phone is broken", feedback: "Nothing suggests that." },
          { text: "She's bored of her phone", feedback: "She keeps picking it up: that's anxiety, not boredom." },
          { text: "Nothing: the text doesn't say", feedback: "It doesn't say, but it shows." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Explicit** information is stated directly: *Kemi checked her phone.* You can point to it.",
        "**Implicit** meaning is suggested: you **infer** it from clues such as actions, speech, word choice and what's left out. *Still nothing* suggests she's waiting and disappointed.",
      ],
    },
    {
      type: "name-it",
      term: "Inference",
      statement: "Explicit meaning is stated directly in the text; implicit meaning is suggested and must be inferred from clues. A good inference goes beyond the words, but is always supported by evidence from the text.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "explicit-implicit.which",
        question: "\"Mr Okoro's garden was perfect: not a single weed, and the hedges were trimmed into exact squares.\" Which is an inference, not explicit information?",
        options: [
          { text: "Mr Okoro is very particular and likes control", correct: true, feedback: "Yes. The text never says it, but the exact squares suggest it." },
          { text: "The garden had no weeds", feedback: "That's stated explicitly." },
          { text: "The hedges were trimmed into squares", feedback: "That's stated explicitly." },
          { text: "Mr Okoro owns a garden", feedback: "That's stated." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Infer from:** what characters do and say, how others react, word choice (*he barked* suggests anger), setting details, and what's missing (no one mentions the father: why?).",
        "**Write it up:** your inference → quotation → explanation of how the words suggest it. *Kemi is anxious, as she checks her phone \"again\"; the word again shows she can't stop checking.*",
      ],
    },
    {
      type: "trap",
      messages: ["\"Leo slammed his bag down and didn't answer when his mum said hello.\" A student infers: \"Leo hates his mum and is planning to run away.\""],
      question: {
        kind: "mcq",
        id: "explicit-implicit.overreach",
        question: "What's wrong with this inference?",
        options: [
          { text: "It goes too far: the evidence suggests he's upset or angry, not that he hates her or plans to leave", correct: true, feedback: "Yes. Inferences must be supported by the text, not invented." },
          { text: "Nothing", feedback: "There's no evidence of running away." },
          { text: "Inferences aren't allowed", feedback: "They are, if they're supported." },
        ],
      },
    },
    {
      type: "worked",
      problem: "What can you infer about the setting? \"Plastic bags hung from the bare branches, and the only sound was a dog barking somewhere behind the boarded-up shops.\"",
      steps: [
        "Clues: plastic bags in trees, bare branches, boarded-up shops, one distant dog.",
        "Inference: the area is neglected, run-down and almost deserted.",
        "Support and explain: \"boarded-up\" suggests businesses have closed.",
      ],
      answer: "The area seems neglected and abandoned: the \"boarded-up shops\" suggest businesses have closed, and the only sound being a distant dog makes it feel empty and lonely.",
    },
    {
      type: "explain-it",
      id: "explicit-implicit.teach",
      prompt: "Teach it: what is the difference between explicit and implicit meaning, and how should you write an inference?",
      modelAnswer:
        "Explicit meaning is stated directly in the text, while implicit meaning is suggested and has to be inferred from clues like actions, speech and word choice. To write an inference, state what you have worked out, support it with a short quotation, and explain how the words suggest it. Make sure the inference is backed by the text and doesn't go beyond the evidence.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "explicit-implicit.exam-sort",
          question: "\"Grandpa's hands shook as he lit the candles on the cake; he hadn't seen his family together for years.\" Explicit or implicit?",
          columns: ["Explicit", "Implicit"],
          rows: [
            { label: "Grandpa lit the candles.", answer: [0] },
            { label: "Grandpa is emotional about the reunion.", answer: [1] },
            { label: "The family hadn't been together for years.", answer: [0] },
            { label: "There may have been a falling-out or a long separation.", answer: [1] },
          ],
          explanation: "Stated facts are explicit; what they suggest is implicit.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "explicit-implicit.exam-tap",
          question: "Tap the word that best suggests the teacher is angry.",
          text: "\"Sit down,\" the teacher [hissed], gripping the edge of the desk.",
          explanation: "Hissed suggests suppressed anger.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "explicit-implicit.exam-short",
          question: "\"Amara gave her lunch to the new boy and told everyone she wasn't hungry.\" What can you infer about Amara? Support your answer. [3]",
          modelAnswer: "Amara is kind and generous.\nShe gives her lunch to the new boy, putting his needs first.\nShe says she \"wasn't hungry\", suggesting she is modest and doesn't want praise or to embarrass him.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Explicit", meaning: "Stated directly in the text." },
        { term: "Implicit", meaning: "Suggested; must be inferred." },
        { term: "Inference", meaning: "A conclusion worked out from clues in the text." },
      ],
      points: [
        "Infer from actions, speech, reactions, word choice, setting and what's missing.",
        "Write: inference → quotation → explanation.",
        "Stay close to the evidence.",
      ],
      mistakes: ["Don't invent what the text doesn't support.", "Don't just retell explicit facts when asked to infer."],
      examTips: ["Questions with \"suggest\", \"imply\" or \"how do you know\" want inference."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "explicit-implicit.p-explicit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does *explicit* mean?",
      "options": [
        {
          "text": "Invented by the reader",
          "feedback": "No."
        },
        {
          "text": "Exciting",
          "feedback": "No."
        },
        {
          "text": "Stated directly in the text",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Suggested but not stated",
          "feedback": "That's implicit."
        }
      ]
    },
    {
      "id": "explicit-implicit.p-infer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Grandpa's chair stayed empty at the table, but nobody moved it.\" What can you infer?",
      "options": [
        {
          "text": "The chair is broken",
          "feedback": "Nothing suggests that."
        },
        {
          "text": "Grandpa is late for dinner",
          "feedback": "Possible, but nobody moved it suggests longer absence."
        },
        {
          "text": "The family dislikes Grandpa",
          "feedback": "Keeping the chair suggests the opposite."
        },
        {
          "text": "Grandpa has died or gone, and the family still misses him",
          "correct": true,
          "feedback": "Yes. The empty chair nobody moves suggests grief."
        }
      ]
    },
    {
      "id": "explicit-implicit.p-tap-nervous",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the action that suggests Omar is nervous.",
      "text": "Omar [bit his nails] as the results were read out.",
      "explanation": "Nail-biting shows nerves.",
      "form": "tap"
    },
    {
      "id": "explicit-implicit.p-sort-ei",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "\"Ama stamped upstairs and slammed her door.\" Explicit or implicit?",
      "columns": [
        "Explicit",
        "Implicit"
      ],
      "rows": [
        {
          "label": "Ama went upstairs.",
          "answer": [
            0
          ]
        },
        {
          "label": "Ama is angry or upset.",
          "answer": [
            1
          ]
        },
        {
          "label": "Ama slammed her door.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Stated facts are explicit; feelings here are inferred.",
      "form": "table"
    },
    {
      "id": "explicit-implicit.p-fix-inference",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the punctuation of this quotation: The word \"crept suggests she is afraid.",
      "fields": [
        {
          "answers": [
            "The word \"crept\" suggests she is afraid."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Close the quotation marks around the word you quote.",
      "form": "fix"
    },
    {
      "id": "explicit-implicit.p-short-infer",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "\"Zara gave her last coin to the old man and walked home in the rain.\" What can you infer about Zara? Give evidence. [2]",
      "modelAnswer": "Zara is generous or kind.\nShe gives away her last coin, putting someone else first even though it means walking in the rain.",
      "form": "short"
    },
    {
      "id": "explicit-implicit.p-write-show",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write 2–3 sentences that show (not tell) a character is jealous. [3]",
      "modelAnswer": "Shows jealousy through actions, speech or thoughts.\nNever names the feeling directly.\nThe evidence makes the feeling clear to the reader.",
      "form": "writing"
    },
    {
      "id": "explicit-implicit.p-st-extract",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract.\n\"Dev checked the clock for the fifth time. His tie was crooked and his hands were damp. Through the door, he could hear the panel laughing.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "explicit-implicit.p-st-extract-1",
          "question": "Where is Dev most likely to be?",
          "options": [
            {
              "text": "At a party",
              "feedback": "No sign of a party."
            },
            {
              "text": "On holiday",
              "feedback": "No."
            },
            {
              "text": "Waiting for an interview",
              "correct": true,
              "feedback": "Yes. Tie, panel and nerves suggest it."
            },
            {
              "text": "Asleep",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "explicit-implicit.p-st-extract-2",
          "question": "Tap the detail that shows he is nervous.",
          "text": "His tie was crooked and his hands were [damp].",
          "explanation": "Sweaty hands show nerves.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "explicit-implicit.p-st-extract-3",
          "question": "Is \"Dev is nervous\" explicit or implicit? Explain. [2]",
          "modelAnswer": "Implicit: the text never says he is nervous.\nWe infer it from details like checking the clock repeatedly and his damp hands.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
