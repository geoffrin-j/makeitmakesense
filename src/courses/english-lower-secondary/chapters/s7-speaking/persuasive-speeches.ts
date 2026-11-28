import type { Topic } from "../../schema";

export const persuasiveSpeeches: Topic = {
  id: "persuasive-speeches",
  title: "Persuasive speeches",
  summary: "Writing and delivering speeches that change minds: appeals to emotion, logic and trust, rhetorical devices (rule of three, repetition, rhetorical questions, direct address), and delivery for impact.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"We can wait. We can hope. Or we can act. I say we act, today, together.\""],
      question: {
        kind: "mcq",
        id: "persuasive-speeches.hook",
        question: "What makes this memorable?",
        options: [
          { text: "A rule of three, repetition of \"we can\", and a short, punchy call to action", correct: true, feedback: "Yes. Speeches use patterns that are easy to hear and remember." },
          { text: "Long sentences", feedback: "They're short." },
          { text: "Technical vocabulary", feedback: "It uses simple words." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Three appeals:** **emotion** (stories, emotive words, *imagine…*), **logic** (facts, statistics, reasons, cause and effect) and **trust** (showing you're credible and fair: *As a student who…*, acknowledging the other side).",
        "**Rhetorical devices:** **rule of three**; **repetition**; **rhetorical questions**; **direct address** (*you*); **inclusive pronouns** (*we*, *us*); **contrast** (*not for us, but for our children*).",
      ],
    },
    {
      type: "name-it",
      term: "Rhetoric",
      statement: "Rhetoric is the art of persuasive speaking. Persuasive speeches combine appeals to emotion, logic and trust with rhetorical devices such as the rule of three, repetition, rhetorical questions, direct address, inclusive pronouns and contrast, and end with a clear call to action.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "persuasive-speeches.appeal",
        question: "\"Each year, our school throws away 2 tonnes of food: enough to feed 50 families.\" Which appeal is this mainly?",
        options: [
          { text: "Logic: a statistic made concrete", correct: true, feedback: "Yes. A figure plus a comparison the audience can picture." },
          { text: "Trust", feedback: "It doesn't show who the speaker is." },
          { text: "It's not persuasive", feedback: "It's very persuasive." },
          { text: "Humour", feedback: "No joke here." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Speeches are written for the ear:** shorter sentences, clear signposts, repetition so ideas stick. Read it aloud as you draft.",
        "**Delivery for impact:** pause after a key line; stress important words; slow down for the ending; let your voice rise with passion but stay controlled.",
      ],
    },
    {
      type: "trap",
      messages: ["A speech is packed with rhetorical questions, one after another, for a whole minute."],
      question: {
        kind: "mcq",
        id: "persuasive-speeches.overuse",
        question: "Why might this weaken it?",
        options: [
          { text: "Overused devices lose their power and make the speech feel empty", correct: true, feedback: "Yes. Use each device where it does the most work." },
          { text: "Rhetorical questions are never persuasive", feedback: "They are, used well." },
          { text: "It doesn't weaken it", feedback: "The audience will tire quickly." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a closing for a speech persuading students to walk or cycle to school.",
      steps: [
        "Recap the key reasons as a rule of three.",
        "Use inclusive language: we.",
        "End with a clear, short call to action.",
      ],
      answer: "\"Walking and cycling make us healthier, happier and kinder to our planet. So tomorrow, let's leave the car at home. Let's make our journey part of the change.\"",
    },
    {
      type: "explain-it",
      id: "persuasive-speeches.teach",
      prompt: "Teach it: what makes a speech persuasive?",
      modelAnswer:
        "A persuasive speech appeals to the audience's emotions through stories and emotive language, to their logic with facts and reasons, and to their trust by showing the speaker is credible and fair. It uses rhetorical devices such as the rule of three, repetition, rhetorical questions and inclusive pronouns, is written to be heard, and ends with a clear call to action, delivered with pauses and emphasis.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "persuasive-speeches.exam-sort",
          question: "Which device is used?",
          columns: ["Rule of three", "Rhetorical question", "Contrast", "Inclusive pronoun"],
          rows: [
            { label: "\"Not tomorrow, but today.\"", answer: [2] },
            { label: "\"Together, we can do this.\"", answer: [3] },
            { label: "\"Who wants a future without forests?\"", answer: [1] },
            { label: "\"Cleaner, safer, fairer.\"", answer: [0] },
          ],
          explanation: "Recognise each rhetorical device by its pattern.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "persuasive-speeches.exam-tap",
          question: "Tap the word that appeals to trust.",
          text: "As a [volunteer] at the shelter for three years, I have seen what these animals go through.",
          explanation: "Being a long-term volunteer makes the speaker credible.",
        },
        {
          format: "writing",
          kind: "written",
          id: "persuasive-speeches.exam-write",
          question: "Write the opening of a speech (4–5 sentences) persuading your school to plant a garden. Use at least three rhetorical devices. [5]",
          modelAnswer: "Opens with a hook that engages the audience.\nUses at least one rhetorical device, e.g. a rhetorical question or the rule of three.\nUses a second, different device, e.g. inclusive pronouns or contrast.\nUses a third, different device.\nWritten to be heard: clear, direct and persuasive.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rhetoric", meaning: "The art of persuasive speaking." },
        { term: "Rule of three", meaning: "Grouping ideas in threes for rhythm and impact." },
        { term: "Call to action", meaning: "A direct request for the audience to do something." },
      ],
      points: [
        "Appeals: emotion, logic, trust.",
        "Devices: rule of three, repetition, rhetorical questions, direct address, we/us, contrast.",
        "Write for the ear: short sentences, signposts.",
        "Deliver: pause, stress, slow down at the end.",
      ],
      mistakes: ["Don't overuse a single device."],
      examTips: ["A speech task is marked on audience awareness: speak to them, not at them."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "persuasive-speeches.p-rule-three",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Cleaner, safer, greener.\" Which device is this?",
      "options": [
        {
          "text": "Simile",
          "feedback": "No comparison."
        },
        {
          "text": "Statistic",
          "feedback": "No numbers."
        },
        {
          "text": "Rhetorical question",
          "feedback": "No question."
        },
        {
          "text": "Rule of three",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "persuasive-speeches.p-ethos",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"As a nurse for twenty years, I have seen what smoking does.\" Which appeal is this?",
      "options": [
        {
          "text": "Logic only",
          "feedback": "It's about the speaker's authority."
        },
        {
          "text": "Humour",
          "feedback": "No."
        },
        {
          "text": "A rhetorical question",
          "feedback": "No."
        },
        {
          "text": "Trust (credibility)",
          "correct": true,
          "feedback": "Yes. The speaker's experience makes them believable."
        }
      ]
    },
    {
      "id": "persuasive-speeches.p-tap-inclusive",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the inclusive pronoun.",
      "text": "Together, [we] can make this town cleaner.",
      "explanation": "We includes the audience.",
      "form": "tap"
    },
    {
      "id": "persuasive-speeches.p-sort-devices",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which device?",
      "columns": [
        "Rhetorical question",
        "Contrast",
        "Repetition"
      ],
      "rows": [
        {
          "label": "\"Not for us, but for our children.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"How long will we wait?\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"We will try. We will try again. We will succeed.\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Recognise rhetorical devices.",
      "form": "table"
    },
    {
      "id": "persuasive-speeches.p-fix-three",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete the rule of three with one more adjective: \"Our plan is simple, cheap and ___.\"",
      "fields": [
        {
          "answers": [
            "Our plan is simple, cheap and effective.",
            "Our plan is simple, cheap and quick.",
            "Our plan is simple, cheap and fair.",
            "Our plan is simple, cheap and safe.",
            "Our plan is simple, cheap and fun.",
            "Our plan is simple, cheap and green.",
            "Our plan is simple, cheap and easy.",
            "Our plan is simple, cheap and practical."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Three short adjectives create rhythm.",
      "form": "fix"
    },
    {
      "id": "persuasive-speeches.p-short-appeals",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Name two of the three appeals used in persuasive speeches and give an example of each. [2]",
      "modelAnswer": "Emotion, e.g. a moving story or emotive words.\nLogic, e.g. a statistic or reason (or trust, e.g. the speaker's experience).",
      "form": "short"
    },
    {
      "id": "persuasive-speeches.p-write-closing",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write the closing of a speech (3–4 sentences) persuading students to join a charity run. Use a rule of three and a call to action. [4]",
      "modelAnswer": "Sums up the reasons to take part.\nUses a rule of three.\nEnds with a clear call to action.\nUses inclusive, direct language suited to students.",
      "form": "writing"
    },
    {
      "id": "persuasive-speeches.p-st-speech",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the speech extract.\n\"Every day, our canteen throws away mountains of food. Do we really want to waste so much? We can change this. We must change this. And we will change this, starting today.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "persuasive-speeches.p-st-speech-1",
          "question": "Which device?",
          "columns": [
            "Rhetorical question",
            "Repetition",
            "Hyperbole"
          ],
          "rows": [
            {
              "label": "\"Do we really want to waste so much?\"",
              "answer": [
                0
              ]
            },
            {
              "label": "\"We can… We must… we will change this\"",
              "answer": [
                1
              ]
            },
            {
              "label": "\"mountains of food\"",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Rhetorical devices.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "persuasive-speeches.p-st-speech-2",
          "question": "Tap the phrase that is the call to action.",
          "text": "And we will change this, [starting today].",
          "explanation": "Starting today tells the audience when to act.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "persuasive-speeches.p-st-speech-3",
          "question": "Explain the effect of the repetition. [2]",
          "modelAnswer": "Repeating \"change this\" with stronger verbs (can, must, will) builds intensity.\nIt makes the message memorable and leaves the audience feeling determined.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
