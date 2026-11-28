import type { Topic } from "../../schema";

export const visualTexts: Topic = {
  id: "visual-texts",
  title: "Visual and multimedia texts",
  summary: "Reading texts that combine words with images, layout, sound or video: posters, websites, adverts, infographics and short films. How images, colour, layout and font work with the words, and how to write about them.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A charity poster shows a single child's face in black and white, with one line of red text: \"She walks 6 km for water.\""],
      question: {
        kind: "mcq",
        id: "visual-texts.hook",
        question: "Why is the poster so simple?",
        options: [
          { text: "One face and one line focus all attention on the person and the message", correct: true, feedback: "Yes. Every visual choice (colour, size, space) is deliberate." },
          { text: "The designer ran out of time", feedback: "Simplicity here is a choice." },
          { text: "Posters can't have more text", feedback: "They can: this one chooses not to." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Multimodal texts** use more than one mode: words, images, layout, colour, sound or moving images. Each adds meaning, and they work together.",
        "**Images:** what's shown, how close (a close-up builds emotion), the angle (looking up makes something powerful), the colours (red for danger or urgency, green for nature, black and white for seriousness).",
        "**Layout and font:** what's biggest or at the top is seen first; white space draws attention; bold or handwritten fonts set the tone.",
      ],
    },
    {
      type: "name-it",
      term: "Multimodal text",
      statement: "A multimodal text combines words with other modes (images, layout, colour, typography, sound or video) to create meaning. To analyse one, explain how each feature (image, colour, layout, font, words) contributes to the purpose and how they work together for the audience.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "visual-texts.angle",
        question: "An advert for a sports car photographs it from a low angle, looking up. What effect does this have?",
        options: [
          { text: "The car seems powerful and impressive", correct: true, feedback: "Yes. Low angles make the subject look dominant." },
          { text: "The car seems small and weak", feedback: "That would be a high angle looking down." },
          { text: "It shows the car is cheap", feedback: "Angle suggests power, not price." },
          { text: "No effect", feedback: "Camera angles are deliberate choices." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Websites and infographics:** headings, icons, charts and short chunks of text help readers scan; links and buttons (*Donate now*) are calls to action.",
        "**Video and sound:** music sets the mood; a voiceover can sound friendly or authoritative; editing speed (quick cuts or slow shots) affects pace.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The poster has a picture and some writing.\""],
      question: {
        kind: "mcq",
        id: "visual-texts.describe",
        question: "How could this be improved?",
        options: [
          { text: "Explain specific choices and their effect: \"the close-up of the child's tired face creates sympathy\"", correct: true, feedback: "Yes. Analyse visual features the way you'd analyse word choice." },
          { text: "Describe the colours of every object", feedback: "Detail helps only when linked to effect." },
          { text: "It's fine", feedback: "It describes; it doesn't analyse." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse a recycling poster: a green background, a large photo of a turtle tangled in plastic, the headline \"Is this your rubbish?\" in bold white letters, and a small logo at the bottom.",
      steps: [
        "Image: the tangled turtle provokes shock and sympathy.",
        "Words: the rhetorical question makes the reader feel personally responsible.",
        "Colour and layout: green links to nature; the bold headline is seen first; the small logo shows who's behind it without distracting.",
      ],
      answer: "The poster persuades through image and words together: the photo of a turtle tangled in plastic shocks the viewer, and the bold rhetorical question \"Is this your rubbish?\" makes them feel responsible, while the green background links the message to protecting nature.",
    },
    {
      type: "explain-it",
      id: "visual-texts.teach",
      prompt: "Teach it: how do you analyse a multimodal text such as a poster or website?",
      modelAnswer:
        "Identify its purpose and audience, then look at each feature: what the image shows and how (close-up, angle), the colours, the layout and what is seen first, the font, and the words. Explain the effect of each choice on the audience and how the features work together, rather than just describing what is there.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "visual-texts.exam-sort",
          question: "What effect is each choice most likely to have?",
          columns: ["Urgency", "Trust", "Calm"],
          rows: [
            { label: "Flashing red \"Last chance!\" banner", answer: [0] },
            { label: "Soft blue colours and slow piano music", answer: [2] },
            { label: "A doctor in a white coat recommending a product", answer: [1] },
          ],
          explanation: "Colour, sound and images all shape the audience's response.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "visual-texts.exam-tap",
          question: "Tap the call to action on this web page.",
          text: "Our oceans need you. Find out more about our work. [Donate today].",
          explanation: "Donate today tells the reader exactly what to do.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "visual-texts.exam-short",
          question: "A film trailer uses fast cuts and loud drums. Explain the effect on the audience. [2]",
          modelAnswer: "The fast cuts create a quick pace and a sense of action.\nThe loud drums build excitement or tension, so the audience wants to see the film.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Multimodal text", meaning: "A text combining words with images, layout, colour, sound or video." }],
      points: [
        "Images: subject, close-up, angle (low = powerful), colour.",
        "Layout: what's biggest or first; white space; fonts.",
        "Video/sound: music, voiceover, editing pace.",
        "Explain effect and how features work together.",
      ],
      mistakes: ["Don't just describe what's there: explain why."],
      examTips: ["Use the same point → evidence → effect method as for written texts."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "visual-texts.p-close-up",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why might a charity advert use a close-up of a face?",
      "options": [
        {
          "text": "To show the location",
          "feedback": "A wide shot would do that."
        },
        {
          "text": "To save space",
          "feedback": "No."
        },
        {
          "text": "To make it funny",
          "feedback": "No."
        },
        {
          "text": "To create an emotional connection with the viewer",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "visual-texts.p-angle",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A photo of a politician is taken from a high angle, looking down. What effect might this have?",
      "options": [
        {
          "text": "It can make them seem smaller or weaker",
          "correct": true,
          "feedback": "Yes. High angles can diminish a subject."
        },
        {
          "text": "It has no effect",
          "feedback": "Angles are deliberate."
        },
        {
          "text": "It makes them seem powerful",
          "feedback": "That's a low angle."
        },
        {
          "text": "It makes them seem taller",
          "feedback": "The opposite."
        }
      ]
    },
    {
      "id": "visual-texts.p-sort-features",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What is each feature mainly for?",
      "columns": [
        "Attract attention",
        "Give information",
        "Call to action"
      ],
      "rows": [
        {
          "label": "A large bold headline",
          "answer": [
            0
          ]
        },
        {
          "label": "A small chart of opening times",
          "answer": [
            1
          ]
        },
        {
          "label": "A button saying \"Book now\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Each feature has a job.",
      "form": "table"
    },
    {
      "id": "visual-texts.p-short-colour",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why might a poster about a summer festival use bright yellows and oranges? [2]",
      "modelAnswer": "Warm, bright colours suggest sunshine, fun and energy.\nThey catch the eye and make the festival seem exciting and welcoming.",
      "form": "short"
    },
    {
      "id": "visual-texts.p-write-poster",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe a poster you would design to encourage students to recycle: the image, colours, headline, layout and call to action, and explain why each would work. [5]",
      "modelAnswer": "Describes a suitable image and why it would affect viewers.\nExplains the choice of colours.\nGives a memorable headline and explains its effect.\nDescribes the layout (what's seen first).\nIncludes a clear call to action.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
