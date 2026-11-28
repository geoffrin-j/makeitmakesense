import type { Topic } from "../../schema";

export const persuasiveSpeaking: Topic = {
  id: "persuasive-speaking",
  title: "Persuasive speaking",
  summary: "Crafting and delivering a complete persuasive speech at IGCSE level: knowing the audience, a compelling structure (hook, problem, solution, rebuttal, call to action), combined rhetorical appeals and devices, and confident delivery.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Two speeches argue for a school recycling scheme. One lists reasons. The other opens with a bin bag tipped onto the stage: \"This is what our school throws away in one hour.\""],
      question: {
        kind: "mcq",
        id: "persuasive-speaking.hook",
        question: "Why is the second opening so powerful?",
        options: [
          { text: "It's a vivid, concrete hook that makes the problem impossible to ignore", correct: true, feedback: "Yes. Persuasion starts by making the audience care." },
          { text: "It's messy", feedback: "The impact, not the mess, is the point." },
          { text: "It avoids facts", feedback: "It makes a fact visible." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**A persuasive structure:** **hook** (story, image, question, shocking fact) → **problem** (why it matters) → **solution** (your proposal) → **rebuttal** (answer the main objection) → **call to action** (exactly what to do).",
        "**Combine appeals:** emotion (the story), logic (evidence, costs, benefits), trust (your credibility and fairness).",
        "**Devices, chosen not scattered:** tricolon, antithesis, repetition, rhetorical questions, inclusive *we*, a memorable final line.",
      ],
    },
    {
      type: "name-it",
      term: "Persuasive speech",
      statement: "A persuasive speech moves an audience to think or act. It needs a clear structure (hook, problem, solution, rebuttal, call to action), a balance of emotional, logical and ethical appeals, rhetorical devices placed where they matter most, and confident, varied delivery tuned to the audience.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "persuasive-speaking.cta",
        question: "Which is the strongest call to action?",
        options: [
          { text: "\"Sign up at the library desk before Friday and bring one friend.\"", correct: true, feedback: "Yes. Specific, achievable and time-bound." },
          { text: "\"Please think about it.\"", feedback: "Too vague." },
          { text: "\"Recycling is good.\"", feedback: "Not a call to action." },
          { text: "\"Thank you.\"", feedback: "Polite, but no action." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**The rebuttal** shows confidence: *Some of you are thinking: who has time for this? Here's the answer: it takes ten seconds a day.*",
        "**Final line:** echo the hook or end with a tricolon. The last sentence is what the audience carries out of the room.",
      ],
    },
    {
      type: "trap",
      messages: ["A speech packs a rhetorical question, a tricolon and a statistic into every sentence."],
      question: {
        kind: "mcq",
        id: "persuasive-speaking.overload",
        question: "What's the likely effect?",
        options: [
          { text: "It sounds artificial and exhausting; devices work best at key moments", correct: true, feedback: "Yes. Restraint makes rhetoric land." },
          { text: "Maximum persuasion", feedback: "Overload has the opposite effect." },
          { text: "No effect", feedback: "It weakens the speech." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Outline a two-minute speech to parents persuading them to support a walking bus to school.",
      steps: [
        "Hook: \"Picture the school gate at 8.30: forty cars, one tiny pavement, and your child.\"",
        "Problem and solution: traffic danger and inactivity → a supervised walking bus.",
        "Rebuttal (time, weather) → call to action (sign up a family by Friday) → final line echoing the hook.",
      ],
      answer: "Hook with the traffic image; problem (danger, inactivity); solution (a supervised walking bus); rebuttal (it takes no longer than driving and runs in all weather with ponchos); call to action (sign up by Friday); final line: \"Forty fewer cars. One safer gate. Your child, walking with friends.\"",
    },
    {
      type: "explain-it",
      id: "persuasive-speaking.teach",
      prompt: "Teach it: what makes a persuasive speech succeed?",
      modelAnswer:
        "It starts with a hook that makes the audience care, then sets out the problem, proposes a solution, answers the main objection and ends with a specific call to action. It balances emotional, logical and trust appeals, uses rhetorical devices at key moments rather than everywhere, and closes with a memorable line, often echoing the opening. Confident, varied delivery tuned to the audience brings it to life.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "persuasive-speaking.exam-sort",
          question: "Which part of the speech is each line?",
          columns: ["Hook", "Rebuttal", "Call to action"],
          rows: [
            { label: "\"You might say it's too expensive. In fact, it pays for itself in a year.\"", answer: [1] },
            { label: "\"Imagine waking up to silence where the birds used to sing.\"", answer: [0] },
            { label: "\"Write to the council this week. The form is on the school website.\"", answer: [2] },
          ],
          explanation: "Structure of a persuasive speech.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "persuasive-speaking.exam-tap",
          question: "Tap the antithesis.",
          text: "This is not about blame; [it is about change].",
          explanation: "Not about blame / about change: balanced opposites.",
        },
        {
          format: "writing",
          kind: "written",
          id: "persuasive-speaking.exam-write",
          question: "Write the opening and closing (3 sentences each) of a speech persuading your year group to join a tree-planting day. [5]",
          modelAnswer: "The opening has a vivid, engaging hook.\nThe opening establishes why the issue matters.\nThe closing includes a specific call to action.\nThe closing ends with a memorable line (e.g. echoing the hook or a tricolon).\nRhetorical devices are used purposefully and the register suits the audience."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Call to action", meaning: "A specific request for the audience to act." }],
      points: [
        "Hook → problem → solution → rebuttal → call to action.",
        "Balance emotion, logic and trust.",
        "Devices at key moments; restraint.",
        "End with a memorable final line.",
      ],
      mistakes: ["Don't end with a vague \"please think about it\"."],
      examTips: ["The IGCSE individual talk and speech-writing tasks reward this structure."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "persuasive-speaking.p-cta",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the strongest call to action?",
      "options": [
        {
          "text": "\"Thanks for listening.\"",
          "feedback": "No action."
        },
        {
          "text": "\"Think about it.\"",
          "feedback": "Vague."
        },
        {
          "text": "\"Sign up at the library desk by Friday.\"",
          "correct": true,
          "feedback": "Yes. Specific and time-bound."
        },
        {
          "text": "\"Recycling is good.\"",
          "feedback": "No action."
        }
      ]
    },
    {
      "id": "persuasive-speaking.p-tap-antithesis",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the antithesis.",
      "text": "This is not about blame; [it is about change].",
      "explanation": "Balanced opposites.",
      "form": "tap"
    },
    {
      "id": "persuasive-speaking.p-fix-cta",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make the call to action specific: \"Please help.\" (Add what and when: donate a book by Friday.)",
      "fields": [
        {
          "answers": [
            "Please donate a book by Friday.",
            "Donate a book by Friday.",
            "Please donate one book by Friday.",
            "Donate one book by Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific and time-bound.",
      "form": "fix"
    },
    {
      "id": "persuasive-speaking.p-short-structure",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Outline the five stages of a persuasive speech structure. [3]",
      "modelAnswer": "Hook, then the problem (why it matters).\nThe solution, then a rebuttal of the main objection.\nA specific call to action and a memorable final line.",
      "form": "short"
    },
    {
      "id": "persuasive-speaking.p-write-speech",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the opening and closing (3 sentences each) of a speech persuading your school to start a book club. [5]",
      "modelAnswer": "Opens with a vivid hook.\nEstablishes why it matters.\nCloses with a specific call to action.\nEnds with a memorable final line.\nUses devices purposefully, in a suitable register.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
