import type { Topic } from "../../schema";

export const persuasiveTechniques: Topic = {
  id: "persuasive-techniques",
  title: "Persuasive techniques",
  summary: "Using persuasion in your own writing: a clear position, strong reasons with evidence, rhetorical techniques used with purpose, answering the other side, and a call to action.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A student's persuasive speech uses ten rhetorical questions, twelve exclamation marks and the word \"amazing\" eight times."],
      question: {
        kind: "mcq",
        id: "persuasive-techniques.hook",
        question: "Is it likely to persuade?",
        options: [
          { text: "Probably not: piling up techniques without strong reasons feels shallow", correct: true, feedback: "Yes. Persuasion needs good reasons and evidence first; techniques then add force." },
          { text: "Yes: more techniques always persuade more", feedback: "Overuse makes it feel like shouting." },
          { text: "Only if it's long", feedback: "Length isn't the key." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Persuasive writing",
      statement: "Persuasive writing takes a clear position and tries to convince the reader through strong reasons and evidence, rhetorical techniques used with purpose, an answer to the opposing view (a counter-argument), and a call to action.",
    },
    {
      type: "chat",
      messages: [
        "**Structure:** opening that states your view and hooks → 2–3 paragraphs, each with one reason + evidence (fact, example, expert, statistic) → a paragraph that raises and answers an opposing view → a powerful ending with a call to action.",
        "**Techniques with purpose:** direct address (you), inclusive language (we, together), a rhetorical question, emotive language, rule of three, a striking fact. One or two per paragraph, aimed at a specific effect.",
        "**Counter-argument:** \"Some people argue that… However…\" shows you've considered other views and makes your case stronger.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "persuasive-techniques.counter",
        question: "Which is an effective counter-argument?",
        options: [
          { text: "Some say a four-day week would hurt learning. However, schools that tried it report better attendance and focus.", correct: true, feedback: "Yes. It raises the opposing view, then answers it with evidence." },
          { text: "Anyone who disagrees is wrong.", feedback: "Dismissive, with no reasons." },
          { text: "A four-day week is good.", feedback: "No counter-argument." },
          { text: "I don't care what others think.", feedback: "Ignoring the other side weakens persuasion." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["\"Everyone agrees that homework should be banned, and 100% of students hate it.\""],
      question: {
        kind: "mcq",
        id: "persuasive-techniques.claims",
        question: "Why might this weaken the argument?",
        options: [
          { text: "The claims are obviously exaggerated, so readers stop trusting the writer", correct: true, feedback: "Yes. Believable evidence persuades; wild claims undermine you." },
          { text: "Statistics aren't allowed", feedback: "They are, if credible." },
          { text: "It's too short", feedback: "The issue is credibility." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a persuasive paragraph arguing that schools should have more outdoor lessons.",
      steps: [
        "Topic sentence stating the reason: outdoor lessons improve learning.",
        "Evidence: an example or fact (students remember hands-on experiences).",
        "Techniques with purpose: a rhetorical question and inclusive \"we\".",
        "Link back to the argument.",
      ],
      answer: "Outdoor lessons make learning stick. When students measure a real river or plant real seeds, they remember the science far longer than any textbook diagram. Why, then, do we keep thirty students indoors on a sunny afternoon? If we want curious, engaged learners, we must take them outside.",
    },
    {
      type: "explain-it",
      id: "persuasive-techniques.teach",
      prompt: "Teach it: what makes persuasive writing convincing, beyond using techniques?",
      modelAnswer:
        "It needs a clear position and strong, believable reasons, each supported by evidence such as facts, examples or expert views. It should acknowledge and answer the opposing view (a counter-argument) and end with a call to action. Techniques like rhetorical questions and emotive language then add force, but only when used with a clear purpose, not piled up.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "persuasive-techniques.exam-sort",
          question: "What job does each sentence do in a persuasive speech?",
          columns: ["States the view", "Evidence", "Counter-argument", "Call to action"],
          rows: [
            { label: "Our town needs a youth centre.", answer: [0] },
            { label: "Last year, 200 teenagers signed a petition asking for one.", answer: [1] },
            { label: "Some say it's too expensive, but it would cost less than one new roundabout.", answer: [2] },
            { label: "Write to your councillor today.", answer: [3] },
          ],
          explanation: "A full persuasive structure.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "persuasive-techniques.exam-tap",
          question: "Tap the word that makes the audience feel included.",
          text: "[Together], we can make this school greener.",
          explanation: "Together (and we) creates a sense of shared purpose.",
        },
        {
          format: "writing",
          kind: "written",
          id: "persuasive-techniques.exam-write",
          question: "Write a persuasive paragraph (5–6 sentences) arguing that young people should vote at 16. Include a reason with evidence, a counter-argument and a call to action. [5]",
          modelAnswer: "States a clear position.\nGives a reason supported by evidence or an example.\nRaises and answers a counter-argument.\nUses one or two persuasive techniques with purpose.\nEnds with a call to action.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Counter-argument", meaning: "Raising an opposing view and answering it." }],
      points: [
        "Structure: view → reasons + evidence → counter-argument → call to action.",
        "Techniques with purpose: direct address, inclusive we, rhetorical question, emotive language, rule of three, facts.",
        "Credibility matters: avoid wild exaggeration.",
      ],
      mistakes: ["Don't pile up techniques without reasons.", "Don't ignore the other side."],
      examTips: ["At IGCSE, directed writing rewards developed arguments that use and evaluate ideas, not just techniques."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "persuasive-techniques.p-call",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Sign the petition today!\" is a:",
      "options": [
        {
          "text": "Simile",
          "feedback": "No."
        },
        {
          "text": "Statistic",
          "feedback": "No."
        },
        {
          "text": "Call to action",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Counter-argument",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "persuasive-techniques.p-counter",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why include a counter-argument?",
      "options": [
        {
          "text": "Because it's the conclusion",
          "feedback": "No."
        },
        {
          "text": "To fill space",
          "feedback": "No."
        },
        {
          "text": "To agree with the other side",
          "feedback": "You answer it."
        },
        {
          "text": "To show you've considered other views and make your case stronger",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "persuasive-techniques.p-credible",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which claim is most persuasive?",
      "options": [
        {
          "text": "Literally everyone wants a longer break.",
          "feedback": "Exaggerated."
        },
        {
          "text": "I think it'd be nice.",
          "feedback": "Weak."
        },
        {
          "text": "Breaks are good.",
          "feedback": "Vague."
        },
        {
          "text": "A survey of 300 students found 70% wanted a longer break.",
          "correct": true,
          "feedback": "Yes: specific and credible."
        }
      ]
    },
    {
      "id": "persuasive-techniques.p-tap-inclusive",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the inclusive word.",
      "text": "If [we] act now, our town will thank us.",
      "explanation": "We includes the reader.",
      "form": "tap"
    },
    {
      "id": "persuasive-techniques.p-tap-rhetorical",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the first word of the rhetorical question.",
      "text": "Our parks are vanishing. [Do] we really want concrete everywhere?",
      "explanation": "A rhetorical question.",
      "form": "tap"
    },
    {
      "id": "persuasive-techniques.p-sort-structure",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which part of a persuasive piece?",
      "columns": [
        "Position",
        "Evidence",
        "Call to action"
      ],
      "rows": [
        {
          "label": "We need more bike lanes.",
          "answer": [
            0
          ]
        },
        {
          "label": "Cycling injuries fell 30% where lanes were built.",
          "answer": [
            1
          ]
        },
        {
          "label": "Email the council today.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Structure.",
      "form": "table"
    },
    {
      "id": "persuasive-techniques.p-fix-counter",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Complete the counter-argument with *However*: \"Some say it's too expensive. ___, it would save money in the long run.\"",
      "fields": [
        {
          "answers": [
            "Some say it's too expensive. However, it would save money in the long run."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "However, + comma.",
      "form": "fix"
    },
    {
      "id": "persuasive-techniques.p-fix-term",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the term for answering the other side's argument in a debate.",
      "fields": [
        {
          "answers": [
            "rebuttal"
          ],
          "format": "text"
        }
      ],
      "explanation": "A rebuttal.",
      "form": "fix"
    },
    {
      "id": "persuasive-techniques.p-short-ingredients",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name two things persuasive writing needs besides techniques. [2]",
      "modelAnswer": "Strong reasons supported by evidence.\nA counter-argument (or a clear position and a call to action).",
      "form": "short"
    },
    {
      "id": "persuasive-techniques.p-short-why-counter",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why acknowledging the other side can make persuasion more effective. [3]",
      "modelAnswer": "It shows the writer has considered other views, which makes them seem fair and reasonable.\nAnswering the objection removes a reason for the reader to disagree.\nThis makes the reader more likely to trust and accept the writer's case.",
      "form": "short"
    },
    {
      "id": "persuasive-techniques.p-write-para",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a persuasive paragraph (4 sentences) arguing for a school vegetable garden, with a call to action. [3]",
      "modelAnswer": "States a clear position.\nGives a reason with evidence or an example.\nEnds with a call to action.",
      "form": "writing"
    },
    {
      "id": "persuasive-techniques.p-write-speech",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short persuasive speech opening (6 sentences) to your class about reducing food waste. Use a rhetorical question, a statistic, inclusive language, a counter-argument and a call to action. [5]",
      "modelAnswer": "Uses a rhetorical question effectively.\nUses a credible statistic or fact.\nUses inclusive language (we, us, together).\nRaises and answers a counter-argument.\nEnds with a clear call to action.",
      "form": "writing"
    },
    {
      "id": "persuasive-techniques.p-st-appeal",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the appeal.\n\"Our library is closing. Imagine a town with no books! We must stop this. Sign the petition today.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "persuasive-techniques.p-st-appeal-1",
          "question": "Which technique?",
          "columns": [
            "Emotive imagining",
            "Inclusive language",
            "Call to action"
          ],
          "rows": [
            {
              "label": "Imagine a town with no books!",
              "answer": [
                0
              ]
            },
            {
              "label": "We must stop this.",
              "answer": [
                1
              ]
            },
            {
              "label": "Sign the petition today.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Techniques.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "persuasive-techniques.p-st-appeal-2",
          "question": "What's missing to make it more convincing?",
          "options": [
            {
              "text": "More exclamation marks",
              "feedback": "No."
            },
            {
              "text": "A story about a dragon",
              "feedback": "No."
            },
            {
              "text": "Nothing",
              "feedback": "It needs evidence."
            },
            {
              "text": "Evidence (facts or figures) about the library's value",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "persuasive-techniques.p-st-appeal-3",
          "question": "Write one sentence of evidence that would strengthen it.",
          "modelAnswer": "A specific, credible fact, e.g. \"Over 500 children use the library's homework club each month.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "persuasive-techniques.p-st-speech",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the speech extract.\n\"Everyone agrees school is boring. 100% of students hate Mondays. Anyone who disagrees is lying. So let's cancel Mondays!\"",
      "parts": [
        {
          "kind": "grid",
          "id": "persuasive-techniques.p-st-speech-1",
          "question": "Credible or not?",
          "columns": [
            "Credible",
            "Not credible"
          ],
          "rows": [
            {
              "label": "Everyone agrees school is boring.",
              "answer": [
                1
              ]
            },
            {
              "label": "100% of students hate Mondays.",
              "answer": [
                1
              ]
            },
            {
              "label": "Anyone who disagrees is lying.",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Exaggeration undermines trust.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "persuasive-techniques.p-st-speech-2",
          "question": "What effect do these claims have on a sensible audience?",
          "options": [
            {
              "text": "They're statistics",
              "feedback": "Made-up figures aren't credible."
            },
            {
              "text": "They add balance",
              "feedback": "No."
            },
            {
              "text": "They persuade everyone",
              "feedback": "No."
            },
            {
              "text": "They make the speaker seem unreliable",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "persuasive-techniques.p-st-speech-3",
          "question": "Rewrite the opening two sentences to be credible and persuasive.",
          "modelAnswer": "Replaces absolute claims with believable, specific ones (e.g. a survey).\nKeeps a persuasive tone without insulting those who disagree.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
