import type { Topic } from "../../schema";

export const howTheLabWorks: Topic = {
  id: "how-the-lab-works",
  title: "How the Lab works",
  summary: "Seventeen phases, each ending in a checkpoint. Read the method, try it, then practise against the clock.",
  minutes: 6,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What this course trains",
          text: "Most students preparing for science and aptitude exams collect more formulas and still freeze when a question looks unfamiliar. The Lab trains what actually helps: **fast, reliable arithmetic and algebra**, **reasoning with patterns, words and data**, and the quieter skills of **reading a question exactly**, **checking your own work** and **knowing what to do when stuck**.\nThese skills are layers: each one needs the one below it. So the course is built as **17 phases**, each resting on the ones before."
        },
        {
          heading: "How each topic works",
          text: "Take this topic on compensation as the example.\n1. **Read** the explanation, the method and the tips. *For example:* you read that 563 + 299 is easier as 563 + 300, then take 1 off.\n2. **Study** the worked examples, which show the thinking. *For example:* 2486 + 1997 → 2486 + 2000 = 4486 → 4486 − 3 = 4483, with the reason for each step.\n3. **Try** three questions; each explains itself. *For example:* you type 945 for 648 + 297 and see the route 648 + 300 − 3.\n4. **Practise against the clock.** *For example:* a drill of sums like 457 + 298, then a timed set of 10 sums in 90 seconds.\nEach phase ends with a **checkpoint**. *For example:* Phase 1's is 14 mixed mental-maths questions in 7 minutes, pass mark 11."
        },
        {
          heading: "Checkpoints and flags",
          text: "- **You move on when you pass the checkpoint, however long it takes.** *For example:* Asha passes Phase 1 in five days; Ravi needs three weeks. Both are doing it right.\n- **The pass mark is below 100% on purpose.** *For example:* Phase 1's timed checkpoint passes at 11 out of 14, so a couple of slips don't hold you back.\n- **Close but not quite? Move on, but flag the phase.** *For example:* you score 10 out of 14. Start Phase 2, and redo the Phase 1 timed set once a week until you pass it comfortably. A shaky early phase quietly resurfaces later.\n- **Slower is not behind.** Never compare your pace with anyone else's.",
          tone: "tip"
        },
        {
          heading: "Pacing",
          text: "- **One or two topics per session of 20–30 minutes.** *For example:* Monday after school, read \"Compensation\" and do its drill; Wednesday, \"Multiplication shortcuts\". A phase is about a week of short sessions like this.\n- **Core first, Stretch if there's time.** *For example:* on a tired evening, do only the Core practice questions, and leave the Stretch ones for the weekend.\n- **If a worked example doesn't click, try the questions first, then reread it.** *For example:* the 19² bridge may look odd until you've tried 21² yourself; then the example makes sense."
        },
        {
          heading: "Before you start",
          text: "Check that you can already do these (slowly is fine):\n- **Add, subtract, multiply and divide whole numbers.** *For example:* 156 ÷ 12 = 13, or 47 × 6 = 282, on paper.\n- **Say what a fraction and a percentage mean.** *For example:* 3/4 of a pizza is 3 of its 4 equal slices; 50% off means half the price.\n- **Follow a word problem with several steps**, even if you can't solve it yet. *For example:* \"A pen costs ₹12 and a notebook ₹30. How much for 3 pens and 2 notebooks?\"\n- **Focus on one problem for 10–15 minutes.**\nIf two or more of these feel shaky, build them with your school work first, then come back.",
          tone: "mistake"
        },
        {
          heading: "The Curiosity Track",
          text: "Alongside every phase, with no checkpoint: every week or two, chase one question you genuinely wonder about, such as *why does dividing by a fraction mean flipping it?*, using only what you already know. Write down the question, the path you took (dead ends too) and what you found. \"I got this far and couldn't go further\" is real progress.",
          tone: "tip"
        }
      ]
    },
    {
      type: "part",
      title: "Try it",
      intro: "3 questions on this method. Each one explains itself after you answer."
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "how-the-lab-works.close",
        question: "You score just under the pass mark on a checkpoint. What should you do?",
        options: [
          {
            text: "Move on, flag the phase, and revisit it weekly until it's solid",
            correct: true,
            feedback: "Yes. Close is allowed through, but the phase stays on your list."
          },
          {
            text: "Stop until you score 100%",
            feedback: "The pass mark is below 100% on purpose."
          },
          {
            text: "Move on and forget it",
            feedback: "A weak phase resurfaces later. Flag it."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "how-the-lab-works.core",
        question: "Which practice questions does the checkpoint test?",
        options: [
          {
            text: "Core",
            correct: true,
            feedback: "Yes. Stretch questions are optional extra practice."
          },
          {
            text: "Stretch",
            feedback: "Stretch is extra; the checkpoint tests Core."
          },
          {
            text: "Questions from later phases",
            feedback: "A checkpoint tests its own phase."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "how-the-lab-works.pace",
        question: "A friend who started with you is two phases ahead. What does that mean for you?",
        options: [
          {
            text: "Nothing: you're on track if you're passing checkpoints and improving",
            correct: true,
            feedback: "Right. There's no calendar here."
          },
          {
            text: "Skip a phase to catch up",
            feedback: "Skipping leaves a gap that later phases expose."
          },
          {
            text: "This course isn't for you",
            feedback: "Slower is not behind."
          }
        ]
      }
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Checkpoint",
          meaning: "The test at the end of a phase. Pass it to move on."
        },
        {
          term: "Flagged phase",
          meaning: "Passed narrowly; revisit weekly until solid."
        }
      ],
      points: [
        "Read → worked examples → try → drill → timed set.",
        "20–30 minute sessions; Core first, Stretch if there's time.",
        "Curiosity Track: one question every week or two, written up."
      ]
    }
  ],
};
