import type { Topic } from "../../schema";

export const zoomingIn: Topic = {
  id: "zooming-in",
  title: "Zooming in on detail",
  summary: "Structuring description like a camera: wide shot, close-up, then a single tiny detail, plus moving through time or space so a description has shape.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A film opens with a wide view of a whole city, then a single street, then a window, then a child's hand pressed against the glass."],
      question: {
        kind: "mcq",
        id: "zooming-in.hook",
        question: "Why is that effective?",
        options: [
          { text: "It moves from the big picture to one small, emotional detail", correct: true, feedback: "Yes. Writers can do the same: zoom in like a camera." },
          { text: "It shows as much as possible", feedback: "It narrows down, selecting one detail." },
          { text: "It's random", feedback: "It's carefully structured." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Zooming in",
      statement: "Zooming in structures a description like a camera: start with a wide view (the whole scene), move closer (one area or person), then focus on a single, telling detail.",
    },
    {
      type: "chat",
      messages: [
        "**Wide shot:** \"The market stretched across the square.\" **Mid shot:** \"At one stall, an old woman sold baskets.\" **Close-up:** \"Her fingers, knotted like roots, wove the reeds without her even looking.\"",
        "The close-up is often where the emotion is. Readers remember one sharp detail more than a list of many.",
        "Other ways to give description shape: move through **space** (left to right, outside to inside) or through **time** (dawn to dusk, before and after a storm).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "zooming-in.order",
        question: "Which order zooms in?",
        options: [
          { text: "The harbour → a fishing boat → a frayed rope coiled on deck", correct: true, feedback: "Yes. Wide, closer, closest." },
          { text: "A frayed rope → the harbour → a fishing boat", feedback: "That jumps around." },
          { text: "A fishing boat → the whole coast → the harbour", feedback: "That zooms out." },
          { text: "The harbour → the harbour → the harbour", feedback: "No movement." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A description jumps: the sky, a shoe, the whole city, a bird, a street sign, the sky again."],
      question: {
        kind: "mcq",
        id: "zooming-in.random",
        question: "What's the problem?",
        options: [
          { text: "No clear structure: the reader can't build a picture", correct: true, feedback: "Yes. Choose a path (zooming in, or through space or time) and follow it." },
          { text: "Too few details", feedback: "There are plenty; they're disorganised." },
          { text: "Nothing", feedback: "The jumps confuse the reader." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a zoom-in description of a railway station at night.",
      steps: [
        "Wide: the station under flickering lights, an empty platform.",
        "Mid: one bench, a man waiting with a suitcase.",
        "Close-up: a ticket in his hand, creased from being folded and unfolded many times.",
      ],
      answer: "Wide: empty platform, buzzing lights → Mid: a man on a bench with a suitcase → Close-up: his ticket, worn soft from being folded again and again (suggesting a long, anxious wait).",
    },
    {
      type: "explain-it",
      id: "zooming-in.teach",
      prompt: "Teach it: explain how to structure a description by zooming in, and why it works.",
      modelAnswer:
        "Start with a wide view of the whole scene, then move closer to one area or person, then focus on a single small detail, like a camera zooming in. It works because it gives the description a clear shape the reader can follow, and the final close-up detail is often the most memorable and emotional part.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "zooming-in.exam-sort",
          question: "Wide, mid or close-up?",
          columns: ["Wide", "Mid", "Close-up"],
          rows: [
            { label: "The whole valley lay under snow.", answer: [0] },
            { label: "A single cottage sent up smoke.", answer: [1] },
            { label: "A crack ran across its frosted window.", answer: [2] },
          ],
          explanation: "From the whole scene to one detail.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "zooming-in.exam-time",
          question: "Which is another way to structure a description?",
          options: [
            { text: "Moving through time, e.g. from dawn to dusk", correct: true, feedback: "Yes. Time or space gives a clear path." },
            { text: "Listing details in any order", feedback: "That's unstructured." },
            { text: "Writing only dialogue", feedback: "That's not description." },
            { text: "Repeating the same detail", feedback: "No." },
          ],
        },
        {
          format: "writing",
          kind: "written",
          id: "zooming-in.exam-write",
          question: "Write a three-sentence description that zooms in: wide, then mid, then close-up. Choose any setting. [3]",
          modelAnswer: "The first sentence gives a wide view of the whole scene.\nThe second focuses on one area, object or person.\nThe third zooms in on a single, telling detail.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Zooming in", meaning: "Structuring description from a wide view to a single close detail." }],
      points: [
        "Wide → mid → close-up.",
        "Or move through space (outside → inside) or time (dawn → dusk).",
        "The close-up often carries the emotion.",
      ],
      mistakes: ["Don't jump randomly between details."],
      examTips: ["For a descriptive composition, plan four or five paragraphs as camera shots."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "zooming-in.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which order zooms in?",
      "options": [
        {
          "text": "A cup → the city → a café",
          "feedback": "Jumps."
        },
        {
          "text": "The city → the city",
          "feedback": "No movement."
        },
        {
          "text": "A café → the country → the sky",
          "feedback": "Zooms out."
        },
        {
          "text": "The city → a café → a cracked coffee cup",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "zooming-in.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Besides zooming in, how else can a description be structured?",
      "options": [
        {
          "text": "Through time or space",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only dialogue",
          "feedback": "No."
        },
        {
          "text": "Alphabetically",
          "feedback": "No."
        },
        {
          "text": "Randomly",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "zooming-in.p-tap-close",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the noun in the close-up detail.",
      "text": "The station was empty. One old man sat on a bench. A single [tear] rolled down his cheek.",
      "explanation": "The tear is the close-up.",
      "form": "tap"
    },
    {
      "id": "zooming-in.p-sort-shot",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Wide, mid or close-up?",
      "columns": [
        "Wide",
        "Mid",
        "Close-up"
      ],
      "rows": [
        {
          "label": "The whole market buzzed with life.",
          "answer": [
            0
          ]
        },
        {
          "label": "At one stall, a boy sold mangoes.",
          "answer": [
            1
          ]
        },
        {
          "label": "His thumb had a fresh bandage.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Camera shots.",
      "form": "table"
    },
    {
      "id": "zooming-in.p-fix-shot",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the camera term for the final, smallest detail in a zoom-in (two words: close ___).",
      "fields": [
        {
          "answers": [
            "up",
            "close-up",
            "closeup"
          ],
          "format": "text"
        }
      ],
      "explanation": "A close-up.",
      "form": "fix"
    },
    {
      "id": "zooming-in.p-short-zoom",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how zooming in gives a description shape, and why the close-up matters. [3]",
      "modelAnswer": "It moves from a wide view to one area to a single detail, like a camera.\nThis gives the reader a clear path to follow.\nThe close-up often carries the emotion and is the most memorable part.",
      "form": "short"
    },
    {
      "id": "zooming-in.p-write-zoom",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a five-sentence description of a beach that zooms in (wide → mid → close-up), using the senses and showing a mood. [5]",
      "modelAnswer": "Moves clearly from wide to mid to close-up.\nUses several senses with precise details.\nShows a mood rather than naming it.\nEnds on a telling close-up detail.\nUses varied, accurate sentences.",
      "form": "writing"
    },
    {
      "id": "zooming-in.p-st-zoom",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the description.\n\"The station hummed with travellers. On platform 4, a girl stood alone beside a suitcase. Pinned to her coat was a luggage label with her name, in her grandmother's handwriting.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "zooming-in.p-st-zoom-1",
          "question": "Wide, mid or close-up?",
          "columns": [
            "Wide",
            "Mid",
            "Close-up"
          ],
          "rows": [
            {
              "label": "The station hummed with travellers.",
              "answer": [
                0
              ]
            },
            {
              "label": "a girl stood alone beside a suitcase",
              "answer": [
                1
              ]
            },
            {
              "label": "a luggage label … in her grandmother's handwriting",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Zooming in.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "zooming-in.p-st-zoom-2",
          "question": "Tap the word in the first sentence that appeals to sound.",
          "text": "The station [hummed] with travellers.",
          "explanation": "Hummed suggests a busy sound.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "zooming-in.p-st-zoom-3",
          "question": "Explain the effect of the close-up detail.",
          "modelAnswer": "The label in her grandmother's handwriting suggests she is young and travelling alone, perhaps sent away.\nIt creates sympathy and raises questions about her story.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
