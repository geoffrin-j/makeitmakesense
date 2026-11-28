import type { Topic } from "../../schema";

export const conditionals: Topic = {
  id: "conditionals",
  title: "Conditionals",
  summary: "If you heat ice, it melts. If it rains, we'll stay in. If I won, I'd travel. If I'd known, I would have come. Four kinds of if-sentence and the tense pattern each one needs.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["\"If I win the lottery, I'll buy a boat.\" \"If I won the lottery, I'd buy a boat.\""],
      question: {
        kind: "mcq",
        id: "conditionals.hook",
        question: "Which speaker thinks winning is less likely?",
        options: [
          { text: "The second (If I won…, I'd…)", correct: true, feedback: "Yes. The past form (won, would) signals an imaginary or unlikely situation." },
          { text: "The first (If I win…, I'll…)", feedback: "Present + will treats it as a real possibility." },
          { text: "They're equally likely", feedback: "The tense pattern changes how likely it sounds." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Conditional sentence",
      statement: "A conditional has an if clause (the condition) and a main clause (the result). The tenses show whether it's always true, likely, unlikely or impossible (in the past).",
    },
    {
      type: "chat",
      messages: [
        "**Zero conditional** (always true): if + present, present. \"If you heat ice, it **melts**.\"",
        "**First conditional** (likely, real future): if + present, will + verb. \"If it **rains**, we**'ll stay** in.\" Note: no will in the if clause.",
        "**Second conditional** (unlikely or imaginary now): if + past, would + verb. \"If I **had** wings, I **would fly** to school.\" In formal English: \"If I **were** you…\"",
        "**Third conditional** (impossible: the past can't change): if + had + participle, would have + participle. \"If we **had left** earlier, we **would have caught** the train.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "conditionals.first",
        question: "\"If you ___ now, you'll catch the bus.\"",
        options: [
          { text: "leave", correct: true, feedback: "Yes. First conditional: if + present, will + verb." },
          { text: "will leave", feedback: "Don't use will in the if clause: if you leave." },
          { text: "left", feedback: "Left would make it a second conditional, which needs would." },
          { text: "had left", feedback: "That's the third conditional pattern, about the past." },
        ],
      },
    },
    {
      type: "visual",
      visual: "conditional-builder",
      caption: "Pick a conditional type to see its pattern, an example, and what it says about how likely something is.",
    },
    {
      type: "trap",
      messages: ["\"If I would have known, I would have come.\""],
      question: {
        kind: "mcq",
        id: "conditionals.would-have",
        question: "What's wrong?",
        options: [
          { text: "The if clause needs had known, not would have known", correct: true, feedback: "Yes. Third conditional: If I had known, I would have come. Would goes in the result clause only." },
          { text: "Nothing", feedback: "It's a very common slip, but would doesn't belong in the if clause." },
          { text: "It should be If I knew, I would come", feedback: "That's the second conditional, about now. The sentence is about the past." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Complete each: (a) If water reaches 100 °C, it (boil). (b) If I (be) you, I'd apologise. (c) If she had trained harder, she (win).",
      steps: [
        "(a) Always true: zero conditional, present: it boils.",
        "(b) Imaginary (I'm not you): second conditional. Formal: If I were you.",
        "(c) Past, can't change: third conditional, would have + participle: she would have won.",
      ],
      answer: "(a) boils (b) were (c) would have won",
    },
    {
      type: "explain-it",
      id: "conditionals.teach",
      prompt: "Teach it: explain the difference between \"If it rains, we'll cancel\" and \"If it had rained, we would have cancelled\".",
      modelAnswer:
        "The first is a first conditional: it talks about a real possibility in the future (it might rain), using if + present and will. The second is a third conditional: it imagines a different past that didn't happen (it didn't rain, so we didn't cancel), using if + had + participle and would have + participle.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "conditionals.exam-sort",
          question: "Which conditional is each sentence?",
          columns: ["Zero", "First", "Second", "Third"],
          rows: [
            { label: "If you mix red and blue, you get purple.", answer: [0] },
            { label: "If we hurry, we'll make it.", answer: [1] },
            { label: "If I lived by the sea, I'd swim every day.", answer: [2] },
            { label: "If he'd checked, he would have noticed.", answer: [3] },
          ],
          explanation: "Present + present (zero); present + will (first); past + would (second); had + would have (third).",
        },
        {
          format: "fix",
          kind: "typed",
          id: "conditionals.exam-fix",
          question: "Correct the sentence: \"If I will see her, I will tell her.\"",
          fields: [{ answers: ["If I see her, I will tell her.", "If I see her, I'll tell her."], format: "sentence" }],
          explanation: "No will in the if clause: If I see her, I will tell her.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "conditionals.exam-tap",
          question: "Tap the verb in the if clause that is wrong.",
          text: "If we [would] have left earlier, we would have avoided the traffic.",
          explanation: "Third conditional: If we had left earlier… Would belongs only in the result clause.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Conditional", meaning: "A sentence with an if clause (condition) and a main clause (result)." }],
      points: [
        "Zero (always true): if + present, present. If you heat ice, it melts.",
        "First (likely): if + present, will + verb. If it rains, we'll stay in.",
        "Second (unlikely/imaginary): if + past, would + verb. If I were you, I'd go.",
        "Third (past, impossible): if + had + participle, would have + participle.",
        "Unless = if not. Comma after the if clause when it comes first.",
      ],
      mistakes: ["No will or would in the if clause (If I will see her / If I would have known)."],
      examTips: ["Second and third conditionals are useful in persuasive writing: \"If we acted now, we would…\", \"If they had listened…\"."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "conditionals.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"If you ___ hard, you'll pass.\"",
      "options": [
        {
          "text": "had worked",
          "feedback": "That's the third conditional pattern."
        },
        {
          "text": "worked",
          "feedback": "That makes it a second conditional, which needs would."
        },
        {
          "text": "work",
          "correct": true,
          "feedback": "Yes. First conditional: if + present, will."
        },
        {
          "text": "will work",
          "feedback": "No will in the if clause."
        }
      ]
    },
    {
      "id": "conditionals.p-were",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the most formal, correct second conditional?",
      "options": [
        {
          "text": "If I was you, I will apologise.",
          "feedback": "The result needs would, and formal English uses were."
        },
        {
          "text": "If I were you, I would apologise.",
          "correct": true,
          "feedback": "Yes. In formal English, were is used with I in second conditionals."
        },
        {
          "text": "If I would be you, I would apologise.",
          "feedback": "No would in the if clause."
        },
        {
          "text": "If I am you, I would apologise.",
          "feedback": "The second conditional uses the past form: were."
        }
      ]
    },
    {
      "id": "conditionals.p-tap-would",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word in the if clause that is wrong.",
      "text": "If I [would] have seen the sign, I would have stopped.",
      "explanation": "Third conditional: If I had seen the sign… Would belongs only in the result clause.",
      "form": "tap"
    },
    {
      "id": "conditionals.p-sort-cond",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which conditional is it?",
      "columns": [
        "Zero",
        "First",
        "Second",
        "Third"
      ],
      "rows": [
        {
          "label": "If you drop glass, it breaks.",
          "answer": [
            0
          ]
        },
        {
          "label": "If I finish early, I'll call you.",
          "answer": [
            1
          ]
        },
        {
          "label": "If I were taller, I'd play basketball.",
          "answer": [
            2
          ]
        },
        {
          "label": "If she had asked, I would have helped.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Present + present; present + will; past + would; had + would have.",
      "form": "table"
    },
    {
      "id": "conditionals.p-fix-will",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence: \"If it will snow, school will close.\"",
      "fields": [
        {
          "answers": [
            "If it snows, school will close."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No will in the if clause: If it snows…",
      "form": "fix"
    },
    {
      "id": "conditionals.p-fix-third",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two mistakes: \"If we would have known, we will have come.\"",
      "fields": [
        {
          "answers": [
            "If we had known, we would have come."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Third conditional: if + had + participle, would have + participle.",
      "form": "fix"
    },
    {
      "id": "conditionals.p-short-second-third",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between \"If I had a bike, I would cycle to school\" and \"If I had had a bike, I would have cycled to school.\" [3]",
      "modelAnswer": "The first is a second conditional: it imagines the present (I don't have a bike now).\nThe second is a third conditional: it imagines a different past (I didn't have a bike then).\nSo the first is about now (or the future); the second is about a past that can't change.",
      "form": "short"
    },
    {
      "id": "conditionals.p-write-if",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write four sentences about the future of your town, one for each conditional (zero, first, second, third). [4]",
      "modelAnswer": "Writes a correct zero conditional (if + present, present).\nWrites a correct first conditional (if + present, will).\nWrites a correct second conditional (if + past, would).\nWrites a correct third conditional (if + had + participle, would have + participle).",
      "form": "writing"
    },
    {
      "id": "conditionals.p-st-regret",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the passage.\n\"If I had checked the timetable, I would have caught the train. Now I'm stuck here. If the next train comes soon, I'll still make the meeting. If I lived closer, none of this would happen.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "conditionals.p-st-regret-1",
          "question": "Which conditional is each sentence?",
          "columns": [
            "First",
            "Second",
            "Third"
          ],
          "rows": [
            {
              "label": "If I had checked the timetable…",
              "answer": [
                2
              ]
            },
            {
              "label": "If the next train comes soon…",
              "answer": [
                0
              ]
            },
            {
              "label": "If I lived closer…",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Had + would have (third); present + will (first); past + would (second).",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "conditionals.p-st-regret-2",
          "question": "Which sentence shows something that can still happen?",
          "options": [
            {
              "text": "Now I'm stuck here.",
              "feedback": "That isn't a conditional."
            },
            {
              "text": "If the next train comes soon, I'll still make the meeting.",
              "correct": true,
              "feedback": "Yes. The first conditional is a real future possibility."
            },
            {
              "text": "If I had checked the timetable, I would have caught the train.",
              "feedback": "That's about the past: it can't change."
            },
            {
              "text": "If I lived closer, none of this would happen.",
              "feedback": "That's imaginary: the speaker doesn't live closer."
            }
          ]
        },
        {
          "kind": "written",
          "id": "conditionals.p-st-regret-3",
          "question": "Explain what the first sentence tells us about what actually happened.",
          "modelAnswer": "It is a third conditional, imagining a different past.\nIn reality the speaker didn't check the timetable and so missed the train.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
