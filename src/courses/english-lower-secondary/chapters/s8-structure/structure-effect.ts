import type { Topic } from "../../schema";

export const structureEffect: Topic = {
  id: "structure-effect",
  title: "Structure for effect",
  summary: "Analysing how writers shape a whole text to affect readers: openings and endings, shifts in focus, time and perspective, pacing through paragraph length, foreshadowing and withheld information.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A story spends three long, calm paragraphs on a family picnic. Then a one-line paragraph: \"Nobody noticed the child had gone.\""],
      question: {
        kind: "mcq",
        id: "structure-effect.hook",
        question: "What is the structural effect?",
        options: [
          { text: "The calm build-up makes the sudden one-line paragraph a shock", correct: true, feedback: "Yes. Contrast in pace and a turning point create impact." },
          { text: "The writer ran out of ideas", feedback: "It's a deliberate shift." },
          { text: "It's just a short paragraph", feedback: "Its position and length are doing the work." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Structural features to look for:** how the text opens; **shifts** in focus (wide view → close-up), time (present → flashback), place or perspective; **pace** (long paragraphs slow it, short ones speed it); **foreshadowing** (hints of what's to come); **withheld information** (making us wait); and how it ends.",
        "**Ask at each shift:** why move here, and what does it do to the reader?",
      ],
    },
    {
      type: "name-it",
      term: "Structural effects",
      statement: "Structure is the shape and sequence of a text. Writers create effects through openings and endings, shifts in focus, time or perspective, pace (paragraph and sentence length), foreshadowing, withheld information and turning points. Analysing structure means explaining why a change happens at a particular point.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "structure-effect.foreshadow",
        question: "Early in a story, a character's grandfather says, \"Never go near the old quarry.\" Later, the character goes there. What was the warning?",
        options: [
          { text: "Foreshadowing: it hints at danger and builds suspense", correct: true, feedback: "Yes. Readers remember the warning and expect trouble." },
          { text: "A flashback", feedback: "It's a hint about the future." },
          { text: "The climax", feedback: "The climax comes later." },
          { text: "Irrelevant", feedback: "It's set up deliberately." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Zooming:** many descriptions open wide (a whole city) and narrow to one detail (a single lit window), focusing the reader's attention and emotion.",
        "**Writing about structure:** *At the start… then the focus shifts to… This makes the reader… By the end…* Track the journey through the text.",
      ],
    },
    {
      type: "trap",
      messages: ["Asked how the writer structures the extract, a student analyses three metaphors."],
      question: {
        kind: "mcq",
        id: "structure-effect.language",
        question: "What's the problem?",
        options: [
          { text: "Metaphors are language; structure is about order, shifts, pace and focus across the text", correct: true, feedback: "Yes. Answer the question asked." },
          { text: "Three is too few", feedback: "The number isn't the problem." },
          { text: "Nothing", feedback: "It answers a different question." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse the structure: a description opens with a wide view of a busy port at dawn, narrows to one fishing boat, then to an old fisherman's scarred hands, and ends with him looking out to sea, alone.",
      steps: [
        "Opening: wide, busy, establishes the setting.",
        "Shift: the focus narrows step by step to one person, then one detail (hands).",
        "Ending: he's alone, contrasting with the busy opening; the narrowing creates intimacy and loneliness.",
      ],
      answer: "The writer zooms from the crowded port to one boat and finally the fisherman's scarred hands, drawing the reader from the crowd into one life. Ending with him alone contrasts with the busy opening, leaving a sense of loneliness.",
    },
    {
      type: "explain-it",
      id: "structure-effect.teach",
      prompt: "Teach it: what structural features should you look for in a fiction extract, and how should you write about them?",
      modelAnswer:
        "Look at how the text opens and ends, where the focus shifts in place, time or perspective, how pace changes through paragraph and sentence length, and any foreshadowing or withheld information. Write about the journey through the text: what happens at the start, where and why it shifts, and how each change affects the reader at that point.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "structure-effect.exam-sort",
          question: "Which structural feature is described?",
          columns: ["Foreshadowing", "Shift in focus", "Change of pace", "Withheld information"],
          rows: [
            { label: "We never learn what was in the letter until the last line.", answer: [3] },
            { label: "A long, slow paragraph is followed by three very short ones.", answer: [2] },
            { label: "The description moves from the sky to a single bird.", answer: [1] },
            { label: "An early mention of a crack in the dam.", answer: [0] },
          ],
          explanation: "Recognise each structural feature.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "structure-effect.exam-tap",
          question: "Tap the phrase that foreshadows danger.",
          text: "The ice looked solid enough, though [Dad had warned us about the thaw].",
          explanation: "The warning hints at what may happen.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "structure-effect.exam-short",
          question: "Why might a writer withhold an important piece of information until the end of a story? [2]",
          modelAnswer: "It creates suspense and keeps the reader guessing.\nThe late reveal can surprise the reader or make them reinterpret earlier events.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Foreshadowing", meaning: "Hints of what will happen later." },
        { term: "Shift", meaning: "A change in focus, time, place or perspective." },
      ],
      points: [
        "Look at openings, endings, shifts, pace, foreshadowing, withheld information.",
        "Zooming: wide → close focuses attention and emotion.",
        "Short paragraphs speed up; long ones slow down.",
        "Track the journey: start → shift → end.",
      ],
      mistakes: ["Don't answer a structure question with language features."],
      examTips: ["Structure words: opens, shifts, narrows, contrasts, delays, returns, ends."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "structure-effect.p-foreshadow",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is foreshadowing?",
      "options": [
        {
          "text": "A description of weather",
          "feedback": "Only if it hints at what's coming."
        },
        {
          "text": "Hints of what will happen later",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A flashback",
          "feedback": "That goes back in time."
        },
        {
          "text": "The final line",
          "feedback": "Not necessarily."
        }
      ]
    },
    {
      "id": "structure-effect.p-pace",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A story switches from long paragraphs to a series of one-line paragraphs. What is the likely effect?",
      "options": [
        {
          "text": "The pace speeds up, building tension or urgency",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It becomes a poem",
          "feedback": "It's still prose."
        },
        {
          "text": "The pace slows down",
          "feedback": "Short paragraphs speed it up."
        },
        {
          "text": "Nothing changes",
          "feedback": "Paragraph length affects pace."
        }
      ]
    },
    {
      "id": "structure-effect.p-tap-hint",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the detail that foreshadows trouble.",
      "text": "The new bike gleamed in the shop window, though [its brakes squeaked strangely].",
      "explanation": "The squeaking brakes hint at danger later.",
      "form": "tap"
    },
    {
      "id": "structure-effect.p-sort-features",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which structural feature?",
      "columns": [
        "Shift in focus",
        "Foreshadowing",
        "Withheld information"
      ],
      "rows": [
        {
          "label": "The camera-like description moves from the whole street to one window.",
          "answer": [
            0
          ]
        },
        {
          "label": "We don't learn who sent the parcel until the end.",
          "answer": [
            2
          ]
        },
        {
          "label": "An early warning about the frozen lake.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Structural features.",
      "form": "table"
    },
    {
      "id": "structure-effect.p-short-zoom",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A description opens on a whole city, then narrows to one person at a window. Explain the effect. [2]",
      "modelAnswer": "It moves from a wide view to a close-up, focusing the reader's attention.\nIt makes the reader feel closer to the one person, building interest or emotion.",
      "form": "short"
    },
    {
      "id": "structure-effect.p-write-shift",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short passage (5–6 sentences) about a beach that shifts from calm to danger, using a change of pace and one piece of foreshadowing. [5]",
      "modelAnswer": "Opens with a calm mood.\nIncludes a hint that foreshadows the danger.\nShifts clearly to danger.\nChanges pace (e.g. shorter sentences or paragraphs) at the shift.\nThe structure is controlled and effective.",
      "form": "writing"
    },
    {
      "id": "structure-effect.p-st-story",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the summary.\n\"A girl ignores her grandfather's warning about the old well. The story then jumps forward a year: she is now afraid of the dark. Only at the end do we learn what she saw in the well.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "structure-effect.p-st-story-1",
          "question": "Which feature?",
          "columns": [
            "Foreshadowing",
            "Time shift",
            "Withheld information"
          ],
          "rows": [
            {
              "label": "The grandfather's warning",
              "answer": [
                0
              ]
            },
            {
              "label": "Jumping forward a year",
              "answer": [
                1
              ]
            },
            {
              "label": "Only learning at the end what she saw",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Three structural features.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "structure-effect.p-st-story-2",
          "question": "Why withhold what she saw?",
          "options": [
            {
              "text": "To build suspense and curiosity",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Because it doesn't matter",
              "feedback": "It's the key reveal."
            },
            {
              "text": "The writer forgot",
              "feedback": "It's deliberate."
            },
            {
              "text": "To make it shorter",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "structure-effect.p-st-story-3",
          "question": "Explain the effect of the time jump. [1]",
          "modelAnswer": "It shows the event's lasting effect on her and makes the reader want to know what happened.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
