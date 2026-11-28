import type { HighlightSegment, Topic } from "../../schema";

// 0500 Paper 1 Question 2(a): a selective summary of Text B (R1, R2, R5). Built in the reading-lesson style
// (read → try → compare → fix): one full Text B, a highlight task marked by idea, example plans to rate like an
// examiner, then her own plan, checked for copying, with a redraft. Method from Cambridge's "Writing a summary"
// guide: highlight the focus; underline every potentially relevant idea; check ideas are relevant, complete and
// distinct; use umbrella points for repeats and examples.

const SEGMENTS: HighlightSegment[] = [
  { para: true, kind: "other", text: "When the council of a small hill town announced that it would switch off most of its street lights between midnight and five in the morning, the reaction was furious.", note: "Background: it sets the scene but gives no benefit." },
  { kind: "other", text: "Residents packed into the town hall to warn that the streets would become dangerous.", note: "This is the other side: a fear, not a benefit." },
  { kind: "other", text: "Two years later, the protests have faded, and several neighbouring towns are planning to do the same.", note: "News about the idea spreading: not itself a benefit of switching off." },
  { para: true, idea: 1, kind: "idea", text: "The most obvious reason is money: lighting empty roads all night is expensive, and switching off for five hours has cut the town's electricity bill substantially.", note: "Idea 1: it saves money on electricity." },
  { idea: 2, kind: "idea", text: "The savings have paid for two new youth workers.", note: "Idea 2: the money saved can pay for other services. Easy to miss, because it reads like an example." },
  { idea: 3, kind: "idea", text: "Less electricity also means less carbon dioxide from power stations, helping the town meet its climate targets.", note: "Idea 3: less carbon dioxide is released." },
  { para: true, idea: 4, kind: "idea", text: "Wildlife has benefited too.", note: "Idea 4: wildlife benefits. This short sentence is the umbrella point." },
  { idea: 4, kind: "support", text: "Moths, which are drawn to lamps and exhausted by circling them, have returned in greater numbers, and bat groups report more bats feeding along the river.", note: "Examples of idea 4 (wildlife). Spotting them is fine, but in the summary they're one idea, not three." },
  { idea: 4, kind: "support", text: "Night-time creatures, in short, are no longer confused by artificial daylight.", note: "Repeats idea 4 (wildlife) in other words. Count it once." },
  { para: true, kind: "other", text: "For people, the darkness has brought its own rewards.", note: "A signpost: it promises benefits but doesn't state one yet." },
  { idea: 5, kind: "idea", text: "Residents whose bedrooms were lit by an orange glow all night say they now sleep better.", note: "Idea 5: people sleep better." },
  { idea: 6, kind: "idea", text: "On clear nights, the stars are visible above the high street for the first time in decades, and an amateur astronomy club now meets in the park.", note: "Idea 6: the night sky can be seen again." },
  { para: true, kind: "other", text: "Not everyone is convinced.", note: "This turns to the other side." },
  { kind: "other", text: "Some older residents still feel nervous walking home late, and shift workers complain that they now have to carry torches.", note: "Drawbacks: they answer a different question." },
  { idea: 7, kind: "idea", text: "However, police figures show no rise in crime since the change; burglaries have even fallen slightly, perhaps because a torch is easy to spot in a dark street.", note: "Idea 7: crime hasn't risen, and burglaries fell. A hidden benefit, inside the paragraph about objections." },
  { para: true, idea: 8, kind: "idea", text: "There is a practical bonus as well: lamps that burn for fewer hours last longer, so fewer need replacing each year.", note: "Idea 8: lamps last longer, so fewer replacements." },
  { kind: "other", text: "Two years on, the town seems to have made its peace with the dark.", note: "A closing comment, not a benefit." },
];

const TEXT_B = SEGMENTS.map((s, i) => (i && s.para ? "\n\n" : i ? " " : "") + s.text).join("");
const TASK = "**Question 2(a):** According to Text B, what are the benefits of switching off street lights at night?";

