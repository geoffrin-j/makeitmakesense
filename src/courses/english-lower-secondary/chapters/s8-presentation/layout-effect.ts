import type { Topic } from "../../schema";

export const layoutEffect: Topic = {
  id: "layout-effect",
  title: "Layout for effect",
  summary: "Using layout to persuade and engage, not just to organise: headlines and pull quotes, visual hierarchy, contrast and white space, and choosing images and fonts that support the message in articles, leaflets, posters and digital texts.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A magazine article about a mountain rescue prints one sentence from a rescuer in huge type halfway down the page: \"We had minutes, not hours.\""],
      question: {
        kind: "mcq",
        id: "layout-effect.hook",
        question: "Why enlarge that quotation?",
        options: [
          { text: "It's a pull quote: it catches the eye and draws readers into the article with its drama", correct: true, feedback: "Yes. Layout can create suspense and interest before anyone reads the text." },
          { text: "To fill space", feedback: "It's chosen for impact." },
          { text: "Because it's the title", feedback: "The title is separate." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Visual hierarchy:** readers notice the biggest, boldest, highest thing first. Decide what you want seen first (headline, image, call to action) and size it accordingly.",
        "**Persuasive layout features:** a striking headline, a **strapline** (a short line under it expanding the hook), **pull quotes**, a single powerful image, a highlighted **call to action** box, and white space to let key messages breathe.",
      ],
    },
    {
      type: "name-it",
      term: "Visual hierarchy",
      statement: "Visual hierarchy is the order in which readers notice things on a page, controlled by size, position, colour, contrast and space. Layout for effect means using hierarchy, pull quotes, straplines, images and call-to-action boxes to engage and persuade, not just to organise.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "layout-effect.strapline",
        question: "What does a strapline do?",
        options: [
          { text: "Adds a short line under the headline that expands or explains it", correct: true, feedback: "Yes. E.g. headline \"Lost at Sea\", strapline \"How three teenagers survived 40 hours adrift\"." },
          { text: "Lists the author's sources", feedback: "No." },
          { text: "Ends the article", feedback: "It's at the top." },
          { text: "Labels a photo", feedback: "That's a caption." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Consistency builds trust:** one or two fonts, a limited colour scheme, aligned text. Chaos looks unprofessional.",
        "**Digital texts:** short paragraphs, headings people can scan, links and buttons that stand out, and images that load the message quickly.",
      ],
    },
    {
      type: "trap",
      messages: ["A charity leaflet puts the donation details in tiny text at the very bottom, after six paragraphs."],
      question: {
        kind: "mcq",
        id: "layout-effect.cta",
        question: "What's the layout problem?",
        options: [
          { text: "The most important action is the hardest to find: it should stand out in a box or bold text", correct: true, feedback: "Yes. Make the call to action visible." },
          { text: "Leaflets shouldn't ask for donations", feedback: "That's often their purpose." },
          { text: "Nothing", feedback: "Readers may never reach it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Design the top of a school magazine article about a student who climbed a mountain for charity.",
      steps: [
        "Headline: short and striking.",
        "Strapline: expands the hook with key facts.",
        "Image and pull quote: a photo at the summit and a dramatic line from the student.",
      ],
      answer: "Headline: \"Top of the World\"\nStrapline: \"How Year 9's Dev Rao climbed 4,000 metres and raised £2,000 for the hospital\"\nImage: Dev at the summit; pull quote: \"Halfway up, I wanted to turn back.\"",
    },
    {
      type: "explain-it",
      id: "layout-effect.teach",
      prompt: "Teach it: how can layout make a text more engaging or persuasive?",
      modelAnswer:
        "Layout controls what readers notice first through size, position, colour and white space, so the headline, key image or call to action should stand out. Features like straplines and pull quotes draw readers into the text, a single powerful image can create emotion, and a highlighted call-to-action box makes the next step clear. Consistent fonts and colours make the text look trustworthy.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "layout-effect.exam-sort",
          question: "Which layout feature?",
          columns: ["Strapline", "Pull quote", "Call-to-action box"],
          rows: [
            { label: "A large extract from the interview set in the middle of the page", answer: [1] },
            { label: "A bordered box: \"Text RESCUE to donate £5\"", answer: [2] },
            { label: "A line under the headline expanding the story", answer: [0] },
          ],
          explanation: "Know the features and their jobs.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "layout-effect.exam-tap",
          question: "Tap the line that would work best as a pull quote.",
          text: "The team met at 6 a.m. The weather was cloudy. [\"I thought we'd never find her.\"] They returned at noon.",
          explanation: "The dramatic quotation would draw readers in.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "layout-effect.exam-short",
          question: "Explain how white space can make a poster more effective. [2]",
          modelAnswer: "It stops the poster looking cluttered, so the key message is easy to see.\nSpace around the headline or image draws the eye to it and gives it more impact.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Visual hierarchy", meaning: "The order in which readers notice things on a page." },
        { term: "Pull quote", meaning: "A striking quotation enlarged within a page to draw readers in." },
        { term: "Strapline", meaning: "A short line under a headline that expands it." },
      ],
      points: [
        "Make the most important thing the most visible.",
        "Engage: headline, strapline, pull quote, one strong image.",
        "Persuade: a clear call-to-action box.",
        "Consistent fonts and colours build trust.",
      ],
      mistakes: ["Don't hide the call to action."],
      examTips: ["When analysing a text's layout, explain what the reader sees first and why."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "layout-effect.p-pull",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a pull quote?",
      "options": [
        {
          "text": "A footnote",
          "feedback": "No."
        },
        {
          "text": "A striking quotation enlarged on the page to draw readers in",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The headline",
          "feedback": "It's separate from the headline."
        },
        {
          "text": "A caption",
          "feedback": "Captions label images."
        }
      ]
    },
    {
      "id": "layout-effect.p-hierarchy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is visual hierarchy?",
      "options": [
        {
          "text": "The order in which readers notice things on a page",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The number of pages",
          "feedback": "No."
        },
        {
          "text": "A list of fonts",
          "feedback": "No."
        },
        {
          "text": "The author's rank",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "layout-effect.p-tap-cta",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the call to action.",
      "text": "Thousands of animals need homes. [Adopt a pet today].",
      "explanation": "It tells the reader what to do.",
      "form": "tap"
    },
    {
      "id": "layout-effect.p-sort-features",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which layout feature?",
      "columns": [
        "Strapline",
        "Pull quote",
        "Call-to-action box"
      ],
      "rows": [
        {
          "label": "\"How three friends raised £5,000 in a week\" under the headline",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Text HELP to donate\" in a bordered box",
          "answer": [
            2
          ]
        },
        {
          "label": "\"We never gave up\" in large type mid-page",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Layout features.",
      "form": "table"
    },
    {
      "id": "layout-effect.p-short-white",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How does white space make a poster more effective? [2]",
      "modelAnswer": "It stops the poster looking cluttered.\nIt draws the eye to the key message or image.",
      "form": "short"
    },
    {
      "id": "layout-effect.p-write-top",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a headline and strapline for a school magazine article about a student who learned to sail. [3]",
      "modelAnswer": "Writes a short, striking headline.\nWrites a strapline that expands the story.\nBoth suit the audience and topic.",
      "form": "writing"
    },
    {
      "id": "layout-effect.p-st-leaflet",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the description of a charity leaflet.\n\"Six paragraphs of small text. No headings. The donation number is in tiny print at the very bottom.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "layout-effect.p-st-leaflet-1",
          "question": "What is the biggest layout problem?",
          "options": [
            {
              "text": "The call to action is the hardest thing to find",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "The text is too big",
              "feedback": "It's small."
            },
            {
              "text": "It has a donation number",
              "feedback": "That's needed."
            },
            {
              "text": "It has too many headings",
              "feedback": "It has none."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "layout-effect.p-st-leaflet-2",
          "question": "Would each change help?",
          "columns": [
            "Helps",
            "Doesn't help"
          ],
          "rows": [
            {
              "label": "Add headings",
              "answer": [
                0
              ]
            },
            {
              "label": "Put the donation number in a bold box",
              "answer": [
                0
              ]
            },
            {
              "label": "Add more paragraphs",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Make it scannable and clear.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "layout-effect.p-st-leaflet-3",
          "question": "Suggest one more improvement and explain it. [1]",
          "modelAnswer": "E.g. add one powerful image near the top to engage readers emotionally.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
