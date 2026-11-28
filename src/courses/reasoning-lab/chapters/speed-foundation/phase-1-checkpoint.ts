import type { Topic } from "../../schema";

export const phase1Checkpoint: Topic = {
  id: "phase-1-checkpoint",
  title: "Phase 1 checkpoint: the timed set",
  summary: "Fourteen mixed questions in seven minutes, no calculator. Pass: 11 or more.",
  minutes: 10,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Ready for Phase 2?",
          text: "This is the checkpoint as the book sets it: **14 questions, 7 minutes, no calculator**, mixed from every topic in this phase. **Pass: 11 or more right within the time.**\nThe chapter test (at the end of the phase) checks the same skills with written explanations too."
        },
        {
          heading: "If it goes badly",
          text: "- **First ask: was it the clock or the content?** *For example:* you got 8 right in 7 minutes, then redo the set untimed and get 13 right. It was the clock: practise the timed sets a few more times rather than relearning the topics.\n- **Look for a pattern in what you missed.** *For example:* if 4 of your 5 mistakes were percentages, go back to \"Building any percentage\" and its drill before trying again.\n- **Close to the pass mark? Move on, but flag the phase.** *For example:* 10 out of 14 is one short. Start Phase 2, and redo this timed set every Sunday until you pass comfortably.",
          tone: "tip"
        }
      ]
    },
    {
      type: "part",
      title: "The timed set",
      intro: "Start when you're ready. The clock runs until you finish or time is up."
    },
    {
      type: "visual",
      visual: "timed-phase1",
      caption: "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."
    },
    {
      type: "cheatsheet",
      points: [
        "14 questions, 7 minutes, pass 11.",
        "Clock or content? Try untimed first if the timer causes panic."
      ]
    }
  ],
};
