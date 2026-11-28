import type { Topic } from "../../schema";

export const combiningFeatures: Topic = {
  id: "combining-features",
  title: "Combining features for effect",
  summary: "Analysing a whole extract: tracking how mood or tension develops, explaining how language, structure and form work together at key moments, and writing a developed, connected analysis.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["An extract begins with birdsong and sunlight, then clouds gather, sentences shorten, and it ends with a scream."],
      question: {
        kind: "mcq",
        id: "combining-features.hook",
        question: "What should an analysis of this extract track?",
        options: [
          { text: "How the mood changes across the extract and which features create each change", correct: true, feedback: "Yes. Analyse the journey, not isolated features." },
          { text: "Only the scream", feedback: "That's the end point; the build-up matters." },
          { text: "The number of adjectives", feedback: "Counting isn't analysis." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At Stage 7 you linked two or three techniques to one effect. Now **track development**: how does the effect build, shift or reverse across the extract?",
        "**At each key moment, ask:** what's the language doing (word choice, imagery, sound)? What's the structure doing (pace, focus, order)? How do they reinforce each other?",
      ],
    },
    {
      type: "name-it",
      term: "Developed analysis",
      statement: "A developed analysis tracks how an effect builds or changes through a text, explains how language and structural features work together at key moments, explores more than one interpretation where possible, and connects every point back to the overall effect and the writer's intention.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "combining-features.develop",
        question: "Which sentence best shows development across an extract?",
        options: [
          { text: "The calm opening imagery is gradually undermined: by the middle, \"bruised\" clouds and shorter sentences signal danger, which explodes in the final scream.", correct: true, feedback: "Yes. It tracks the change and links features to it." },
          { text: "There is a simile in line 3.", feedback: "Feature-spotting." },
          { text: "The extract is scary.", feedback: "No evidence or development." },
          { text: "The writer uses lots of techniques.", feedback: "Too vague." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Alternative interpretations:** *The \"bruised\" clouds could suggest violence to come, or they could mirror the character's emotional pain.* Offering two readings, both supported, shows depth.",
        "**Connect to the writer:** *The writer deliberately contrasts… to make the reader…*",
      ],
    },
    {
      type: "trap",
      messages: ["An analysis discusses ten different techniques in one sentence each."],
      question: {
        kind: "mcq",
        id: "combining-features.breadth",
        question: "Why might this score lower than a three-point answer?",
        options: [
          { text: "Breadth without depth: each point is too short to explain how it works or how it connects", correct: true, feedback: "Yes. Fewer, developed, connected points score higher." },
          { text: "Ten techniques is too few", feedback: "The problem is depth." },
          { text: "It wouldn't", feedback: "Examiners reward developed analysis." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: \"The market was a carnival of colour: saffron, crimson, emerald. Traders sang their prices. Then a whistle shrieked. Silence. Every stall emptied in seconds.\"",
      steps: [
        "Opening: metaphor (carnival) and a list of rich colours + singing create joy and abundance.",
        "Turning point: the onomatopoeic \"shrieked\" and the minor sentence \"Silence.\" break the mood abruptly.",
        "Ending: the speed of \"emptied in seconds\" suggests fear; the contrast makes the threat feel sudden and serious.",
      ],
      answer: "The writer builds a joyful mood through the metaphor \"carnival of colour\" and the list of vivid colours, then shatters it with the shrieking whistle and the one-word sentence \"Silence\". The contrast in both language and sentence length makes the change feel abrupt, and the emptying stalls suggest a fear that the reader shares without knowing its cause.",
    },
    {
      type: "explain-it",
      id: "combining-features.teach",
      prompt: "Teach it: what makes an analysis of a whole extract 'developed' rather than a list?",
      modelAnswer:
        "A developed analysis tracks how the effect builds or changes across the extract, focusing on key moments. At each one, it explains how language and structure work together, using short quotations, and may offer more than one interpretation. Every point connects back to the overall effect and the writer's intention, so a few well-explained points are better than many brief ones.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "combining-features.exam-sort",
          question: "Which describes a developed analysis?",
          columns: ["Developed", "Undeveloped"],
          rows: [
            { label: "Tracks how the mood shifts from calm to fear", answer: [0] },
            { label: "Lists every technique once", answer: [1] },
            { label: "Offers two supported interpretations of a key image", answer: [0] },
            { label: "Says the writing is \"effective\" without explaining", answer: [1] },
          ],
          explanation: "Depth and connection matter.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "combining-features.exam-tap",
          question: "Tap the word in this analysis that signals an alternative interpretation.",
          text: "The red sky might suggest danger, [or] it could reflect the character's anger.",
          explanation: "Or introduces a second reading.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "combining-features.exam-short",
          question: "\"The house was warm and bright. Laughter spilled from every room. Then the phone rang.\" How does the writer use language and structure together here? [3]",
          modelAnswer: "Language: warm, bright imagery and \"laughter spilled\" create a happy, safe mood.\nStructure: the short final sentence breaks the pattern and signals a turning point.\nTogether they create a sense that the happiness is about to be disrupted, building suspense.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Developed analysis", meaning: "Analysis that tracks how effects build and explains how features work together." }],
      points: [
        "Track the journey: how does the effect build or change?",
        "At key moments: language + structure together.",
        "Offer alternative interpretations with evidence.",
        "Fewer, deeper points beat many shallow ones.",
      ],
      mistakes: ["Don't list techniques one sentence each."],
      examTips: ["Top-band IGCSE answers show developed, connected analysis."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "combining-features.p-develop",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which shows a developed analysis?",
      "options": [
        {
          "text": "Saying it's effective",
          "feedback": "No explanation."
        },
        {
          "text": "Tracking how the mood shifts from calm to fear and which features cause each shift",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Retelling the plot",
          "feedback": "Not analysis."
        },
        {
          "text": "Naming ten techniques",
          "feedback": "Breadth without depth."
        }
      ]
    },
    {
      "id": "combining-features.p-alternative",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"The grey sky pressed down on the town.\" Which shows an alternative interpretation?",
      "options": [
        {
          "text": "It's personification",
          "feedback": "That names, but doesn't interpret."
        },
        {
          "text": "The sky is grey",
          "feedback": "That's literal."
        },
        {
          "text": "It's raining",
          "feedback": "Not stated."
        },
        {
          "text": "The sky could suggest coming danger, or it could reflect the townspeople's despair",
          "correct": true,
          "feedback": "Yes. Two supported readings."
        }
      ]
    },
    {
      "id": "combining-features.p-tap-link",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that links two techniques in this analysis.",
      "text": "The harsh plosives build tension, [which is reinforced by] the short sentences.",
      "explanation": "It shows techniques working together.",
      "form": "tap"
    },
    {
      "id": "combining-features.p-fix-link",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Link the techniques: \"The writer uses short sentences. The writer uses dark imagery.\"",
      "fields": [
        {
          "answers": [
            "The writer uses short sentences, and this is reinforced by dark imagery.",
            "The writer uses short sentences, which are reinforced by dark imagery.",
            "The writer's short sentences are reinforced by dark imagery.",
            "The writer uses short sentences, and the dark imagery reinforces them."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Show how techniques work together.",
      "form": "fix"
    },
    {
      "id": "combining-features.p-write-analysis",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "\"The meadow was golden and still. A lark sang. Then the sirens began.\" Write a developed analysis (4–5 sentences) of how the writer creates a change of mood. [5]",
      "modelAnswer": "Identifies the calm opening mood with evidence.\nExplains how language creates the calm (golden, still, lark sang).\nIdentifies the turning point (\"Then the sirens began\").\nExplains how structure (the short final sentence, \"Then\") creates the shift.\nLinks the features to the overall effect on the reader.",
      "form": "writing"
    },
    {
      "id": "combining-features.p-st-extract",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract.\n\"Laughter spilled from the kitchen; music, warmth, the smell of bread. Then a knock. Three slow knocks. The music stopped.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "combining-features.p-st-extract-1",
          "question": "Which part of the extract?",
          "columns": [
            "Builds warmth",
            "Turning point",
            "Shows the effect"
          ],
          "rows": [
            {
              "label": "Laughter spilled from the kitchen",
              "answer": [
                0
              ]
            },
            {
              "label": "Then a knock.",
              "answer": [
                1
              ]
            },
            {
              "label": "The music stopped.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Track the journey.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "combining-features.p-st-extract-2",
          "question": "Tap the word that makes the knocks seem threatening.",
          "text": "Three [slow] knocks.",
          "explanation": "Slow makes them deliberate and ominous.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "combining-features.p-st-extract-3",
          "question": "How do language and structure work together to change the mood? [2]",
          "modelAnswer": "The list and warm sensory language build a happy, safe mood.\nShort fragments (\"Then a knock.\") break the rhythm and introduce threat, and the stopped music shows the warmth has gone.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
