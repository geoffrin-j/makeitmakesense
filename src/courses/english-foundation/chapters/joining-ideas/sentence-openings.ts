import type { Topic } from "../../schema";

export const sentenceOpenings: Topic = {
  id: "sentence-openings",
  title: "Varying sentence openings",
  summary: "Stop starting every sentence with \"I\" or \"The\": openings with adverbs, prepositional phrases, -ing and -ed clauses and subordinate clauses, without leaving a dangling modifier.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"I woke up. I got dressed. I ate breakfast. I ran for the bus. I missed it.\""],
      question: {
        kind: "mcq",
        id: "sentence-openings.hook",
        question: "What makes this dull to read?",
        options: [
          { text: "Every sentence starts the same way and has the same shape", correct: true, feedback: "Yes. The rhythm never changes, so the reader switches off. Varying openings fixes that." },
          { text: "The sentences are too long", feedback: "They're actually very short. The problem is that they're all the same." },
          { text: "It's in the past tense", feedback: "The past tense is fine for a story." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Sentence openings",
      statement: "Varying how sentences begin (with an adverb, a phrase, a subordinate clause or an -ing/-ed clause) changes the rhythm and lets you put the important information first.",
    },
    {
      type: "chat",
      messages: [
        "Five openings to try:\n**Adverb:** \"**Slowly**, the door creaked open.\"\n**Prepositional phrase:** \"**At the end of the corridor**, a light flickered.\"\n**Subordinate clause:** \"**As soon as I saw it**, I froze.\"\n**-ing clause:** \"**Holding my breath**, I stepped forward.\"\n**-ed clause:** \"**Exhausted by the climb**, we sat down.\"",
        "Most of these take a comma after the opening, before the main clause.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sentence-openings.which",
        question: "Rewrite \"I stepped forward, holding my breath.\" starting with an -ing clause.",
        options: [
          { text: "Holding my breath, I stepped forward.", correct: true, feedback: "Yes. The -ing clause opens the sentence, then a comma, then the main clause." },
          { text: "Holding my breath I stepped forward", feedback: "Close: it needs a comma after the opening clause and a full stop." },
          { text: "I holding my breath stepped forward.", feedback: "That breaks the grammar. Move the whole -ing clause to the front." },
          { text: "Stepped forward, holding my breath.", feedback: "The subject (I) has gone, so it's a fragment." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["\"Walking home from school, the rain started to pour.\""],
      question: {
        kind: "mcq",
        id: "sentence-openings.dangling",
        question: "What's the problem?",
        options: [
          { text: "It says the rain was walking home", correct: true, feedback: "Yes. An opening -ing clause describes the subject that comes next: here, the rain. Fix: \"Walking home from school, I got caught in the rain.\"" },
          { text: "Nothing: the meaning is obvious", feedback: "We can guess, but grammatically the rain is doing the walking. This is a dangling modifier." },
          { text: "The comma is in the wrong place", feedback: "The comma is fine; the subject after it is wrong." },
        ],
      },
      after: ["After an -ing or -ed opening, check the very next noun or pronoun is the one doing it."],
    },
    {
      type: "worked",
      problem: "Revise for variety: \"I woke up. I got dressed. I ran for the bus. I missed it.\"",
      steps: [
        "Combine the first two with a time opening: \"As soon as I woke up, I got dressed.\"",
        "Use an -ing opening for the run (checking that I comes next): \"Racing out of the door, I sprinted for the bus.\"",
        "Keep the last one short for impact, maybe with an adverb opening: \"Inevitably, I missed it.\"",
      ],
      answer: "As soon as I woke up, I got dressed. Racing out of the door, I sprinted for the bus. Inevitably, I missed it.",
    },
    {
      type: "explain-it",
      id: "sentence-openings.teach",
      prompt: "Teach it: what is a dangling modifier, and how do you fix one? Use an example.",
      modelAnswer:
        "A dangling modifier is an opening phrase (often -ing or -ed) that describes the wrong subject, because the noun after the comma isn't the one doing the action. In \"Running for the bus, my bag fell open\", it sounds as if the bag was running. To fix it, make the person doing the action the subject: \"Running for the bus, I felt my bag fall open.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "sentence-openings.exam-sort",
          question: "What kind of opening does each sentence use?",
          columns: ["Adverb", "Prepositional phrase", "Subordinate clause", "-ing clause"],
          rows: [
            { label: "Silently, the fox crept closer.", answer: [0] },
            { label: "Beneath the bridge, the water swirled.", answer: [1] },
            { label: "Grabbing her coat, Lena ran out.", answer: [3] },
            { label: "Although it was dark, we found the path.", answer: [2] },
          ],
          explanation: "Silently (adverb); beneath the bridge (preposition + noun); grabbing… (-ing clause); although it was dark (subordinate clause with its own subject and verb).",
        },
        {
          format: "fix",
          kind: "typed",
          id: "sentence-openings.exam-fix",
          question: "Fix the dangling modifier by putting *the dog* straight after the comma: \"Covered in mud, my mum sent the dog straight to the bath.\"",
          fields: [{ answers: ["Covered in mud, the dog was sent straight to the bath by my mum.", "Covered in mud, the dog was sent straight to the bath."], format: "sentence" }],
          explanation: "The dog was covered in mud, not my mum, so the dog must come straight after the opening: \"Covered in mud, the dog was sent straight to the bath by my mum.\"",
        },
        {
          format: "tap",
          kind: "tap",
          id: "sentence-openings.exam-tap",
          question: "Tap the noun that the opening clause wrongly describes.",
          text: "Flying over the city, the [buildings] looked tiny.",
          explanation: "The buildings weren't flying. Fix: \"Flying over the city, we thought the buildings looked tiny.\"",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Dangling modifier", meaning: "An opening phrase that describes the wrong subject (Walking home, the rain started)." }],
      points: [
        "Openings: adverb (Slowly,), prepositional phrase (At dawn,), subordinate clause (When I arrived,), -ing clause (Holding my breath,), -ed clause (Exhausted,).",
        "Usually a comma after the opening.",
        "After an -ing or -ed opening, the next noun must be the one doing it.",
        "Mix openings and sentence lengths; a short sentence after long ones adds impact.",
      ],
      mistakes: ["Don't start every sentence with I, The or Then.", "Don't let an opening phrase dangle."],
      examTips: ["Examiners reward varied sentence structures: aim for at least three different openings per paragraph of narrative."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sentence-openings.p-opening",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence starts with a prepositional phrase?",
      "options": [
        {
          "text": "Carefully, they lifted the lid.",
          "feedback": "Carefully is an adverb."
        },
        {
          "text": "Shaking, Ella read the letter.",
          "feedback": "That's an -ing opening."
        },
        {
          "text": "Under the floorboards, they found a box.",
          "correct": true,
          "feedback": "Yes. Under + the floorboards is a prepositional phrase."
        },
        {
          "text": "When they opened it, they gasped.",
          "feedback": "That's a subordinate clause."
        }
      ]
    },
    {
      "id": "sentence-openings.p-dangling",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence has a dangling modifier?",
      "options": [
        {
          "text": "Opening the fridge, I noticed a terrible smell.",
          "feedback": "Correct: I did the opening."
        },
        {
          "text": "When I opened the fridge, the smell was terrible.",
          "feedback": "Correct: the subordinate clause has its own subject (I)."
        },
        {
          "text": "The smell was terrible when I opened the fridge.",
          "feedback": "Correct: the clauses each have their own subject."
        },
        {
          "text": "Opening the fridge, the smell was terrible.",
          "correct": true,
          "feedback": "Yes. The smell didn't open the fridge. Fix: \"Opening the fridge, I noticed a terrible smell.\""
        }
      ]
    },
    {
      "id": "sentence-openings.p-tap-dangling",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the noun that the opening phrase wrongly describes.",
      "text": "Barking loudly, the [postman] was chased by the dog.",
      "explanation": "The postman wasn't barking. Fix: \"Barking loudly, the dog chased the postman.\"",
      "form": "tap"
    },
    {
      "id": "sentence-openings.p-sort-openings",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What kind of opening is it?",
      "columns": [
        "Adverb",
        "Prepositional phrase",
        "-ing clause",
        "-ed clause"
      ],
      "rows": [
        {
          "label": "Frightened by the noise, the horse bolted.",
          "answer": [
            3
          ]
        },
        {
          "label": "Without warning, the ice cracked.",
          "answer": [
            1
          ]
        },
        {
          "label": "Reluctantly, she agreed.",
          "answer": [
            0
          ]
        },
        {
          "label": "Clutching the map, he set off.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Frightened… (-ed clause), without warning (preposition + noun), reluctantly (adverb), clutching… (-ing clause).",
      "form": "table"
    },
    {
      "id": "sentence-openings.p-fix-dangling",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Fix the dangling modifier by putting *the climbers* straight after the comma: \"Tired and cold, the mountain hut was a welcome sight.\"",
      "fields": [
        {
          "answers": [
            "Tired and cold, the climbers were glad to see the mountain hut."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "Tired and cold, the climbers saw the mountain hut with relief."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The hut wasn't tired and cold: \"Tired and cold, the climbers were glad to see the mountain hut.\"",
      "form": "fix"
    },
    {
      "id": "sentence-openings.p-write-varied",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a paragraph (5–6 sentences) describing the moment before a race starts. Begin each sentence differently, using at least four types of opening, and avoid dangling modifiers. [5]",
      "modelAnswer": "Describes the moment before a race, building tension.\nUses at least four different types of opening (adverb, prepositional phrase, subordinate clause, -ing/-ed clause).\nEach opening is followed by a comma where needed.\nNo dangling modifiers: each opening describes the subject that follows.\nVaries sentence length for effect.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
