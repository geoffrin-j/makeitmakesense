import type { Topic } from "../../schema";

export const theme: Topic = {
  id: "theme",
  title: "Theme",
  summary: "The big ideas a story explores (friendship, loss, power, belonging), how to tell a theme from a topic or plot, how writers develop themes through characters, events and symbols, and how to write a theme statement.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A story: a girl moves to a new country, struggles with the language, is lonely at school, and finally makes a friend through a shared love of football."],
      question: {
        kind: "mcq",
        id: "theme.hook",
        question: "Which is a theme of the story?",
        options: [
          { text: "Belonging: how a person can find a place among strangers", correct: true, feedback: "Yes. A theme is the big idea underneath the events." },
          { text: "A girl moves to a new country", feedback: "That's the plot." },
          { text: "Football", feedback: "That's a topic or detail; the theme is what the story says about life." },
          { text: "School", feedback: "That's the setting." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Plot** is what happens. **Topic** is a subject in one word (loneliness). **Theme** is the idea the story explores or the message it suggests about it: *loneliness can be overcome through shared interests*.",
        "Common themes: friendship, family, growing up, identity, belonging, courage, power, justice, loss, nature, conflict, prejudice.",
      ],
    },
    {
      type: "name-it",
      term: "Theme",
      statement: "A theme is a central idea a text explores, such as belonging or courage. A theme statement turns it into a sentence about life: \"The story suggests that courage means acting despite fear.\" Writers develop themes through characters, conflicts, events, settings and symbols.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "theme.statement",
        question: "Which is the best theme statement for a fable where a proud lion is saved by a tiny mouse?",
        options: [
          { text: "Even the smallest can help the strongest, so no one should be underestimated.", correct: true, feedback: "Yes. It says what the story suggests about life." },
          { text: "A lion gets caught in a net.", feedback: "That's plot." },
          { text: "Mice.", feedback: "That's a character, not a theme." },
          { text: "The story is good.", feedback: "That's an opinion." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Find a theme:** ask what the main character learns or how they change; what conflict drives the story; which ideas or objects keep coming back (a locked gate in every chapter may symbolise exclusion).",
        "**A story can have several themes,** and readers may interpret them differently. Support your view with evidence.",
      ],
    },
    {
      type: "trap",
      messages: ["Asked about the theme, a student writes three paragraphs retelling what happens."],
      question: {
        kind: "mcq",
        id: "theme.retell",
        question: "What's missing?",
        options: [
          { text: "The idea: what the events show about life, with evidence", correct: true, feedback: "Yes. Use events as evidence for a theme, not as the answer." },
          { text: "More plot details", feedback: "That's the problem, not the fix." },
          { text: "Nothing", feedback: "Retelling isn't analysing theme." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Identify a theme and explain how it's developed: a boy steals to feed his sister, is caught, and the shopkeeper, instead of calling the police, offers him a job.",
      steps: [
        "Topic: crime, poverty, kindness.",
        "Theme statement: compassion can change lives more than punishment.",
        "Development: the conflict (stealing from need) and the turning point (the shopkeeper's choice).",
      ],
      answer: "A theme is that compassion can change lives more than punishment. The boy steals out of need, and the shopkeeper's decision to offer a job instead of calling the police suggests kindness offers a way out that punishment would not.",
    },
    {
      type: "explain-it",
      id: "theme.teach",
      prompt: "Teach it: what is the difference between plot, topic and theme?",
      modelAnswer:
        "Plot is what happens in the story. A topic is the subject, usually one word such as friendship. A theme is the idea the story explores about that topic, often written as a statement such as 'true friendship means accepting someone's faults'. Writers develop themes through characters, conflicts, events and symbols, and a story can have more than one.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "theme.exam-sort",
          question: "Plot, topic or theme statement?",
          columns: ["Plot", "Topic", "Theme statement"],
          rows: [
            { label: "Two brothers fight over their father's farm.", answer: [0] },
            { label: "Greed", answer: [1] },
            { label: "Greed can destroy even the closest families.", answer: [2] },
          ],
          explanation: "Plot = events; topic = one-word subject; theme statement = what it suggests about life.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "theme.exam-tap",
          question: "Tap the object that might symbolise the theme of freedom.",
          text: "Every evening she watched the [kite] above the prison wall, tugging at its string.",
          explanation: "A kite flying above a prison wall suggests freedom and longing.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "theme.exam-short",
          question: "Choose a story you know (or the fable of the tortoise and the hare). Give one theme and explain how a character or event develops it. [3]",
          modelAnswer: "Names a clear theme (e.g. persistence beats overconfidence).\nRefers to a specific character or event (e.g. the hare naps while the tortoise keeps going).\nExplains how that character or event shows the theme.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Theme", meaning: "A central idea a text explores." },
        { term: "Theme statement", meaning: "A sentence saying what the text suggests about that idea." },
      ],
      points: [
        "Plot = events; topic = subject; theme = the idea about it.",
        "Look at change, conflict, repeated ideas and symbols.",
        "Texts can have several themes; support yours with evidence.",
      ],
      mistakes: ["Don't retell the plot when asked about theme.", "Don't give a theme as a single word only."],
      examTips: ["Begin with \"The writer explores…\" or \"The story suggests that…\"."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "theme.p-theme",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a theme, rather than a plot event?",
      "options": [
        {
          "text": "There are three chapters",
          "feedback": "That's structure."
        },
        {
          "text": "A girl climbs a tree",
          "feedback": "That's an event."
        },
        {
          "text": "Courage in the face of fear",
          "correct": true,
          "feedback": "Yes. A big idea the story explores."
        },
        {
          "text": "The story is set in Kenya",
          "feedback": "That's setting."
        }
      ]
    },
    {
      "id": "theme.p-statement",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the best theme statement for a story about a bully who is lonely at home?",
      "options": [
        {
          "text": "The story is sad.",
          "feedback": "An opinion."
        },
        {
          "text": "A boy is mean at school.",
          "feedback": "That's plot."
        },
        {
          "text": "Cruelty can grow from loneliness and pain.",
          "correct": true,
          "feedback": "Yes. It states an idea about life."
        },
        {
          "text": "Bullying.",
          "feedback": "A topic, not a statement."
        }
      ]
    },
    {
      "id": "theme.p-tap-symbol",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the object that could symbolise hope.",
      "text": "In the ruined garden, one small [seedling] pushed through the ash.",
      "explanation": "New growth in ruins suggests hope.",
      "form": "tap"
    },
    {
      "id": "theme.p-sort-theme",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Plot, topic or theme statement?",
      "columns": [
        "Plot",
        "Topic",
        "Theme statement"
      ],
      "rows": [
        {
          "label": "Ambition",
          "answer": [
            1
          ]
        },
        {
          "label": "A young chess player beats her teacher.",
          "answer": [
            0
          ]
        },
        {
          "label": "Ambition can cost us the people we love.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Plot = events; topic = subject; theme = idea about it.",
      "form": "table"
    },
    {
      "id": "theme.p-short-develop",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Name two ways writers develop a theme. [2]",
      "modelAnswer": "Through how characters change or what they learn.\nThrough conflicts, events or repeated symbols.",
      "form": "short"
    },
    {
      "id": "theme.p-st-theme",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the summary.\n\"Two rival families refuse to share a well during a drought. When a child from each family falls ill, the parents must work together to save them.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "theme.p-st-theme-1",
          "question": "Which is the best theme statement?",
          "options": [
            {
              "text": "Shared hardship can overcome old rivalries.",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Wells are useful.",
              "feedback": "A fact, not a theme."
            },
            {
              "text": "Drought.",
              "feedback": "A topic."
            },
            {
              "text": "Two families live in a village.",
              "feedback": "Plot."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "theme.p-st-theme-2",
          "question": "Plot or theme?",
          "columns": [
            "Plot",
            "Theme"
          ],
          "rows": [
            {
              "label": "The children fall ill.",
              "answer": [
                0
              ]
            },
            {
              "label": "Cooperation is stronger than pride.",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Events vs ideas.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "theme.p-st-theme-3",
          "question": "How does the turning point develop the theme? [2]",
          "modelAnswer": "The children falling ill forces the families to cooperate.\nThis shows that a shared crisis can break down rivalry, which is the theme.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
