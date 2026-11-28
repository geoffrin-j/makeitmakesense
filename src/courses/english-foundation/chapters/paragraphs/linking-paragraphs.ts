import type { Topic } from "../../schema";

export const linkingParagraphs: Topic = {
  id: "linking-paragraphs",
  title: "Linking paragraphs",
  summary: "Making paragraphs flow: linking words at the start, echoing an idea from the paragraph before, and openings and endings that hold a whole piece together.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Two openings for an essay's second paragraph:\n(a) \"Phones are expensive.\"\n(b) \"As well as distracting students, phones are expensive.\""],
      question: {
        kind: "mcq",
        id: "linking-paragraphs.hook",
        question: "Which connects better to a first paragraph about distraction?",
        options: [
          { text: "(b)", correct: true, feedback: "Yes. It glances back at the last point (distraction) and moves forward to the new one (cost)." },
          { text: "(a)", feedback: "It's clear, but it jumps in with no link to what came before." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Cohesion",
      statement: "Cohesion is how well a piece of writing holds together. Paragraphs are linked by connectives, by referring back to the previous idea, and by repeating key words or using synonyms.",
    },
    {
      type: "chat",
      messages: [
        "**Linking words** at the start of a paragraph show the relationship: Furthermore, In addition (adding); However, On the other hand (contrasting); As a result, Therefore (cause); Finally, In conclusion (ending).",
        "**Backward-and-forward sentences** echo the last paragraph and introduce the new one: \"**Despite** these benefits, there are serious risks.\"",
        "**Repeating key words** or using synonyms keeps the thread: if paragraph one is about *pollution*, paragraph two can mention *the dirty air* or *these emissions*.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "linking-paragraphs.which",
        question: "Paragraph 2 gave reasons for a longer lunch break. Paragraph 3 gives the arguments against. Which opening links best?",
        options: [
          { text: "On the other hand, a longer break would make the school day end later.", correct: true, feedback: "Yes. On the other hand signals the turn to the opposite view." },
          { text: "Furthermore, a longer break would make the school day end later.", feedback: "Furthermore adds a similar point; this is a contrasting one." },
          { text: "In conclusion, the day would end later.", feedback: "That signals the end of the essay." },
          { text: "Lunch is a meal.", feedback: "No link and no clear point." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In **stories**, paragraphs link through time and place words (Later, Meanwhile, Outside), and through a thread of events: something at the end of one paragraph leads into the next.",
        "A strong **ending** often circles back to the opening: if an article opens with a scene of a flooded street, ending with that street dry again feels complete.",
      ],
    },
    {
      type: "trap",
      messages: ["A student starts every paragraph with \"Also,\"."],
      question: {
        kind: "mcq",
        id: "linking-paragraphs.also",
        question: "What's the problem?",
        options: [
          { text: "The links are repetitive and don't show different relationships", correct: true, feedback: "Yes. Vary the connectives so each one shows how ideas really connect: adding, contrasting, cause, time." },
          { text: "Also can never start a paragraph", feedback: "It can, but using it every time is weak." },
          { text: "None: repetition is clear", feedback: "It's clear but monotonous, and it hides contrasts and conclusions." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a linking opening for paragraph 3. Paragraph 2: zoos protect endangered species. Paragraph 3: animals in zoos may suffer from small enclosures.",
      steps: [
        "Look back: name the previous idea briefly (protecting endangered species).",
        "Signal the turn: this is a contrasting point, so use despite, however or although.",
        "Look forward: state the new point clearly.",
      ],
      answer: "Although zoos help to protect endangered species, many animals suffer in enclosures that are far too small.",
    },
    {
      type: "explain-it",
      id: "linking-paragraphs.teach",
      prompt: "Teach it: describe two ways to link paragraphs so a piece of writing flows.",
      modelAnswer:
        "One way is to start a paragraph with a connective that shows how it relates to the last one, such as However for a contrast or Furthermore for an extra point. Another is to write a backward-and-forward sentence that refers briefly to the previous paragraph's idea and then introduces the new one: \"Despite these benefits, there are serious risks.\" Repeating key words or synonyms also keeps the thread.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "linking-paragraphs.exam-sort",
          question: "What relationship does each paragraph opening show?",
          columns: ["Adding", "Contrasting", "Cause or result", "Concluding"],
          rows: [
            { label: "Furthermore, …", answer: [0] },
            { label: "On the other hand, …", answer: [1] },
            { label: "As a result, …", answer: [2] },
            { label: "To sum up, …", answer: [3] },
          ],
          explanation: "Each connective tells the reader how the new paragraph relates to the last.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "linking-paragraphs.exam-best",
          question: "Which is a backward-and-forward sentence?",
          options: [
            { text: "Despite the high cost, the new bridge has transformed the town.", correct: true, feedback: "Yes. It refers back (the high cost) and moves forward (the benefits)." },
            { text: "The bridge was expensive.", feedback: "That only states one point." },
            { text: "Bridges are made of steel.", feedback: "No link to earlier ideas." },
            { text: "In this essay I will talk about bridges.", feedback: "An announcement, not a link." },
          ],
        },
        {
          format: "fix",
          kind: "typed",
          id: "linking-paragraphs.exam-fix",
          question: "Replace *Also* with a connective that shows contrast: \"Also, some people think the plan is too expensive.\"",
          fields: [{ answers: ["However, some people think the plan is too expensive.", "On the other hand, some people think the plan is too expensive.", "Nevertheless, some people think the plan is too expensive."], format: "sentence" }],
          explanation: "However, On the other hand or Nevertheless signal a contrasting view.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Cohesion", meaning: "How well writing holds together: links between sentences and paragraphs." }],
      points: [
        "Adding: Furthermore, In addition, Moreover. Contrasting: However, On the other hand, Nevertheless.",
        "Cause/result: As a result, Therefore, Consequently. Ending: Finally, In conclusion, To sum up.",
        "Backward-and-forward sentence: Despite these benefits, there are risks.",
        "Repeat key words or use synonyms to keep the thread.",
        "Stories: time and place links (Later, Meanwhile, Outside).",
      ],
      mistakes: ["Don't start every paragraph with the same connective.", "Don't jump to a new point with no link."],
      examTips: ["Ending by echoing your opening makes writing feel complete and controlled."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "linking-paragraphs.p-contrast",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Paragraph 2 praised a new park. Paragraph 3 describes its problems. Which opening links best?",
      "options": [
        {
          "text": "However, the park also has some serious problems.",
          "correct": true,
          "feedback": "Yes. However signals the turn to problems."
        },
        {
          "text": "In conclusion, parks exist.",
          "feedback": "That ends the piece and makes no point."
        },
        {
          "text": "Furthermore, the park is great.",
          "feedback": "That adds more praise, not problems."
        },
        {
          "text": "The park has problems.",
          "feedback": "Clear, but with no link to the praise before."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-back-forward",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a backward-and-forward linking sentence?",
      "options": [
        {
          "text": "Firstly, I will explain.",
          "feedback": "An announcement, not a link."
        },
        {
          "text": "While the cost is high, the benefits are greater.",
          "correct": true,
          "feedback": "Yes. It refers back (the cost) and moves forward (the benefits)."
        },
        {
          "text": "Costs exist.",
          "feedback": "No link and no point."
        },
        {
          "text": "The benefits are great.",
          "feedback": "Only forward: no link back."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-tap-link",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the connective that shows the wrong relationship between the paragraphs.",
      "text": "…so the new rule has clear benefits. [Furthermore], many students strongly oppose it.",
      "explanation": "Opposition is a contrast with benefits: However or On the other hand fits.",
      "form": "tap"
    },
    {
      "id": "linking-paragraphs.p-sort-links",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What relationship does each linking word show?",
      "columns": [
        "Adding",
        "Contrasting",
        "Result",
        "Concluding"
      ],
      "rows": [
        {
          "label": "Moreover",
          "answer": [
            0
          ]
        },
        {
          "label": "Nevertheless",
          "answer": [
            1
          ]
        },
        {
          "label": "Consequently",
          "answer": [
            2
          ]
        },
        {
          "label": "Overall",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Moreover adds, nevertheless contrasts, consequently shows a result, overall sums up.",
      "form": "table"
    },
    {
      "id": "linking-paragraphs.p-fix-also",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Replace *Also* with a contrasting connective: \"Also, the trip was very expensive.\"",
      "fields": [
        {
          "answers": [
            "However, the trip was very expensive.",
            "On the other hand, the trip was very expensive.",
            "Nevertheless, the trip was very expensive."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "However / On the other hand / Nevertheless signal a contrast.",
      "form": "fix"
    },
    {
      "id": "linking-paragraphs.p-fix-linking",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write the backward-and-forward opening by completing it: \"Despite ___, the plan is worth it.\" Use the words *the high cost*.",
      "fields": [
        {
          "answers": [
            "Despite the high cost, the plan is worth it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Despite the high cost, the plan is worth it.",
      "form": "fix"
    },
    {
      "id": "linking-paragraphs.p-short-cohesion",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe three ways to link paragraphs so a piece flows. [3]",
      "modelAnswer": "Start a paragraph with a connective showing the relationship (e.g. However, Furthermore).\nUse a backward-and-forward sentence that refers to the last idea and introduces the new one.\nRepeat key words or use synonyms to keep the thread (or echo the opening in the ending).",
      "form": "short"
    },
    {
      "id": "linking-paragraphs.p-write-argue",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write three linked paragraphs (an opening, a point for, and a point against) on whether homework should be banned. Link each paragraph to the last. [5]",
      "modelAnswer": "Writes an opening paragraph introducing the issue.\nWrites a paragraph for, with a clear topic sentence.\nWrites a paragraph against, opening with a contrasting link (e.g. However).\nUses varied connectives or backward-and-forward sentences to link paragraphs.\nParagraphs are each focused on one idea.",
      "form": "writing"
    },
    {
      "id": "linking-paragraphs.p-st-essay",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the essay plan.\n\"Paragraph 1: introduce the question of a four-day school week. Paragraph 2: students would be less tired. Paragraph 3: parents would struggle with childcare. Paragraph 4: conclusion.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "linking-paragraphs.p-st-essay-1",
          "question": "Which connective best opens paragraph 3?",
          "options": [
            {
              "text": "On the other hand",
              "correct": true,
              "feedback": "Yes. It turns from a benefit to a problem."
            },
            {
              "text": "Firstly",
              "feedback": "It isn't the first point."
            },
            {
              "text": "Furthermore",
              "feedback": "That adds another benefit."
            },
            {
              "text": "For example",
              "feedback": "It isn't an example of being less tired."
            }
          ]
        },
        {
          "kind": "written",
          "id": "linking-paragraphs.p-st-essay-2",
          "question": "Write a backward-and-forward sentence to open paragraph 3.",
          "modelAnswer": "A sentence that refers back to the benefit (less tired students) and forward to the problem (childcare).\nFor example: \"Although students would be less tired, parents would struggle to find childcare.\"",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "linking-paragraphs.p-st-essay-3",
          "question": "Suggest how the conclusion could echo the opening.",
          "modelAnswer": "Return to the question raised in the introduction (a four-day week).\nGive a final answer or judgement on it, so the essay feels complete.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