export const relevantPoints: Topic = {
  id: "relevant-points",
  title: "Finding the relevant points",
  summary: "The first step of the Question 2(a) summary, practised on a full Text B: finding the focus of the question, highlighting every idea that answers it (including hidden ones), leaving out the other side, examples and repetition, and turning the ideas into a plan in your own words.",
  minutes: 20,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What Question 2(a) asks",
          text: "Question 2(a) is a **selective summary** of Text B. You give only the ideas that answer one question, such as *the benefits of…* or *the arguments against…*, in continuous writing, in your own words as far as possible, in **no more than 120 words**.\nIt's worth **15 marks: 10 for reading** (a wide range of relevant ideas, well selected) and **5 for writing** (clear, organised, concise). Most of the reading marks are won before you write a word, by finding the right ideas.",
        },
        {
          heading: "The method",
          text: "1. **Focus.** Underline the words in the question that say which ideas you need: *the benefits of switching off street lights*.\n2. **Gist.** Read Text B once to see what it's about and where it changes direction.\n3. **Highlight.** Go through it again and mark every idea that answers the focus, wherever it appears.\n4. **Check.** Is each idea relevant, complete and distinct? Merge repeats and examples into one umbrella point.\n5. **Plan.** Write the ideas as short notes in your own words, one per line, numbered.",
        },
        {
          heading: "Ideas that are easy to miss, and things to leave out",
          text: "- **Hidden ideas.** A benefit isn't always labelled as one (*parents can be home when school ends*), and it can sit inside a paragraph about the other side, often after *however*.\n- **The other side.** Texts give both sides. *Critics say*, *but*, *not everyone agrees* usually switch to ideas that answer a different question.\n- **Support.** Examples, statistics, quotations and repeats back up an idea you already have. Spot them, but they aren't new ideas.\n- **Background.** Scene-setting and news (*the plan was announced in 2019*) answer nothing.",
        },
        {
          heading: "School gardens",
          tone: "example",
          text: "Question: *What are the benefits of school gardens?* Text: *School gardens teach pupils where food comes from. Critics say they take time from lessons. Pupils who grow vegetables are more likely to eat them, and many find the work calming. Gardens do need someone to look after them in the holidays.*\n- Where food comes from: **benefit**.\n- Takes time from lessons: **the other side**, leave out.\n- More likely to eat vegetables: **benefit**.\n- Calming: **benefit**.\n- Needs looking after in the holidays: **a problem**, leave out.\nPlan: 1. learn where food comes from 2. more willing to eat vegetables 3. helps pupils feel calm.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Number the ideas in your plan: it shows your route through the answer and that nothing is repeated.\n- Go back to the text to check any idea you're unsure of before you use it.\n- Write each idea so someone who hasn't read Text B would understand it.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Including the other side because it seems important.\n- Counting examples of one idea as separate ideas.\n- Copying the text into the plan instead of using your own words.\n- Following the text in order and running out of words before the later ideas.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Selective summary", meaning: "Only the ideas that answer a specific question, in your own words, within a word limit." },
        { term: "Focus words", meaning: "The words in the question that say which ideas you need, e.g. *the benefits of*." },
        { term: "Support", meaning: "Examples and repeats that back up an idea you already have: not new ideas." },
      ],
      points: [
        "Question 2(a): Text B, no more than 120 words, 15 marks (10 reading, 5 writing).",
        "1 Focus: underline what the question asks for. 2 Highlight every idea that answers it, anywhere. 3 Plan: one idea per line, own words.",
        "Ideas can be hidden: unlabelled, or inside a paragraph about the other side.",
        "Examples and repeats belong to one idea: count it once.",
      ],
      mistakes: ["Including the other side, or background.", "Counting examples of one idea as separate ideas.", "Copying the text into the plan."],
      examTips: ["Number the ideas in your plan: it shows the route through your answer and that nothing is repeated."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Now do it on a full Text B: find the focus, highlight the ideas, judge three students' plans, then write and redraft your own.",
    },
    {
      type: "read",
      label: "Text B",
      title: "Lights out",
      intro: "Read Text B once for the gist: about three minutes. It stays one tap away at the top of the screen afterwards.",
      text: TEXT_B,
      task: TASK,
    },
    {
      type: "try",
      label: "Step 1 · The focus",
      messages: ["Step 1: the **focus**."],
      question: {
        kind: "tap",
        id: "relevant-points.focus-tap",
        question: "Tap the word in the question that tells you which ideas to select.",
        text: "According to Text B, what are the [benefits] of switching off street lights at night?",
        explanation: "Only benefits count: fears, drawbacks and background don't answer it.",
      },
    },
    {
      type: "highlight",
      id: "relevant-points.highlight",
      prompt: "Tap every sentence in Text B that gives a **benefit** of switching off the lights. Tap again to undo. There are 8 different benefits.",
      segments: SEGMENTS,
      ideas: [
        "Saves money on electricity",
        "The savings pay for other services",
        "Less carbon dioxide",
        "Wildlife benefits",
        "People sleep better",
        "The stars can be seen again",
        "Crime hasn't risen; burglaries fell",
        "Lamps last longer, so fewer replacements",
      ],
    },
    {
      type: "samples",
      id: "relevant-points.samples",
      prompt: "Three students made a plan for this question. Rate each plan as an examiner would, then compare.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Plan A",
          text: "- saves money on electricity\n- less carbon dioxide\n- moths have come back\n- more bats along the river\n- people sleep better\n- stars visible",
          level: 1,
          verdict: "Five relevant ideas in own words, but moths and bats are one idea (wildlife) counted twice, and it misses the savings paying for youth workers, the fall in crime and the longer-lasting lamps.",
        },
        {
          name: "Plan B",
          text: "- council switched lights off from midnight to five\n- residents packed into the town hall\n- moths, which are drawn to lamps\n- older residents feel nervous\n- stars visible above the high street",
          level: 0,
          verdict: "Only two benefits (wildlife, stars). The rest is background or the other side, and most of it is copied from the text.",
        },
        {
          name: "Plan C",
          text: "1. lower electricity bills\n2. money saved funds other services\n3. less carbon dioxide\n4. wildlife no longer disturbed\n5. better sleep\n6. night sky visible again\n7. crime not up, burglaries down\n8. lamps last longer, fewer replaced",
          level: 2,
          verdict: "All eight ideas, each once, short and in own words, ready to group and write up.",
        },
      ],
    },
    {
      type: "try",
      label: "Step 4 · Your plan",
      messages: ["Step 4: your own plan. Short notes, one idea per line, in your own words. Then check it for copying and redraft it."],
      question: {
        kind: "written",
        id: "relevant-points.plan",
        question: "Write your plan for Question 2(a): the benefits of switching off street lights, as short notes in your own words, one idea per line.",
        modelAnswer:
          "It cuts the town's electricity costs.\nThe money saved pays for other services, e.g. youth workers.\nLess carbon dioxide is produced by power stations.\nWildlife such as moths and bats is no longer disturbed by light.\nPeople whose rooms were lit at night sleep better.\nThe stars can be seen clearly again.\nCrime has not gone up, and burglaries have dropped slightly.\nLamps last longer, so fewer need replacing.",
        source: "text",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "relevant-points.teach",
      prompt: "Teach it: how do you find the relevant points for a Question 2(a) summary?",
      modelAnswer:
        "Underline the focus words of the question, such as 'the benefits of'. Read Text B for the gist, then go through it and mark every idea that answers that focus, wherever it appears, including ideas that aren't labelled and ones hidden in a paragraph about the other side. Leave out background and the other side. Treat examples and repeats as support for an idea you already have, and write each idea once, briefly, in your own words.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "relevant-points.exam-sort",
          question: "A new text. Question: *What are the advantages of electric buses?* Relevant or not?",
          columns: ["Relevant", "Not relevant"],
          rows: [
            { label: "They are much quieter than diesel buses.", answer: [0] },
            { label: "They cost more to buy.", answer: [1] },
            { label: "They produce no exhaust fumes in the street.", answer: [0] },
            { label: "Their batteries take hours to charge.", answer: [1] },
          ],
          explanation: "Only the advantages answer the question.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "relevant-points.exam-tap",
          question: "Question: *Why do some people dislike the new library?* Tap the relevant idea.",
          text: "The new library has longer opening hours, but [many find its glass walls make it feel cold and exposed].",
          explanation: "The opening hours are a positive.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "relevant-points.p-text-b",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which text is the Question 2 summary based on?",
      "options": [
        {
          "text": "Text B",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Text A",
          "feedback": "That's Question 1."
        },
        {
          "text": "Text C",
          "feedback": "That's Questions 3 and 4."
        },
        {
          "text": "All three texts",
          "feedback": "Only Text B."
        }
      ]
    },
    {
      "id": "relevant-points.p-focus",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Question: *What are the reasons why the festival was cancelled?* Which idea is relevant?",
      "options": [
        {
          "text": "Many people were disappointed",
          "feedback": "A result, not a reason."
        },
        {
          "text": "Last year's festival was a great success",
          "feedback": "Not a reason for cancelling."
        },
        {
          "text": "Ticket sales were far lower than expected",
          "correct": true,
          "feedback": "Yes. A reason for cancelling."
        },
        {
          "text": "The festival began in 1998",
          "feedback": "Background, not a reason."
        }
      ]
    },
    {
      "id": "relevant-points.p-hidden",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Question: *What are the advantages of living in a small town?* Text: *Everyone knows the baker by name, and if you fall ill, a neighbour will be round with soup before you've phoned anyone.* What relevant idea is hidden here?",
      "options": [
        {
          "text": "Small towns have good bakers",
          "feedback": "Too literal."
        },
        {
          "text": "There's no relevant idea",
          "feedback": "There is: community support."
        },
        {
          "text": "Illness is common in small towns",
          "feedback": "Misreads the example."
        },
        {
          "text": "Small towns have a close, caring community",
          "correct": true,
          "feedback": "Yes. It isn't labelled as an advantage, but it is one."
        }
      ]
    },
    {
      "id": "relevant-points.p-tap-adv",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Question: *What are the advantages of the new cycle lanes?* Tap the advantage.",
      "text": "The lanes cost a great deal to build, but [cyclists now feel much safer on busy roads].",
      "explanation": "Building cost is a disadvantage.",
      "form": "tap"
    },
    {
      "id": "relevant-points.p-tap-turn",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that signals the text is turning to the other side of the argument.",
      "text": "Solar panels lower electricity bills. [However], they can be costly to install.",
      "explanation": "*However* signals a switch.",
      "form": "tap"
    },
    {
      "id": "relevant-points.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Question: *Why do some people oppose the new dam?* Tap the two relevant ideas.",
      "text": "The dam will supply power to thousands of homes, yet [it will flood three villages] and [fish will no longer be able to swim upstream to breed].",
      "explanation": "Supplying power is an argument for the dam.",
      "form": "tap"
    },
    {
      "id": "relevant-points.p-sort-focus",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Question: *What are the disadvantages of tourism for the island?* Relevant or not?",
      "columns": [
        "Relevant",
        "Not relevant"
      ],
      "rows": [
        {
          "label": "Beaches are crowded and littered.",
          "answer": [
            0
          ]
        },
        {
          "label": "Hotels have created many jobs.",
          "answer": [
            1
          ]
        },
        {
          "label": "Rents have risen beyond what locals can pay.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Jobs are an advantage.",
      "form": "table"
    },
    {
      "id": "relevant-points.p-sort-side",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Question: *What are the arguments for a later school start?* For or against?",
      "columns": [
        "For (relevant)",
        "Against (not relevant)"
      ],
      "rows": [
        {
          "label": "Teenagers' body clocks make early mornings hard.",
          "answer": [
            0
          ]
        },
        {
          "label": "Parents would struggle to get to work.",
          "answer": [
            1
          ]
        },
        {
          "label": "Students would be more alert in lessons.",
          "answer": [
            0
          ]
        },
        {
          "label": "After-school clubs would finish in the dark.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Only arguments for are relevant.",
      "form": "table"
    },
    {
      "id": "relevant-points.p-sort-hidden",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Question: *What are the advantages of remote working for employers?* Relevant or not?",
      "columns": [
        "Relevant",
        "Not relevant"
      ],
      "rows": [
        {
          "label": "Companies need smaller, cheaper offices.",
          "answer": [
            0
          ]
        },
        {
          "label": "Staff save hours of commuting.",
          "answer": [
            1
          ]
        },
        {
          "label": "Firms can hire talented people from anywhere.",
          "answer": [
            0
          ]
        },
        {
          "label": "Some workers feel lonely.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Saving commuting time benefits staff, not employers: read the focus closely.",
      "form": "table"
    },
    {
      "id": "relevant-points.p-short-focus",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Question: *What are the benefits of school trips?* Text: *Trips bring lessons to life. They are expensive to organise. Pupils often make new friends on them.* Give the two relevant ideas. [2]",
      "modelAnswer": "Trips make lessons more real and memorable.\nPupils make new friends on them.",
      "form": "short"
    },
    {
      "id": "relevant-points.p-short-method",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain three steps for finding the relevant ideas in Text B before writing the summary. [3]",
      "modelAnswer": "Underline the focus words of the question, such as the arguments against.\nRead Text B and mark every idea that answers that focus, wherever it appears.\nCheck each idea really answers this question and cross out ideas from the other side.",
      "form": "short"
    },
    {
      "id": "relevant-points.p-short-other-side",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Question: *What are the drawbacks of the new shopping centre?* A student's plan includes: *more choice for shoppers*, *traffic jams*, *small shops closing*, *new jobs*. Which belong in the summary, and why? [3]",
      "modelAnswer": "Traffic jams and small shops closing are drawbacks, so they belong.\nMore choice and new jobs are advantages, so they do not answer the question.\nIncluding them wastes words and shows weak selection.",
      "form": "short"
    },
    {
      "id": "relevant-points.p-st-library",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract from Text B.\nThe town's library is busier than ever. It offers free internet, which many families can't afford at home. Older residents attend its computer classes. However, the building is cold in winter and the roof leaks.",
      "parts": [
        {
          "kind": "mcq",
          "id": "relevant-points.p-st-library-1",
          "question": "Which idea is NOT a benefit of the library?",
          "options": [
            {
              "text": "Computer classes",
              "feedback": "A benefit."
            },
            {
              "text": "Free internet",
              "feedback": "A benefit."
            },
            {
              "text": "It is busy",
              "feedback": "Shows it's valued."
            },
            {
              "text": "The roof leaks",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "relevant-points.p-st-library-2",
          "question": "Tap the word that signals a switch to problems.",
          "text": "Older residents attend its computer classes. [However], the building is cold.",
          "explanation": "*However* turns to the other side.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "relevant-points.p-st-library-3",
          "question": "Give two benefits of the library for a summary. [2]",
          "modelAnswer": "It offers free internet to families who can't afford it.\nIt runs computer classes for older people.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "relevant-points.p-st-zoo",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the extract from Text B.\nZoos, their defenders say, protect endangered species through breeding programmes, and some animals have been returned to the wild. Critics reply that most zoo animals belong to species in no danger at all, and that many suffer stress in small enclosures. Zoos also teach millions of visitors about wildlife, though how much they learn is disputed.",
      "parts": [
        {
          "kind": "grid",
          "id": "relevant-points.p-st-zoo-1",
          "question": "Question: *What are the arguments against zoos?* Relevant or not?",
          "columns": [
            "Relevant",
            "Not relevant"
          ],
          "rows": [
            {
              "label": "Most zoo animals are not endangered",
              "answer": [
                0
              ]
            },
            {
              "label": "Breeding programmes protect species",
              "answer": [
                1
              ]
            },
            {
              "label": "Animals suffer stress in small spaces",
              "answer": [
                0
              ]
            },
            {
              "label": "Visitors learn about wildlife",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Only the critics' arguments.",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "relevant-points.p-st-zoo-2",
          "question": "Explain why *though how much they learn is disputed* could add a relevant idea to a summary of the arguments against zoos. [2]",
          "modelAnswer": "It suggests the educational benefit of zoos may be exaggerated.\nSo it can count as an argument against zoos, even though it appears in a sentence about their advantages.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "relevant-points.p-st-zoo-3",
          "question": "What does this extract show about where relevant ideas appear?",
          "options": [
            {
              "text": "Only at the start",
              "feedback": "Not here."
            },
            {
              "text": "Only after *however*",
              "feedback": "One is hidden in a positive sentence."
            },
            {
              "text": "Only in the last paragraph",
              "feedback": "No."
            },
            {
              "text": "They can be anywhere, even inside sentences about the other side",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
