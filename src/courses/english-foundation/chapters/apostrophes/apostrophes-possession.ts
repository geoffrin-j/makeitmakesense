import type { Topic } from "../../schema";

export const apostrophesPossession: Topic = {
  id: "apostrophes-possession",
  title: "Apostrophes for possession",
  summary: "The girl's bag, the girls' bags, the children's toys, James's phone: showing who owns what, the one rule that sorts out singular and plural, and why plurals never take apostrophes on their own.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"The boys' changing room\" and \"The boy's changing room\"."],
      question: {
        kind: "mcq",
        id: "apostrophes-possession.hook",
        question: "Which one belongs to a single boy?",
        options: [
          { text: "The boy's changing room", correct: true, feedback: "Yes. One boy: boy + 's. The boys' changing room belongs to several boys." },
          { text: "The boys' changing room", feedback: "Boys' is plural: boys + an apostrophe. That room is for many boys." },
          { text: "They mean the same", feedback: "The apostrophe's position tells you how many owners there are." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Apostrophe of possession",
      statement: "An apostrophe shows that something belongs to someone. Write the owner first, then: if it doesn't end in s, add 's; if it's a plural ending in s, add just '.",
    },
    {
      type: "chat",
      messages: [
        "Step 1: write the **owner** exactly as it is. Step 2: add the apostrophe.",
        "**One owner:** add 's: the girl's bag, the dog's lead, my brother's room.\n**Plural ending in s:** add ': the girls' bags, the dogs' leads, my parents' car.\n**Plural not ending in s:** add 's: the children's toys, the women's team, the people's choice.",
      ],
    },
    {
      type: "visual",
      visual: "apostrophe-builder",
      caption: "Pick an owner and watch where the apostrophe goes. Notice that the owner is always written first.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "apostrophes-possession.children",
        question: "Toys belonging to several children:",
        options: [
          { text: "the children's toys", correct: true, feedback: "Yes. The owner is children (no s at the end), so add 's." },
          { text: "the childrens' toys", feedback: "Write the owner first: children. Childrens isn't a word." },
          { text: "the childrens toys", feedback: "Ownership needs an apostrophe: children's." },
          { text: "the children' toys", feedback: "Children doesn't end in s, so add 's." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Names and singular words ending in s:** add 's when you'd say an extra syllable: James's phone, the boss's office, Charles's idea. Writing James' is also accepted; just be consistent.",
        "**Time:** a week's holiday, two days' work, an hour's wait.",
        "**Never** use an apostrophe just to make a plural (Lesson 1.3): \"apples for sale\", not \"apple's for sale\".",
      ],
    },
    {
      type: "trap",
      messages: ["\"The teachers' meeting\" or \"the teacher's meeting\"? It's a meeting for all the staff."],
      question: {
        kind: "mcq",
        id: "apostrophes-possession.teachers",
        question: "Which is correct?",
        options: [
          { text: "the teachers' meeting", correct: true, feedback: "Yes. Many owners: teachers (plural, ending in s) + '." },
          { text: "the teacher's meeting", feedback: "That's a meeting belonging to one teacher." },
          { text: "the teachers meeting", feedback: "Possession needs an apostrophe." },
          { text: "the teacher's' meeting", feedback: "Only one apostrophe: teachers'." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Add apostrophes: \"My sisters friends borrowed the twins bikes and Jamess helmet.\" (One sister; two twins.)",
      steps: [
        "One sister: sister + 's → my sister's friends. (Friends is a plain plural: no apostrophe.)",
        "Two twins (plural in s): twins + ' → the twins' bikes.",
        "James (a name ending in s): James's helmet (or James').",
      ],
      answer: "My sister's friends borrowed the twins' bikes and James's helmet.",
    },
    {
      type: "explain-it",
      id: "apostrophes-possession.teach",
      prompt: "Teach it: explain why it's \"the women's team\" but \"the players' team\".",
      modelAnswer:
        "First write the owner as it is. Women is a plural that doesn't end in s, so you add 's: women's. Players is a plural that ends in s, so you add just an apostrophe after the s: players'. The rule depends on whether the owner word already ends in s.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "apostrophes-possession.exam-fix",
          question: "Add the apostrophes: \"The dogs bowl is next to the cats bed.\" (One dog, one cat.)",
          fields: [{ answers: ["The dog's bowl is next to the cat's bed."], format: "sentence" }],
          explanation: "One owner each: dog's, cat's.",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "apostrophes-possession.exam-tap",
          question: "Tap the two words with a wrongly placed apostrophe.",
          text: "The [mens'] changing room is next to the [girl's] showers, which are used by the whole girls' team.",
          explanation: "Men is the owner (no s), so men's. The showers are used by the whole girls' team, so they're the girls' showers (plural owners).",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "apostrophes-possession.exam-week",
          question: "Which is correct?",
          options: [
            { text: "I need two weeks' holiday.", correct: true, feedback: "Yes. Two weeks (plural in s) + ': two weeks' holiday." },
            { text: "I need two week's holiday.", feedback: "Two weeks is plural, so the apostrophe goes after the s." },
            { text: "I need two weeks holiday.", feedback: "Time expressions take an apostrophe: weeks'." },
            { text: "I need two weeks's holiday.", feedback: "A plural ending in s takes just '." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Possessive apostrophe", meaning: "Shows ownership: the girl's bag, the girls' bags." }],
      points: [
        "Write the owner first, then add the apostrophe.",
        "Doesn't end in s → add 's (the girl's, the children's, the women's).",
        "Plural ending in s → add ' (the girls', my parents').",
        "Singular names ending in s: James's (or James'). Time: a week's holiday, two days' work.",
        "Plurals on their own never take apostrophes.",
      ],
      mistakes: ["Don't write childrens' or mens': the owners are children and men.", "Don't put apostrophes in plain plurals (apple's for sale)."],
      examTips: ["Ask \"who is the owner?\" and write that word first: the apostrophe rule follows from it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "apostrophes-possession.p-one-owner",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The bike belonging to my brother:",
      "options": [
        {
          "text": "my brothers bike",
          "feedback": "Possession needs an apostrophe."
        },
        {
          "text": "my brother's bike",
          "correct": true,
          "feedback": "Yes. One owner: brother + 's."
        },
        {
          "text": "my brothers' bike",
          "feedback": "That would mean several brothers."
        },
        {
          "text": "my brother bike's",
          "feedback": "The apostrophe goes on the owner, not the thing owned."
        }
      ]
    },
    {
      "id": "apostrophes-possession.p-plural-s",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Bags belonging to several girls:",
      "options": [
        {
          "text": "the girls' bags",
          "correct": true,
          "feedback": "Yes. Plural ending in s: add just an apostrophe."
        },
        {
          "text": "the girls bag's",
          "feedback": "The apostrophe goes on the owner."
        },
        {
          "text": "the girls's bags",
          "feedback": "A plural ending in s takes just '."
        },
        {
          "text": "the girl's bags",
          "feedback": "That's one girl's bags."
        }
      ]
    },
    {
      "id": "apostrophes-possession.p-women",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "the womens' changing room",
          "feedback": "Write the owner first: women. Womens isn't a word."
        },
        {
          "text": "the women' changing room",
          "feedback": "Women doesn't end in s, so add 's."
        },
        {
          "text": "the women's changing room",
          "correct": true,
          "feedback": "Yes. Women doesn't end in s, so add 's."
        },
        {
          "text": "the womens changing room",
          "feedback": "It needs an apostrophe."
        }
      ]
    },
    {
      "id": "apostrophes-possession.p-tap-plural",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words that should NOT have an apostrophe.",
      "text": "Fresh [mango's] and [banana's] are sold at Mrs Ade's stall.",
      "explanation": "Mangoes and bananas are plain plurals. Mrs Ade's stall (her stall) is correct.",
      "form": "tap"
    },
    {
      "id": "apostrophes-possession.p-tap-owners",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrongly placed apostrophes.",
      "text": "All the [player's] boots were muddy, but the [childrens'] kit was clean.",
      "explanation": "Many players: players'. Children is the owner (no s): children's.",
      "form": "tap"
    },
    {
      "id": "apostrophes-possession.p-sort-owners",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "How many owners?",
      "columns": [
        "One",
        "More than one"
      ],
      "rows": [
        {
          "label": "the dog's bowl",
          "answer": [
            0
          ]
        },
        {
          "label": "the dogs' bowls",
          "answer": [
            1
          ]
        },
        {
          "label": "the teacher's desk",
          "answer": [
            0
          ]
        },
        {
          "label": "the teachers' lounge",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Apostrophe before s = one owner; after the plural s = more than one.",
      "form": "table"
    },
    {
      "id": "apostrophes-possession.p-fix-cat",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add the apostrophe: \"My cats name is Pepper.\" (One cat.)",
      "fields": [
        {
          "answers": [
            "My cat's name is Pepper."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One owner: cat's.",
      "form": "fix"
    },
    {
      "id": "apostrophes-possession.p-fix-children",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add the apostrophe: \"The childrens playground is closed.\"",
      "fields": [
        {
          "answers": [
            "The children's playground is closed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Children (no s) + 's.",
      "form": "fix"
    },
    {
      "id": "apostrophes-possession.p-fix-james",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Add the apostrophes: \"Jamess sister borrowed her parents car.\" (James is one person; the car belongs to both parents.)",
      "fields": [
        {
          "answers": [
            "James's sister borrowed her parents' car."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "James' sister borrowed her parents' car."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "James's (or James'); parents' (plural owners ending in s).",
      "form": "fix"
    },
    {
      "id": "apostrophes-possession.p-fix-weeks",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Add the apostrophes: \"After two weeks work, she earned a days rest.\"",
      "fields": [
        {
          "answers": [
            "After two weeks' work, she earned a day's rest."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Two weeks (plural in s) + '; a day (one) + 's.",
      "form": "fix"
    },
    {
      "id": "apostrophes-possession.p-short-rule",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between \"the student's essays\" and \"the students' essays\". [2]",
      "modelAnswer": "The student's essays belong to one student (student + 's).\nThe students' essays belong to several students (students + ').",
      "form": "short"
    },
    {
      "id": "apostrophes-possession.p-write-family",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write 3–4 sentences about your family's belongings using possessive apostrophes: at least one singular owner, one plural owner ending in s, and one plural not ending in s. [4]",
      "modelAnswer": "Uses a singular possessive correctly (e.g. my mum's car).\nUses a plural possessive ending in s' correctly (e.g. my parents' room).\nUses an irregular plural possessive correctly (e.g. the children's toys).\nNo apostrophes in plain plurals.",
      "form": "writing"
    },
    {
      "id": "apostrophes-possession.p-st-sports",
      "kind": "case",
      "marks": 8,
      "level": "average",
      "passage": "Read the notice.\n\"The boys football team and the girls netball team will meet in the head teachers office. The childrens choir will practise in Mr Patels room.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "apostrophes-possession.p-st-sports-1",
          "question": "Tap the five words that need an apostrophe.",
          "text": "The [boys] football team and the [girls] netball team will meet in the head [teachers] office. The [childrens] choir will practise in Mr [Patels] room.",
          "explanation": "boys' (plural owners), girls' (plural owners), teacher's (one head teacher), children's, Patel's.",
          "marks": 5
        },
        {
          "kind": "typed",
          "id": "apostrophes-possession.p-st-sports-2",
          "question": "Write the correct form of *childrens*.",
          "fields": [
            {
              "answers": [
                "children's"
              ],
              "format": "text"
            }
          ],
          "explanation": "Children (no s) + 's.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "apostrophes-possession.p-st-sports-3",
          "question": "Explain why *head teachers* needs 's but *boys* needs just '.",
          "modelAnswer": "There is one head teacher, so the owner is singular: teacher + 's.\nThere are many boys, a plural already ending in s, so you add just an apostrophe: boys'.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
