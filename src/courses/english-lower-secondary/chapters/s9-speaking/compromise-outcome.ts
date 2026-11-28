import type { Topic } from "../../schema";

export const compromiseOutcome: Topic = {
  id: "compromise-outcome",
  title: "Compromise and reaching an outcome",
  summary: "Moving a group from disagreement to a decision: identifying shared goals, separating interests from positions, proposing compromises, negotiating respectfully, and confirming an outcome with agreed actions.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Half a class wants a trip to the beach; half wants a trip to the science museum. Arguing for twenty minutes gets nowhere."],
      question: {
        kind: "mcq",
        id: "compromise-outcome.hook",
        question: "What would help them reach an outcome?",
        options: [
          { text: "Finding what each side really wants (fun, learning, being outdoors) and looking for an option that meets both", correct: true, feedback: "Yes. Interests, not positions, open up solutions." },
          { text: "Whoever shouts loudest wins", feedback: "That leaves half the class unhappy." },
          { text: "Cancel the trip", feedback: "Nobody gets anything." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Positions vs interests:** a *position* is what someone says they want (*the beach*); an *interest* is why (*to be outdoors and relax*). Different positions often share interests.",
        "**Steps to an outcome:** identify the shared goal → explore interests → generate options → evaluate them fairly → agree, and confirm who does what.",
      ],
    },
    {
      type: "name-it",
      term: "Reaching an outcome",
      statement: "Reaching an outcome means moving from disagreement to a decision by identifying shared goals, exploring the interests behind positions, proposing and evaluating options, negotiating respectfully, and confirming the agreement with clear actions. A good compromise meets the most important interests of each side.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "compromise-outcome.compromise",
        question: "Which is the best compromise for the beach vs museum debate?",
        options: [
          { text: "A coastal nature centre with outdoor activities and science exhibits", correct: true, feedback: "Yes. It meets both groups' main interests." },
          { text: "Go to the beach; the museum group can stay at school", feedback: "Not a compromise." },
          { text: "Flip a coin and stop discussing", feedback: "It ends the debate but ignores interests." },
          { text: "No trip at all", feedback: "Nobody's interests are met." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Negotiation language:** *What matters most to you about…? Would you accept… if…? What if we…? Can we agree that…?*",
        "**Confirm it:** *So we've agreed: the nature centre on the 14th; Leo books the coach, Ama collects forms.* Unconfirmed agreements fall apart.",
      ],
    },
    {
      type: "trap",
      messages: ["A group agrees \"we'll sort something out\" and ends the meeting."],
      question: {
        kind: "mcq",
        id: "compromise-outcome.vague",
        question: "What's missing?",
        options: [
          { text: "A clear decision and actions: who does what, by when", correct: true, feedback: "Yes. Vague agreements rarely happen." },
          { text: "More arguing", feedback: "No." },
          { text: "Nothing", feedback: "Nothing has actually been decided." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Two students disagree: one wants the school fundraiser to be a sports day, the other a talent show. Write what a mediator might say.",
      steps: [
        "Shared goal: raise money and involve everyone.",
        "Interests: sport (activity, competition) and talent show (creativity, performance).",
        "Option: a combined \"skills day\" with both sports and performance stages; confirm actions.",
      ],
      answer: "\"We all want to raise money and involve as many people as possible. What if we ran a skills day: sports on the field in the morning, performances in the hall in the afternoon? Jo, could you plan the sports; Sam, the acts? Let's meet on Friday to check progress.\"",
    },
    {
      type: "explain-it",
      id: "compromise-outcome.teach",
      prompt: "Teach it: how can a group move from disagreement to a decision?",
      modelAnswer:
        "Start by naming the shared goal, then explore the interests behind each position, because different positions often want similar things. Generate options that meet the most important interests, evaluate them fairly, and negotiate with questions like 'Would you accept this if…?'. Finally, confirm the decision clearly, with who will do what and by when.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "compromise-outcome.exam-sort",
          question: "Position or interest?",
          columns: ["Position", "Interest"],
          rows: [
            { label: "\"We must have a later start time.\"", answer: [0] },
            { label: "\"I want students to get enough sleep.\"", answer: [1] },
            { label: "\"Keep the start time the same.\"", answer: [0] },
            { label: "\"Parents need to get to work on time.\"", answer: [1] },
          ],
          explanation: "Positions are what; interests are why.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "compromise-outcome.exam-tap",
          question: "Tap the phrase that proposes a compromise.",
          text: "[What if we] held it on Saturday morning, so both teams could come?",
          explanation: "What if we introduces a proposal.",
        },
        {
          format: "writing",
          kind: "written",
          id: "compromise-outcome.exam-write",
          question: "Two friends disagree about whether to spend a free afternoon at the cinema or the park. Write a short dialogue (5–6 lines) in which they reach a compromise. [5]",
          modelAnswer: "Sets out the dialogue clearly.\nEach friend states a position.\nThe interests behind the positions are explored.\nA compromise that meets both interests is proposed.\nThe outcome is confirmed clearly."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Position", meaning: "What someone says they want." },
        { term: "Interest", meaning: "Why they want it." },
        { term: "Compromise", meaning: "An agreement that meets the main interests of each side." },
      ],
      points: [
        "Shared goal → interests → options → evaluate → agree → confirm.",
        "Negotiate: What matters most? Would you accept… if…?",
        "Confirm who does what, by when.",
      ],
      mistakes: ["Don't end with a vague \"we'll sort it out\"."],
      examTips: ["Showing you can negotiate and reach an outcome is a valued speaking skill."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "compromise-outcome.p-interest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is an \"interest\" in negotiation?",
      "options": [
        {
          "text": "Their hobby",
          "feedback": "No."
        },
        {
          "text": "A bank charge",
          "feedback": "Not here."
        },
        {
          "text": "Why someone wants something",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "What they say they want",
          "feedback": "That's a position."
        }
      ]
    },
    {
      "id": "compromise-outcome.p-confirm",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why confirm a decision with \"who does what by when\"?",
      "options": [
        {
          "text": "To make the meeting longer",
          "feedback": "No."
        },
        {
          "text": "It isn't necessary",
          "feedback": "It is."
        },
        {
          "text": "Vague agreements rarely turn into action",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's polite",
          "feedback": "Not the main reason."
        }
      ]
    },
    {
      "id": "compromise-outcome.p-tap-propose",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that proposes a compromise.",
      "text": "[What if we] held both events on the same day?",
      "explanation": "It introduces a proposal.",
      "form": "tap"
    },
    {
      "id": "compromise-outcome.p-sort-pi",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Position or interest?",
      "columns": [
        "Position",
        "Interest"
      ],
      "rows": [
        {
          "label": "\"We want the beach trip.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"We want to be outdoors.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"We want to learn something new.\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Positions vs interests.",
      "form": "table"
    },
    {
      "id": "compromise-outcome.p-short-steps",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two steps that help a group move from disagreement to a decision. [2]",
      "modelAnswer": "Identify the shared goal and the interests behind each position.\nPropose and evaluate options, then confirm the decision and actions.",
      "form": "short"
    },
    {
      "id": "compromise-outcome.p-write-mediate",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Two classmates disagree: one wants a disco, the other a quiz night. Write what a mediator would say (3–4 sentences). [4]",
      "modelAnswer": "Names the shared goal both classmates have.\nExplores the interests behind each position.\nProposes a compromise that meets both interests.\nConfirms the decision and who will do what.",
      "form": "writing"
    },
    {
      "id": "compromise-outcome.p-st-dispute",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the dispute.\nJO: We should do a sponsored run; everyone gets active.\nSAM: A talent show; people can show what they're good at.",
      "parts": [
        {
          "kind": "grid",
          "id": "compromise-outcome.p-st-dispute-1",
          "question": "Position or interest?",
          "columns": [
            "Position",
            "Interest"
          ],
          "rows": [
            {
              "label": "a sponsored run",
              "answer": [
                0
              ]
            },
            {
              "label": "everyone gets active",
              "answer": [
                1
              ]
            },
            {
              "label": "people can show what they're good at",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Separate them.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "compromise-outcome.p-st-dispute-2",
          "question": "Which compromise meets both interests?",
          "options": [
            {
              "text": "A \"skills day\" with sports and performances",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Flip a coin",
              "feedback": "Ignores interests."
            },
            {
              "text": "Cancel both",
              "feedback": "No."
            },
            {
              "text": "Only the run",
              "feedback": "Not a compromise."
            }
          ]
        },
        {
          "kind": "written",
          "id": "compromise-outcome.p-st-dispute-3",
          "question": "Write how you'd confirm the decision. [1]",
          "modelAnswer": "E.g. \"So, a skills day on the 10th: Jo plans sports, Sam the acts; we meet Friday.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
