import type { HighlightSegment, Topic } from "../../schema";

// 0500 Paper 1 Question 2(a). Examiner advice (June 2024) and Cambridge's "Writing a summary" guide: discard extra
// details; cover repeated ideas or examples with one "umbrella" point; avoid comment and example.
// Notes, then a workshop (docs/english.md).

const SEGMENTS: HighlightSegment[] = [
  { para: true, kind: "other", text: "Every morning, the road outside Hillcrest School used to be jammed with cars, engines running, as parents dropped off their children.", note: "Background: it sets the scene." },
  { kind: "other", text: "Last year the school closed the road at drop-off time and asked families to walk instead.", note: "Background: what happened, not a benefit." },
  { para: true, idea: 1, kind: "idea", text: "Walking gives children exercise at the start of the day.", note: "Idea 1: exercise." },
  { idea: 1, kind: "support", text: "A pupil who walks twenty minutes each way covers more than three kilometres, a large part of the daily activity doctors recommend.", note: "A statistic backing up idea 1 (exercise). Not a new idea." },
  { idea: 1, kind: "support", text: "\"I used to be tired all the time,\" says Dani, aged 13. \"Now I'm one of the fastest in my class.\"", note: "A quotation backing up idea 1. Cut it." },
  { para: true, idea: 2, kind: "idea", text: "Children also arrive more alert and ready to learn.", note: "Idea 2: more alert in class." },
  { idea: 2, kind: "support", text: "Teachers say the first lesson of the day is noticeably calmer and more focused than it used to be.", note: "Evidence for idea 2. Not a new idea." },
  { idea: 3, kind: "idea", text: "Walking with friends gives children time to talk and build friendships away from screens.", note: "Idea 3: time to make friends." },
  { para: true, idea: 4, kind: "idea", text: "With fewer cars, the air outside the school is cleaner,", note: "Idea 4: cleaner air." },
  { idea: 4, kind: "support", text: "and a monitor on the gate recorded far lower levels of exhaust fumes within a month.", note: "Evidence for idea 4. Not a new idea." },
  { idea: 5, kind: "idea", text: "The road is safer too, as there are no longer cars reversing among crowds of children.", note: "Idea 5: a safer road." },
  { idea: 5, kind: "support", text: "Simply put, the school gate is no longer a dangerous place.", note: "Repeats idea 5 in other words. Count it once." },
  { para: true, kind: "other", text: "Some parents who drive to work found the change inconvenient, and families who live far away still have to drive part of the way.", note: "Drawbacks: the other side." },
  { idea: 6, kind: "idea", text: "Many children have also become more independent, learning to cross roads and find their own way.", note: "Idea 6: independence." },
  { idea: 6, kind: "support", text: "Ten-year-old Kofi now walks with his older sister, and his parents say he has grown in confidence.", note: "An anecdote backing up idea 6. Cut it." },
  { kind: "other", text: "Other schools in the area are watching closely.", note: "News, not a benefit." },
];
const TEXT_B = SEGMENTS.map((s, i) => (i && s.para ? "\n\n" : i ? " " : "") + s.text).join("");

