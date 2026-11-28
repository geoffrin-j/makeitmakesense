import type { Topic } from "../../schema";

export const endings: Topic = {
  id: "endings",
  title: "Endings",
  summary: "Endings that satisfy: resolving the problem, a twist, a circular ending, a reflection or a cliffhanger, and why \"it was all a dream\" disappoints.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A thrilling story about escaping a burning ship ends: \"Then I woke up. It was all a dream.\""],
      question: {
        kind: "mcq",
        id: "endings.hook",
        question: "How do readers usually feel about this ending?",
        options: [
          { text: "Cheated: nothing that happened mattered", correct: true, feedback: "Yes. It cancels the whole story. Endings should pay off what came before." },
          { text: "Satisfied", feedback: "Most readers feel let down." },
          { text: "Amazed by the twist", feedback: "It's too familiar to surprise anyone." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Story ending",
      statement: "A good ending resolves (or deliberately leaves open) the story's problem in a way that feels earned, and leaves the reader with a final feeling or thought.",
    },
    {
      type: "chat",
      messages: [
        "**Resolved:** the problem is sorted and we see the result. **Circular:** the end echoes the opening (same place or line, but changed).",
        "**Twist:** a surprise that makes sense when you look back. **Reflection:** the character thinks about what they've learnt. **Open / cliffhanger:** leaves a question, deliberately.",
        "Keep it in proportion: don't rush a huge climax into one line, or drag on after the story is finished.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "endings.circular",
        question: "A story opens with Ama afraid of the sea. It ends with her diving into the waves, laughing. What kind of ending?",
        options: [
          { text: "Circular: it echoes the opening but shows change", correct: true, feedback: "Yes. The return to the sea shows how far she's come." },
          { text: "A cliffhanger", feedback: "It's resolved, not left hanging." },
          { text: "A dream ending", feedback: "No." },
          { text: "A twist", feedback: "It's satisfying rather than surprising." },
        ],
      },
    },
    {
      type: "visual",
      visual: "story-mountain",
      caption: "Look at the resolution stage: how does it link back to the opening?",
    },
    {
      type: "trap",
      messages: ["A student spends four pages building to a climax, then writes: \"Then the police came and everything was fine. The end.\""],
      question: {
        kind: "mcq",
        id: "endings.rushed",
        question: "What's wrong?",
        options: [
          { text: "The ending is rushed and the problem is solved by someone else, so it feels unearned", correct: true, feedback: "Yes. Let the main character drive the resolution, and give it space." },
          { text: "Police can't appear in stories", feedback: "They can; the issue is the rushed, outside rescue." },
          { text: "It's too long", feedback: "It's too short." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Improve the ending of a story about Kai finding a lost dog: \"Kai found the dog and gave it back. The end.\"",
      steps: [
        "Give the moment space: the reunion, a detail.",
        "Show change or feeling: what Kai learnt or felt.",
        "Close with an image or line that echoes the story.",
      ],
      answer: "When the old woman opened the door, the dog shot past Kai and leapt into her arms. She didn't say thank you. She didn't need to. Walking home, Kai noticed he was smiling, for the first time since the move.",
    },
    {
      type: "explain-it",
      id: "endings.teach",
      prompt: "Teach it: describe two effective ways to end a story, and one ending to avoid.",
      modelAnswer:
        "A circular ending returns to the opening's place or idea but shows how things have changed, which feels complete. A reflective ending shows the character thinking about what they've learnt, giving the reader a final thought. Avoid \"it was all a dream\", which cancels the story and makes the reader feel cheated.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "endings.exam-sort",
          question: "Which kind of ending?",
          columns: ["Twist", "Circular", "Cliffhanger", "Reflection"],
          rows: [
            { label: "Back at the bus stop where it began, she finally waved goodbye.", answer: [1] },
            { label: "The detective turned out to be the thief.", answer: [0] },
            { label: "Then someone knocked on the door.", answer: [2] },
            { label: "I realised I'd been brave all along.", answer: [3] },
          ],
          explanation: "Different endings leave different feelings.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "endings.exam-avoid",
          question: "Which ending should you usually avoid?",
          options: [
            { text: "\"And then I woke up. It was all a dream.\"", correct: true, feedback: "Yes." },
            { text: "A circular ending", feedback: "Often effective." },
            { text: "A reflective ending", feedback: "Often effective." },
            { text: "A resolved ending", feedback: "Effective." },
          ],
        },
        {
          format: "writing",
          kind: "written",
          id: "endings.exam-write",
          question: "Write a circular ending (2–3 sentences) for a story that began: \"The old bench in the park had always been empty.\" [3]",
          modelAnswer: "Returns to the bench from the opening.\nShows a change (e.g. now someone sits there, or the narrator does).\nLeaves a final feeling or thought.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Circular ending", meaning: "An ending that echoes the opening but shows change." }],
      points: [
        "Types: resolved, circular, twist, reflection, open/cliffhanger.",
        "The main character should drive the resolution.",
        "Give the ending enough space; don't rush or drag.",
      ],
      mistakes: ["Avoid \"it was all a dream\".", "Don't solve everything with an outside rescue in one line."],
      examTips: ["Plan your ending before you start: then your opening can set it up."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "endings.p-avoid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which ending should you usually avoid?",
      "options": [
        {
          "text": "A twist that makes sense",
          "feedback": "Effective."
        },
        {
          "text": "It was all a dream.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A circular ending",
          "feedback": "Effective."
        },
        {
          "text": "A reflection",
          "feedback": "Effective."
        }
      ]
    },
    {
      "id": "endings.p-circular",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A story begins and ends at the same bus stop, but the character has changed. This is:",
      "options": [
        {
          "text": "A dream ending",
          "feedback": "No."
        },
        {
          "text": "A cliffhanger",
          "feedback": "No."
        },
        {
          "text": "A flashback",
          "feedback": "No."
        },
        {
          "text": "A circular ending",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "endings.p-tap-dream",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the first word of the sentence that ruins this ending.",
      "text": "I grabbed the rope just in time. [Then] I woke up in my bed. It was all a dream.",
      "explanation": "The dream ending cancels the story.",
      "form": "tap"
    },
    {
      "id": "endings.p-sort-ending",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which ending?",
      "columns": [
        "Twist",
        "Reflection",
        "Cliffhanger"
      ],
      "rows": [
        {
          "label": "The helpful stranger was the thief all along.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll never forget what that summer taught me.",
          "answer": [
            1
          ]
        },
        {
          "label": "And then the lights went out.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Different endings.",
      "form": "table"
    },
    {
      "id": "endings.p-short-good-ending",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain what makes an ending satisfying, with an example type. [3]",
      "modelAnswer": "It resolves the main problem (or deliberately leaves it open) in a way that feels earned.\nThe main character drives the resolution rather than being rescued.\nAn example type, e.g. a circular ending that echoes the opening but shows change.",
      "form": "short"
    },
    {
      "id": "endings.p-st-ending",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the story summary.\n\"Ama, who is afraid of heights, must climb a cliff to rescue her brother. She climbs, freezes halfway, then keeps going and saves him. Then the police arrive and she wakes up.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "endings.p-st-ending-1",
          "question": "Tap the first word of the part that ruins the ending.",
          "text": "she keeps going and saves him. [Then] the police arrive and she wakes up.",
          "explanation": "The outside rescue and the dream ending undo her achievement.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "endings.p-st-ending-2",
          "question": "Which ending would be most satisfying?",
          "options": [
            {
              "text": "It was all a dream",
              "feedback": "Cancels the story."
            },
            {
              "text": "The story just stops",
              "feedback": "Unresolved without purpose."
            },
            {
              "text": "Ama saves her brother herself and realises she's braver than she thought",
              "correct": true,
              "feedback": "Yes: earned, with reflection."
            },
            {
              "text": "The police do everything",
              "feedback": "Takes away her role."
            }
          ]
        },
        {
          "kind": "written",
          "id": "endings.p-st-ending-3",
          "question": "Write a better final paragraph (3–4 sentences).",
          "modelAnswer": "Ama drives the resolution herself.\nShows the moment of rescue with detail.\nEnds with a reflection or circular link to her fear of heights.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
