import type { Topic } from "../../schema";

export const layoutImpact: Topic = {
  id: "layout-impact",
  title: "Layout for impact",
  summary: "Designing multimodal texts that persuade: aligning image, text and layout to one message, using contrast and juxtaposition visually, typography for tone, and analysing how professional texts guide the eye.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A campaign poster shows a beautiful beach on the left and the same beach covered in plastic on the right, with one line: \"Your choice.\""],
      question: {
        kind: "mcq",
        id: "layout-impact.hook",
        question: "Why is this layout so effective?",
        options: [
          { text: "Visual juxtaposition makes the contrast instant, and the short line puts responsibility on the viewer", correct: true, feedback: "Yes. Image, layout and words all serve one message." },
          { text: "It has two pictures", feedback: "It's how they're arranged that matters." },
          { text: "It has very little text", feedback: "Less text helps only because the images carry the message." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**One message:** in strong multimodal texts, image, words, colour and layout all push the same idea.",
        "**Visual techniques:** juxtaposition (before/after, rich/poor); a single focal image; the rule of thirds; eye-lines (a face looking towards the slogan guides your eye); colour contrast to highlight the call to action.",
        "**Typography for tone:** a handwritten font feels personal; bold sans-serif feels urgent; a classic serif feels authoritative.",
      ],
    },
    {
      type: "name-it",
      term: "Multimodal design",
      statement: "Multimodal design combines images, words, colour, typography and layout so they reinforce one message. Techniques include visual juxtaposition, a single focal point, guiding the eye (eye-lines, contrast, placement) and typography matched to tone. Analyse how each element contributes to the overall purpose.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "layout-impact.eye",
        question: "On a poster, a child in the photo looks towards the slogan. What's the effect?",
        options: [
          { text: "The viewer's eye follows the child's gaze to the slogan", correct: true, feedback: "Yes. Eye-lines guide attention." },
          { text: "It hides the slogan", feedback: "The opposite." },
          { text: "It has no effect", feedback: "It's a deliberate design choice." },
          { text: "It makes the child the slogan", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Analysis language:** *The eye is drawn first to…; the juxtaposition of… creates…; the bold red font conveys urgency…; the white space isolates the message…*",
        "**Designing your own:** sketch first: decide what the viewer sees first, second and last.",
      ],
    },
    {
      type: "trap",
      messages: ["A student's anti-litter poster uses a cheerful cartoon, bright party colours and a jokey font."],
      question: {
        kind: "mcq",
        id: "layout-impact.tone",
        question: "What's the problem?",
        options: [
          { text: "The design's tone may clash with a serious message, unless humour is the deliberate strategy", correct: true, feedback: "Yes. Make sure visual tone matches the purpose." },
          { text: "Posters can't use colour", feedback: "They can." },
          { text: "Nothing at all", feedback: "Tone and message must align." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Design a poster encouraging students to read more.",
      steps: [
        "Focal image: a student absorbed in a book, light spilling from its pages.",
        "Words: a short slogan (\"Go somewhere new tonight.\") placed where the student's gaze leads.",
        "Typography and colour: warm colours; a friendly serif; the library opening times in a clear box at the bottom.",
      ],
      answer: "A single focal image of a student lost in a glowing book, with the slogan \"Go somewhere new tonight.\" placed along their eye-line, warm colours and a friendly serif font, and a clear box at the bottom with library times as the call to action.",
    },
    {
      type: "explain-it",
      id: "layout-impact.teach",
      prompt: "Teach it: how do image, text and layout work together in a persuasive poster?",
      modelAnswer:
        "All the elements should reinforce one message. A single focal image or a visual juxtaposition creates impact, eye-lines and contrast guide the viewer from the image to the words, and typography and colour set the tone. Short, memorable wording works with the image, and a clear call to action is placed where the eye ends up.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "layout-impact.exam-sort",
          question: "Which tone does each typography choice suggest?",
          columns: ["Personal", "Urgent", "Authoritative"],
          rows: [
            { label: "Handwritten script", answer: [0] },
            { label: "Bold red capitals", answer: [1] },
            { label: "Classic serif, centred", answer: [2] },
          ],
          explanation: "Fonts carry tone.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "layout-impact.exam-tap",
          question: "Tap the design feature that creates visual juxtaposition.",
          text: "The poster shows [a full plate beside an empty bowl], with the words \"Share more.\"",
          explanation: "Placing opposites side by side creates juxtaposition.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "layout-impact.exam-short",
          question: "Explain how a designer can guide the viewer's eye to a call to action. Give two methods. [2]",
          modelAnswer: "Use eye-lines or arrows in the image that point towards it.\nUse contrast (a bright colour or a bold box) and placement where the eye naturally ends.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Focal point", meaning: "The part of a design that draws the eye first." }],
      points: [
        "One message: image, words, colour, type, layout aligned.",
        "Juxtaposition, focal point, eye-lines, contrast, white space.",
        "Typography sets tone.",
        "Plan what the viewer sees first, second, last.",
      ],
      mistakes: ["Don't let visual tone clash with the message."],
      examTips: ["Explain how each design element serves the purpose."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "layout-impact.p-juxta",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A poster shows a clean beach beside the same beach covered in plastic. What technique is this?",
      "options": [
        {
          "text": "A strapline",
          "feedback": "No."
        },
        {
          "text": "A caption",
          "feedback": "No."
        },
        {
          "text": "Visual juxtaposition",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A pull quote",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "layout-impact.p-type",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which font would best suit an urgent safety warning?",
      "options": [
        {
          "text": "A delicate handwritten script",
          "feedback": "Too gentle."
        },
        {
          "text": "A comic cartoon font",
          "feedback": "Wrong tone."
        },
        {
          "text": "Tiny grey italics",
          "feedback": "Hard to see."
        },
        {
          "text": "Bold capitals in a strong colour",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "layout-impact.p-tap-cta",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the call to action.",
      "text": "Thousands of trees are lost each year. [Plant one this Saturday].",
      "explanation": "It tells the viewer what to do.",
      "form": "tap"
    },
    {
      "id": "layout-impact.p-sort-tone",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which tone does each design choice suggest?",
      "columns": [
        "Personal",
        "Urgent",
        "Authoritative"
      ],
      "rows": [
        {
          "label": "Handwritten font",
          "answer": [
            0
          ]
        },
        {
          "label": "Bold red capitals",
          "answer": [
            1
          ]
        },
        {
          "label": "Classic serif, centred",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Design carries tone.",
      "form": "table"
    },
    {
      "id": "layout-impact.p-short-eye",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways a designer can guide the viewer's eye to a slogan. [2]",
      "modelAnswer": "Use an eye-line in the image (a face looking towards it).\nUse contrast, size or placement so it stands out.",
      "form": "short"
    },
    {
      "id": "layout-impact.p-write-poster",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe a poster encouraging students to drink water: the image, slogan and one design choice. [3]",
      "modelAnswer": "Describes a focal image.\nGives a short, memorable slogan.\nExplains one design choice (colour, font or layout).",
      "form": "writing"
    },
    {
      "id": "layout-impact.p-st-poster",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the description.\n\"A poster about bullying: a laughing cartoon, rainbow colours, the slogan 'Be kind' in tiny print at the bottom.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "layout-impact.p-st-poster-1",
          "question": "Does each choice support the message?",
          "columns": [
            "Supports",
            "Weakens"
          ],
          "rows": [
            {
              "label": "Laughing cartoon and rainbow colours",
              "answer": [
                1
              ]
            },
            {
              "label": "Tiny slogan at the bottom",
              "answer": [
                1
              ]
            },
            {
              "label": "The slogan's wording, 'Be kind'",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Align design and message.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "layout-impact.p-st-poster-2",
          "question": "Which change would help most?",
          "options": [
            {
              "text": "Shrink the slogan more",
              "feedback": "No."
            },
            {
              "text": "Remove the slogan",
              "feedback": "No."
            },
            {
              "text": "Make the slogan large and give it a focal image",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Add more colours",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "layout-impact.p-st-poster-3",
          "question": "Suggest a design choice that would suit the serious message. [1]",
          "modelAnswer": "E.g. a single photo of one isolated student with muted colours.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
