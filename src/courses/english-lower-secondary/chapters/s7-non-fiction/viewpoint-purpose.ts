import type { Topic } from "../../schema";

export const viewpointPurpose: Topic = {
  id: "viewpoint-purpose",
  title: "Viewpoint and purpose",
  summary: "Working out why a non-fiction text was written (to inform, explain, persuade, argue, advise, entertain) and what the writer thinks, from their word choices, selection of facts and tone.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["An article about a new airport describes \"thousands of new jobs\" and \"faster links to the world\", and never mentions noise or pollution."],
      question: {
        kind: "mcq",
        id: "viewpoint-purpose.hook",
        question: "What is the writer's viewpoint?",
        options: [
          { text: "They support the airport: they choose only positive points", correct: true, feedback: "Yes. What a writer includes, and leaves out, reveals their viewpoint." },
          { text: "They're against it", feedback: "All the points are positive." },
          { text: "They're completely neutral", feedback: "Leaving out the downsides isn't neutral." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Purpose** is why the text exists: to **inform** (facts), **explain** (how or why), **persuade** (make you do or believe something), **argue** (a reasoned case), **advise** (help you decide) or **entertain**. Many texts have more than one.",
        "**Viewpoint** is the writer's attitude or opinion. Find it in **word choice** (*reckless plan* vs *bold plan*), **selection** (which facts are included), **tone** (angry, enthusiastic, sarcastic) and the **ending** (what they leave you thinking).",
      ],
    },
    {
      type: "name-it",
      term: "Viewpoint and purpose",
      statement: "Purpose is why a text was written; viewpoint is the writer's attitude towards the subject. Both are revealed through word choice, the selection and order of information, tone and the techniques used, and both are shaped by the intended audience.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "viewpoint-purpose.tone",
        question: "\"Yet again, the council has decided that our parks don't matter.\" What tone and viewpoint does this show?",
        options: [
          { text: "Frustrated and critical of the council", correct: true, feedback: "Yes. Yet again suggests repeated failure; don't matter is bitter." },
          { text: "Grateful to the council", feedback: "The tone is the opposite." },
          { text: "Neutral and factual", feedback: "Yet again shows emotion." },
          { text: "Confused", feedback: "The writer seems sure of their view." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Audience shapes everything:** a leaflet for parents about online safety will sound different from one for teenagers, even with the same purpose.",
        "**Write about viewpoint like this:** *The writer is critical of… This is shown by the phrase \"…\", which suggests…*",
      ],
    },
    {
      type: "trap",
      messages: ["A student says a text's purpose is \"to give information\" because it contains facts. The text ends: \"Join the campaign today!\""],
      question: {
        kind: "mcq",
        id: "viewpoint-purpose.mixed",
        question: "What have they missed?",
        options: [
          { text: "The facts support a persuasive purpose: the call to action shows it's trying to make you act", correct: true, feedback: "Yes. Facts can serve persuasion. Look at what the text wants from you." },
          { text: "Nothing: facts mean it's informative", feedback: "Persuasive texts use facts too." },
          { text: "It's meant to entertain", feedback: "The call to action shows persuasion." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Purpose and viewpoint: \"Every year, thousands of turtles die after swallowing plastic bags. It takes seconds to say no to a bag, and a lifetime for a turtle to recover, if it survives at all.\"",
      steps: [
        "Purpose: persuade readers to stop using plastic bags.",
        "Viewpoint: strongly against plastic bags.",
        "Evidence: the statistic, emotive contrast (seconds vs a lifetime), and \"if it survives at all\".",
      ],
      answer: "The purpose is to persuade readers to refuse plastic bags. The writer is strongly against them: the contrast between \"seconds\" and \"a lifetime\" makes refusing a bag seem easy and the harm seem huge.",
    },
    {
      type: "explain-it",
      id: "viewpoint-purpose.teach",
      prompt: "Teach it: how can you work out a writer's viewpoint?",
      modelAnswer:
        "Look at the writer's word choices, because positive or negative words show their attitude. Notice which facts and examples they include and which they leave out, and the order they put them in. Listen to the tone, such as angry, enthusiastic or sarcastic, and look at the ending to see what they want you to think or do.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "viewpoint-purpose.exam-sort",
          question: "What is the main purpose of each text?",
          columns: ["Inform", "Persuade", "Advise", "Entertain"],
          rows: [
            { label: "A leaflet: \"Five ways to cope with exam stress\"", answer: [2] },
            { label: "A museum sign giving dates and facts about a fossil", answer: [0] },
            { label: "An advert: \"Don't miss out: buy now!\"", answer: [1] },
            { label: "A funny blog post about a disastrous camping trip", answer: [3] },
          ],
          explanation: "Ask what the text wants to do to its reader.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "viewpoint-purpose.exam-tap",
          question: "Tap the word that shows the writer disapproves of the plan.",
          text: "The [reckless] plan to build on the wetlands was announced yesterday.",
          explanation: "Reckless is a negative judgement.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "viewpoint-purpose.exam-short",
          question: "\"Finally, after years of waiting, our town has a library worthy of its readers.\" What is the writer's viewpoint? Give two pieces of evidence. [3]",
          modelAnswer: "The writer is pleased about or supportive of the new library.\n\"Finally, after years of waiting\" suggests relief that it has come at last.\n\"worthy of its readers\" praises the library and suggests the town deserved it.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Purpose", meaning: "Why a text was written." },
        { term: "Viewpoint", meaning: "The writer's attitude or opinion." },
        { term: "Tone", meaning: "The feeling or attitude in the writing's voice." },
      ],
      points: [
        "Purposes: inform, explain, persuade, argue, advise, entertain (often mixed).",
        "Viewpoint clues: word choice, selection, order, tone, ending.",
        "Audience shapes language and content.",
      ],
      mistakes: ["Don't assume facts mean a text is neutral."],
      examTips: ["Name the viewpoint precisely: \"critical of\", \"enthusiastic about\", \"sceptical about\"."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "viewpoint-purpose.p-purpose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A leaflet titled \"How to Stay Safe in the Sun\" mainly aims to:",
      "options": [
        {
          "text": "entertain",
          "feedback": "It isn't written for fun."
        },
        {
          "text": "advise",
          "correct": true,
          "feedback": "Yes. It gives guidance."
        },
        {
          "text": "tell a story",
          "feedback": "No narrative."
        },
        {
          "text": "argue both sides",
          "feedback": "It gives advice, not an argument."
        }
      ]
    },
    {
      "id": "viewpoint-purpose.p-tone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Once again, the bus company has let passengers down.\" What is the writer's tone?",
      "options": [
        {
          "text": "Critical and frustrated",
          "correct": true,
          "feedback": "Yes. Once again and let down show it."
        },
        {
          "text": "Neutral",
          "feedback": "It judges the company."
        },
        {
          "text": "Amused",
          "feedback": "No."
        },
        {
          "text": "Grateful",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "viewpoint-purpose.p-tap-viewpoint",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows the writer supports the new park.",
      "text": "The [wonderful] new park opens on Saturday.",
      "explanation": "Wonderful shows approval.",
      "form": "tap"
    },
    {
      "id": "viewpoint-purpose.p-fix-tone",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make the sentence sound enthusiastic by changing *finished*: \"The new library is finished.\"",
      "fields": [
        {
          "answers": [
            "The new library is finally open!",
            "The new library is open at last!",
            "The new library is finally here!",
            "At last, the new library is open!",
            "The new library is finally finished!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Words like finally and at last add enthusiasm.",
      "form": "fix"
    },
    {
      "id": "viewpoint-purpose.p-short-purpose",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A text ends: \"Sign the petition today!\" What is its purpose, and how do you know? [2]",
      "modelAnswer": "Its purpose is to persuade.\nThe command (call to action) tells the reader to do something.",
      "form": "short"
    },
    {
      "id": "viewpoint-purpose.p-short-viewpoint",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"At last, our town has a sports centre worthy of its young athletes.\" Explain the writer's viewpoint, referring to two phrases. [3]",
      "modelAnswer": "The writer strongly approves of the new sports centre.\n\"At last\" suggests relief after a long wait.\n\"worthy of its young athletes\" praises the centre and suggests the athletes deserved it.",
      "form": "short"
    },
    {
      "id": "viewpoint-purpose.p-st-letter",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the letter extract.\n\"Our village shop is closing after 50 years. Without it, elderly residents will have to travel miles for bread and milk. Please support our campaign to save it.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "viewpoint-purpose.p-st-letter-1",
          "question": "What is the main purpose?",
          "options": [
            {
              "text": "To give directions",
              "feedback": "No."
            },
            {
              "text": "To sell bread",
              "feedback": "No."
            },
            {
              "text": "To entertain",
              "feedback": "No."
            },
            {
              "text": "To persuade readers to support the campaign",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "viewpoint-purpose.p-st-letter-2",
          "question": "Tap the group the writer uses to create sympathy.",
          "text": "Without it, [elderly residents] will have to travel miles",
          "explanation": "Mentioning elderly residents makes readers feel sympathy.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "viewpoint-purpose.p-st-letter-3",
          "question": "What is the writer's viewpoint about the shop closing? [1]",
          "modelAnswer": "The writer is against it and wants the shop saved.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