export const cuttingExamples: Topic = {
  id: "cutting-examples",
  title: "Leaving out examples and repetition",
  summary: "Turning the ideas you've found into a lean summary plan: keeping each main idea and dropping its examples, statistics, quotations and anecdotes; spotting the same idea said twice; and grouping several examples under one umbrella point.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Ideas and support",
          text: "Texts are full of **support**: material that makes an idea convincing. In a summary it costs words without adding anything the mark scheme credits, because the mark scheme credits **ideas**.\nSupport usually looks like:\n- **examples**, often after *such as*, *for instance*, *including*\n- **statistics, dates and numbers** (unless the number *is* the idea)\n- **quotations and named experts**: *\"…,\" says Dr Lin*\n- **anecdotes**: one person's story\n- **description and asides**: colour, jokes, the writer's comments",
        },
        {
          heading: "Repetition",
          text: "Writers repeat ideas for emphasis: *It's expensive. The cost is simply too high. Few families could afford it.* That's **one** idea. Phrases like *in short*, *simply put*, *in other words* often signal a repeat.",
        },
        {
          heading: "Umbrella points",
          text: "When several examples show one idea, write one general statement that covers them all.\n- *otters, kingfishers, herons and dragonflies* → **many kinds of wildlife**\n- *the school, the library, the clinic and the town hall* → **many public buildings**\nKeep the idea, lose the dressing: *A 2021 survey of 3,000 teenagers found 64% felt anxious without their phones* → **many teenagers feel anxious without their phones**.",
        },
        {
          heading: "The new park",
          tone: "example",
          text: "Question: *What are the benefits of the new park?* Notes made while reading:\n1. children can play safely away from traffic\n2. for example, the new playground by the gate\n3. it's a safe place for kids to play\n4. trees cool the area: 3°C cooler under them\n5. ducks, frogs and dragonflies now live by the pond\n6. the park has become home to wildlife\nCheck each: 1 and 3 are the same idea; 2 is an example of it; keep the idea in 4 but cut the number; 5 and 6 are one idea, so use the umbrella.\nPlan: **safe play away from traffic; trees keep the area cooler; a home for wildlife.**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Ask of every note: *is this a new idea, or support for one I already have?*\n- An umbrella point often lets you fit two or three marks' worth of reading into one short sentence.\n- Keep a number only when the number itself is the point (*prices doubled*).",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Listing examples instead of stating the idea.\n- Counting a repeated idea twice.\n- Quoting experts or residents: it's support, and it's lifted.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Umbrella point", meaning: "One general statement covering several examples or repetitions of an idea." },
        { term: "Support", meaning: "Examples, statistics, quotations and anecdotes that back up an idea." },
      ],
      points: [
        "Keep ideas; cut examples, statistics, names, quotations, anecdotes, description.",
        "The same idea said twice is one idea.",
        "Group examples under one umbrella point.",
        "Keep a number only if the number is the idea.",
      ],
      mistakes: ["Listing examples instead of stating the idea.", "Counting a repeated idea twice."],
      examTips: ["Ask of each note: is this a new idea, or support for one I already have?"],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full Text B, packed with examples, statistics, quotations and repeats. Find the real ideas, then make a lean plan.",
    },
    {
      type: "read",
      label: "Text B",
      title: "Walk this way",
      intro: "Read Text B once for the gist. It stays one tap away at the top of the screen.",
      text: TEXT_B,
      task: "**Question 2(a):** According to Text B, what are the benefits of walking to school?",
    },
    {
      type: "highlight",
      id: "cutting-examples.highlight",
      prompt: "Tap every sentence that tells you about a **benefit** of walking to school, including the examples and evidence. The results will show which are new ideas and which only support one. There are 6 different benefits.",
      segments: SEGMENTS,
      ideas: ["Exercise", "More alert in class", "Time to make friends", "Cleaner air", "A safer road", "More independent"],
    },
    {
      type: "try",
      label: "Step 2 · One umbrella point",
      messages: ["Paragraph 2 has an idea, a statistic and a quotation. A summary needs one short point."],
      question: {
        kind: "written",
        id: "cutting-examples.umbrella",
        question: "Turn paragraph 2 of Text B (the exercise, the distance walked and Dani's comment) into one short summary point in your own words.",
        modelAnswer: "Walking to school gives children regular exercise, so they become fitter.",
        source: "text",
      },
    },
    {
      type: "samples",
      id: "cutting-examples.samples",
      prompt: "Three students' plans for this question. Rate each as an examiner would.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Plan A",
          text: "1. children get exercise\n2. more alert in lessons\n3. time with friends\n4. cleaner air\n5. safer road\n6. more independent",
          level: 2,
          verdict: "All six ideas, each once, with no examples, numbers or quotations.",
        },
        {
          name: "Plan B",
          text: "- walk more than three kilometres a day\n- Dani is now one of the fastest in her class\n- a monitor recorded lower fumes\n- Kofi has grown in confidence\n- the gate is no longer dangerous",
          level: 0,
          verdict: "Almost all support: a statistic, two anecdotes and evidence. The ideas behind them (exercise, independence) are never stated, and alertness and friendships are missing.",
        },
        {
          name: "Plan C",
          text: "- exercise\n- three kilometres each day\n- calmer first lessons\n- talk with friends\n- cleaner air\n- safer road\n- no longer a dangerous place",
          level: 1,
          verdict: "Five ideas, but padded with a statistic and evidence, and the safer road is counted twice. It misses independence.",
        },
      ],
    },
    {
      type: "try",
      label: "Step 3 · Your plan",
      messages: ["Now your own plan: one idea per line, no support, in your own words."],
      question: {
        kind: "written",
        id: "cutting-examples.plan",
        question: "Write your plan for Question 2(a): the benefits of walking to school, one idea per line, without examples, numbers or quotations.",
        modelAnswer:
          "Children get exercise every day.\nThey arrive more alert and ready to learn.\nThey have time to talk and make friends.\nThe air outside school is cleaner.\nThe road outside school is safer.\nChildren become more independent.",
        source: "text",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "cutting-examples.teach",
      prompt: "Teach it: what should you leave out of a summary plan, and why?",
      modelAnswer:
        "Leave out the support: examples, statistics, names, quotations, anecdotes and description, because they cost words without adding new ideas. Spot repetition, where the writer says the same thing twice, and count it once. Where several examples show one idea, write a single umbrella point that covers them all. That way each idea is stated once, briefly, so more ideas fit into 120 words.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "cutting-examples.exam-sort",
          question: "Keep it as an idea, or cut it as support?",
          columns: ["Keep (idea)", "Cut (support)"],
          rows: [
            { label: "Fast fashion creates huge amounts of waste.", answer: [0] },
            { label: "In one city, 300 tonnes of clothes are thrown away each day.", answer: [1] },
            { label: "Cheap clothes fall apart quickly.", answer: [0] },
            { label: "\"I wore it twice,\" says shopper Mia Torres.", answer: [1] },
          ],
          explanation: "Ideas stay; statistics and quotations go.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "cutting-examples.exam-fix",
          question: "Type one umbrella word for: *trains, buses, trams and ferries*.",
          fields: [{ answers: ["transport", "public transport", "vehicles", "transportation"], format: "text" }],
          explanation: "One word covers the list.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "cutting-examples.exam-short",
          question: "Text: *Homework can cause stress. A survey found 40% of pupils lose sleep over it. One girl told us she cried over maths every night. Many feel constantly under pressure.* Write the ideas you would keep for a summary of *the problems of homework*, without examples. [2]",
          modelAnswer: "Homework can make pupils stressed and anxious.\nIt can stop them getting enough sleep.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cutting-examples.p-example",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Text: *Sport builds confidence. For example, my cousin became far more outgoing after joining a team.* What should a summary keep?",
      "options": [
        {
          "text": "Sport builds confidence",
          "correct": true,
          "feedback": "Yes. The cousin is an example."
        },
        {
          "text": "The cousin's story",
          "feedback": "An anecdote: cut it."
        },
        {
          "text": "Neither",
          "feedback": "The first is a relevant idea."
        },
        {
          "text": "Both sentences",
          "feedback": "The second only supports the first."
        }
      ]
    },
    {
      "id": "cutting-examples.p-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *The bridge is unsafe. Its supports are crumbling. Engineers say it could collapse. Frankly, it is a danger to anyone who crosses it.* How many distinct ideas for *the problems of the bridge*?",
      "options": [
        {
          "text": "Five",
          "feedback": "Fewer than there are sentences."
        },
        {
          "text": "Four: one per sentence",
          "feedback": "Several sentences repeat the same idea."
        },
        {
          "text": "Two: it is unsafe and could collapse; its supports are crumbling",
          "correct": true,
          "feedback": "Yes. Unsafe, danger and could collapse repeat one idea; crumbling supports is the cause."
        },
        {
          "text": "One",
          "feedback": "The crumbling supports add a separate idea."
        }
      ]
    },
    {
      "id": "cutting-examples.p-umbrella",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *The park now has otters, kingfishers, herons and several kinds of rare dragonfly.* Best umbrella point for a summary of the park's benefits?",
      "options": [
        {
          "text": "It has otters, kingfishers, herons and dragonflies",
          "feedback": "A list: lifted and wordy."
        },
        {
          "text": "It is a park",
          "feedback": "Says nothing."
        },
        {
          "text": "It has otters",
          "feedback": "Loses most of the idea."
        },
        {
          "text": "It has attracted a wide range of wildlife, including rare species",
          "correct": true,
          "feedback": "Yes. One idea, briefly."
        }
      ]
    },
    {
      "id": "cutting-examples.p-tap-example",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the example that should be cut from a summary.",
      "text": "Reading for pleasure improves vocabulary; [one study followed 2,000 children for ten years].",
      "explanation": "The study is support, not an idea.",
      "form": "tap"
    },
    {
      "id": "cutting-examples.p-tap-repeat",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Question: *What are the problems with the old hospital?* Tap the sentence that only repeats an earlier idea.",
      "text": "The wards are badly overcrowded. Patients wait hours to be seen. [There are simply too many patients for the space.]",
      "explanation": "Overcrowding again.",
      "form": "tap"
    },
    {
      "id": "cutting-examples.p-tap-quote",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Question: *What are the benefits of learning a second language?* Tap the part a summary should cut.",
      "text": "Learning another language can improve memory, [and as Professor Adeyemi put it, \"the bilingual brain is a well-exercised brain\"].",
      "explanation": "The expert's name and quotation are support, and lifting them wastes words.",
      "form": "tap"
    },
    {
      "id": "cutting-examples.p-sort-support",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Idea or support?",
      "columns": [
        "Idea",
        "Support"
      ],
      "rows": [
        {
          "label": "Trees reduce flooding.",
          "answer": [
            0
          ]
        },
        {
          "label": "In 2015, a town lost 200 homes to floods after its forest was cleared.",
          "answer": [
            1
          ]
        },
        {
          "label": "Trees provide homes for wildlife.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "The 2015 town is an example.",
      "form": "table"
    },
    {
      "id": "cutting-examples.p-sort-cut",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Keep or cut in a summary of *why the market is popular*?",
      "columns": [
        "Keep",
        "Cut"
      ],
      "rows": [
        {
          "label": "Its produce is fresh and cheap.",
          "answer": [
            0
          ]
        },
        {
          "label": "\"I come every Saturday,\" says shopper Ravi.",
          "answer": [
            1
          ]
        },
        {
          "label": "It has a friendly atmosphere.",
          "answer": [
            0
          ]
        },
        {
          "label": "It opened in 1952.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Quotations and dates are support or background.",
      "form": "table"
    },
    {
      "id": "cutting-examples.p-sort-same",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Question: *What are the problems of plastic packaging?* Are these pairs one idea or two?",
      "columns": [
        "One idea",
        "Two ideas"
      ],
      "rows": [
        {
          "label": "It takes centuries to break down / It stays in the environment for hundreds of years",
          "answer": [
            0
          ]
        },
        {
          "label": "It harms sea creatures / It is hard to recycle",
          "answer": [
            1
          ]
        },
        {
          "label": "Most is used only once / It is thrown away after a single use",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Same idea in different words counts once.",
      "form": "table"
    },
    {
      "id": "cutting-examples.p-fix-umbrella-e",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type one umbrella word for: *apples, mangoes, bananas and grapes*.",
      "fields": [
        {
          "answers": [
            "fruit",
            "fruits"
          ],
          "format": "text"
        }
      ],
      "explanation": "One word covers the list.",
      "form": "fix"
    },
    {
      "id": "cutting-examples.p-fix-umbrella-a",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type one umbrella word for: *floods, droughts, storms and heatwaves*.",
      "fields": [
        {
          "answers": [
            "extreme weather",
            "weather",
            "disasters",
            "natural disasters",
            "extreme weather events"
          ],
          "format": "text"
        }
      ],
      "explanation": "One phrase covers them.",
      "form": "fix"
    },
    {
      "id": "cutting-examples.p-fix-umbrella-d",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type a two-word umbrella phrase for: *doctors, nurses, paramedics and pharmacists*.",
      "fields": [
        {
          "answers": [
            "health workers",
            "healthcare workers",
            "medical staff",
            "health professionals",
            "medical workers",
            "healthcare staff",
            "medical professionals"
          ],
          "format": "text"
        }
      ],
      "explanation": "e.g. *health workers*.",
      "form": "fix"
    },
    {
      "id": "cutting-examples.p-short-cut",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *Pets reduce stress. Owners of dogs, cats and even goldfish report feeling calmer. One woman said stroking her cat was better than any medicine.* What should a summary keep, and what should it cut? [2]",
      "modelAnswer": "Keep the idea that pets reduce stress or make owners calmer.\nCut the list of animals and the woman's comment, which are only examples.",
      "form": "short"
    },
    {
      "id": "cutting-examples.p-short-umbrella",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *The storm brought down power lines, flooded the underground railway, closed the airport and shut every school.* Write one umbrella point for a summary, and explain why it is better than the list. [2]",
      "modelAnswer": "The storm disrupted transport, power and schools across the city.\nIt gives the whole idea in fewer words, leaving space for other ideas.",
      "form": "short"
    },
    {
      "id": "cutting-examples.p-short-statistic",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *Microplastics are now everywhere: they have been found in 94% of tap water samples tested in one survey, in Arctic snow, and in the bodies of fish we eat.* Write the idea concisely for a summary of the problems of microplastics, and explain what you left out and why. [3]",
      "modelAnswer": "Tiny pieces of plastic have spread everywhere, even into drinking water and food.\nThe percentage and the particular places were left out.\nThey are support or examples, not new ideas, and would waste words.",
      "form": "short"
    },
    {
      "id": "cutting-examples.p-st-coffee",
      "kind": "case",
      "marks": 8,
      "level": "average",
      "passage": "Read the extract from Text B.\nCoffee farmers are struggling. Prices have fallen sharply: in one region, a sack that once earned enough to feed a family for a week now pays for two days. Many farmers' children are leaving for the cities. As one grower told me, \"There is no future here for them.\" Extreme weather is also ruining harvests.",
      "parts": [
        {
          "kind": "grid",
          "id": "cutting-examples.p-st-coffee-1",
          "question": "Idea or support?",
          "columns": [
            "Idea",
            "Support"
          ],
          "rows": [
            {
              "label": "Prices have fallen sharply",
              "answer": [
                0
              ]
            },
            {
              "label": "A sack once fed a family for a week",
              "answer": [
                1
              ]
            },
            {
              "label": "\"There is no future here for them\"",
              "answer": [
                1
              ]
            },
            {
              "label": "Extreme weather ruins harvests",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Keep ideas, cut support.",
          "marks": 4
        },
        {
          "kind": "tap",
          "id": "cutting-examples.p-st-coffee-2",
          "question": "Tap the grower's quotation, which a summary should cut.",
          "text": "As one grower told me, \"[There is no future here for them].\"",
          "explanation": "Quotations are support.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "cutting-examples.p-st-coffee-3",
          "question": "Write the problems facing coffee farmers as three concise summary points. [3]",
          "modelAnswer": "Coffee prices have dropped steeply.\nYoung people are leaving farming for the cities.\nBad weather is destroying crops.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
