import type { HighlightSegment, Topic } from "../../schema";

// 0500 Paper 1 Question 2(b) (R2, R3): "Assess the writer's attitude towards…". The specimen mark scheme credits
// several sides of one attitude (e.g. frustrated, excited, admiring, defensive, accepting limitations, sentimental).
// Notes, then a workshop (docs/english.md).

const SEGMENTS: HighlightSegment[] = [
  { para: true, kind: "other", text: "Every few years, someone announces the death of the printed book.", note: "Reports what others claim: no attitude of the writer's yet." },
  { idea: 4, kind: "idea", text: "E-readers were going to finish it off; then phones; now audiobooks.", note: "Side 4: mocking the predictions. The weary list makes them sound like the same mistake again and again." },
  { idea: 5, kind: "idea", text: "Yet here I am, on a crowded train, turning the pages of a battered paperback, and I am not alone.", note: "Side 5: defiant confidence: printed books are still alive." },
  { para: true, idea: 1, kind: "idea", text: "I love printed books shamelessly.", note: "Side 1: open, passionate love of printed books." },
  { idea: 1, kind: "support", text: "I love the weight of them, the smell of a new one and the pencil notes left in a second-hand one by a stranger decades ago.", note: "More of side 1: the loving sensory detail." },
  { kind: "other", text: "Most bookshops arrange their shelves by subject and author.", note: "A plain fact: it shows no attitude." },
  { para: true, idea: 3, kind: "idea", text: "I will admit that e-readers have real advantages.", note: "Side 3: a fair concession. *I will admit* gives ground while staying on the side of print." },
  { kind: "other", text: "They are light, they can hold a thousand books, and they let readers enlarge the text.", note: "Facts about e-readers: they explain the concession, but the attitude is in *I will admit*." },
  { idea: 3, kind: "support", text: "I would never deny anyone those benefits, least of all readers with poor eyesight.", note: "More of side 3: fair-minded and sympathetic." },
  { para: true, idea: 4, kind: "idea", text: "But the prophets of doom have been wrong for twenty years, and they will go on being wrong.", note: "Side 4: scorn for the doom-mongers. *Prophets of doom* mocks them." },
  { kind: "other", text: "Sales of printed books have stayed steady in many countries.", note: "Evidence, stated plainly: a fact, not the writer's attitude." },
  { para: true, idea: 2, kind: "idea", text: "My father read to me from a red hardback of fairy tales, its corners chewed by our dog. I still have it.", note: "Side 2: nostalgia: a treasured memory." },
  { idea: 2, kind: "support", text: "No file on a screen will ever mean as much.", note: "More of side 2: deep emotional attachment." },
  { para: true, idea: 5, kind: "support", text: "So let the predictions continue. I will be on the train, turning pages.", note: "More of side 5: a defiant, confident ending." },
];
const TEXT_B = SEGMENTS.map((s, i) => (i && s.para ? "\n\n" : i ? " " : "") + s.text).join("");

export const assessingAttitude: Topic = {
  id: "assessing-attitude",
  title: "Identifying a writer's attitude",
  summary: "Working out a writer's attitude across a whole text for Question 2(b): tracking the writer's judging words, admissions and dismissals, recognising that an attitude can have several sides (passionate but fair), and naming each side precisely.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What Question 2(b) asks",
          text: "Question 2(b) asks you to **assess the writer's attitude** towards something in **Text B**, the summary text, using three details. It's worth 5 marks. *Assess* means judge the overall view and its different sides.\nReal attitudes have **layers**. A writer can be excited about an idea, honest about its problems and scornful of its opponents, all at once. The specimen mark scheme credits all of these: frustrated, excited, admiring, defensive, accepting limitations, sentimental.",
        },
        {
          heading: "Where attitude shows",
          text: "- **Praise or excitement:** *remarkable, extraordinary, a breakthrough, I love*.\n- **Frustration:** *disappointingly, still, yet again*.\n- **Concession** (admitting a weakness while staying on one side): *admittedly, of course, it's true that, I will admit*.\n- **Dismissing opponents:** *critics complain*, *so-called experts*, *prophets of doom*.\n- **Emotion:** sentimental memories, hopeful or fearful images of the future.\nFacts and other people's views are not the writer's attitude, unless the writer judges them.",
        },
        {
          heading: "The method",
          text: "1. Read Text B a second time just for the writer's **own judging words**.\n2. Sort them into **sides**: what does the writer love, admit, resent, mock?\n3. Name each side with a **precise word**: *nostalgic*, *scornful*, *fair*, *frustrated*, not just *positive*.\n4. Sum up: an **overall judgement** with its layers, e.g. *passionate about X but fair about its rivals*.",
        },
        {
          heading: "The new metro",
          tone: "example",
          text: "Text: *After a decade of delays, the city finally has its metro, and what a triumph it is. Yes, the fares are steep, and yes, the stations are ugly. But anyone who has stood for an hour in a traffic jam will forgive a great deal. Those who opposed it should take a ride.*\n- Frustration at the past: *after a decade of delays*, *finally*.\n- Delight now: *what a triumph it is*.\n- Realistic about faults: *Yes, the fares are steep*.\n- Confident dismissal of opponents: *should take a ride*.\nOverall: **delighted with the metro and realistic about its faults, after years of frustration; confident its critics were wrong.**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Ask what the writer wants the reader to think, and which words push you there.\n- A concession (*I will admit*) shows fairness: it's still on the writer's side, not against it.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Summarising the content instead of the writer's view.\n- Naming only one side of a mixed attitude.\n- Taking a reported view or a plain fact as the writer's attitude.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Concession", meaning: "Admitting a weakness in your own side (*admittedly*, *of course*) while still supporting it." },
        { term: "Assess", meaning: "Judge the overall attitude and its different sides, with evidence." },
      ],
      points: [
        "Attitudes have layers: excited but realistic, supportive but frustrated.",
        "Signals: praise, frustration, concession, dismissing critics, emotion.",
        "Separate the writer's view from facts and reported views.",
        "Ask what the writer wants the reader to think.",
      ],
      mistakes: ["Summarising content instead of the writer's view.", "Naming only one side of a mixed attitude."],
      examTips: ["Read Text B a second time just for the writer's own judging words."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full opinion piece. Find where each side of the writer's attitude shows, then name the attitude precisely.",
    },
    {
      type: "read",
      label: "Text B",
      title: "In praise of paper",
      intro: "Read Text B once for the gist. It stays one tap away at the top of the screen.",
      text: TEXT_B,
      task: "**Question 2(b):** Assess the writer's attitude towards printed books.",
    },
    {
      type: "highlight",
      id: "assessing-attitude.highlight",
      prompt: "Tap every sentence that shows the **writer's own attitude**. Leave out plain facts and other people's claims. The attitude has 5 different sides.",
      segments: SEGMENTS,
      ideas: ["Passionate love of printed books", "Nostalgia and emotional attachment", "Fair concession to e-readers", "Scorn for predictions of the book's death", "Defiant confidence"],
    },
    {
      type: "try",
      label: "Step 2 · Sum it up",
      question: {
        kind: "mcq",
        id: "assessing-attitude.overall",
        question: "Which overall judgement is most precise?",
        options: [
          { text: "Passionately devoted to printed books and sure they will survive, while fair about e-readers' advantages and scornful of those who predict print's death", correct: true, feedback: "Yes. It names the main view and its layers." },
          { text: "Positive about books", feedback: "True but vague: it misses the concession and the scorn." },
          { text: "Against e-readers", feedback: "The writer admits e-readers have real advantages." },
          { text: "Nostalgic about childhood", feedback: "Only one side, and the text is about books, not childhood." },
        ],
      },
    },
    {
      type: "try",
      label: "Step 3 · Name the sides",
      messages: ["Now in your own sentences: the attitude, its sides, and a short quotation for each."],
      question: {
        kind: "written",
        id: "assessing-attitude.sides",
        question: "Assess the writer's attitude towards printed books. Name three sides of the attitude and support each with a short quotation. [3]",
        modelAnswer:
          "The writer passionately loves printed books, saying \"I love printed books shamelessly\".\nThey are fair about e-readers, admitting they \"have real advantages\".\nThey scorn those who predict the book's death, calling them \"prophets of doom\".",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "assessing-attitude.teach",
      prompt: "Teach it: how do you work out a writer's attitude across a whole text?",
      modelAnswer:
        "Track the writer's own words through the text: praise or excitement, frustration, concessions like 'admittedly' that accept a weakness while staying on one side, dismissive words about opponents, and emotional or sentimental images. Separate the writer's view from the facts and other people's views they report. Then name the attitude precisely, including its different sides, such as supportive but realistic about the problems.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "assessing-attitude.exam-sort",
          question: "Which side of the writer's attitude does each phrase show?",
          columns: ["Excitement", "Concession", "Dismissing critics"],
          rows: [
            { label: "\"an extraordinary breakthrough\"", answer: [0] },
            { label: "\"it is true that costs remain high\"", answer: [1] },
            { label: "\"the usual doom-mongers complain\"", answer: [2] },
          ],
          explanation: "Three layers of one attitude.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "assessing-attitude.exam-tap",
          question: "Tap the word that shows the writer admitting a weakness in the plan they support.",
          text: "The plan will transform the valley. [Admittedly], it will take years to complete.",
          explanation: "*Admittedly* concedes a point.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "assessing-attitude.exam-short",
          question: "Text: *Disappointingly, few councils have tried rooftop gardens, though the handful that have report remarkable results.* Assess the writer's attitude to rooftop gardens. [2]",
          modelAnswer: "The writer strongly supports rooftop gardens, praising their \"remarkable results\".\nThey are frustrated that so few councils use them, as \"Disappointingly\" shows.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "assessing-attitude.p-full-q2-car-free",
      "kind": "case",
      "marks": 20,
      "level": "easy",
      "passage": "Read Text B, *Taking back the streets*, an opinion article, and answer Question 2.\n\n(1) Ten years ago, the main square of my city was a car park with a fountain nobody could reach. Today it is full of café tables, children on scooters and old men playing chess. The change came when the council banned private cars from the centre, and I have yet to meet anyone who wants them back, apart from a few people who seem to have mistaken shouting for an argument.\n\n(2) The first gain was the air. With fewer engines running, the fumes that once hung over the square have largely gone, and people with asthma say they can finally walk through the centre without coughing. The noise has gone too: you can hear birds, conversations, even the fountain.\n\n(3) Walking became safer, especially for children and older people, who no longer have to dodge vans at every corner. Many more people now cycle, which keeps them fitter. Buses, freed from traffic jams, run on time for once.\n\n(4) Shopkeepers were the loudest objectors. Customers, they warned, would never come if they couldn't park outside. In fact, most found the opposite: people on foot linger, look in windows and come back more often. Several empty shops have reopened as bakeries and bookshops.\n\n(5) None of this was free of problems. Deliveries had to be moved to early mornings, and disabled drivers needed special permits, which took far too long to arrive. Some residents on the edge of the zone complain that traffic has simply moved to their streets, and they deserve to be heard.\n\n(6) But the critics who predicted the death of the city centre were spectacularly wrong. Our square is alive again. Other cities should stop debating and start digging up their car parks.",
      "parts": [
        {
          "kind": "written",
          "id": "assessing-attitude.p-full-q2-car-free-1",
          "question": "According to Text B, what have been the benefits of banning cars from the city centre?\nUse continuous writing (not note form) and use your own words as far as possible. Your summary should not be more than 120 words. Up to 10 marks are available for reading and up to 5 marks for writing. [15]",
          "modelAnswer": "1 public space returned to people: cafés, play and games instead of parked cars\n2 cleaner air because fewer engines run\n3 people with breathing problems can walk through without coughing\n4 much quieter: people can hear birds and conversation\n5 safer walking, especially for children and older people\n6 more people cycle, so they are fitter\n7 buses are no longer stuck in traffic, so they run on time\n8 pedestrians stay longer and return more often to shops\n9 empty shops have reopened\n10 the centre feels lively and well used again\nWriting: continuous sentences, not notes, in your own words as far as possible.\nWriting: ideas grouped and organised clearly, not just in the text's order.\nWriting: concise, no more than 120 words, with no introduction, examples or comment.\nWriting: clear, accurate expression that someone who hasn't read Text B could follow.\nWriting: a range of precise, appropriate vocabulary.",
          "marks": 15,
          "wordLimit": 120,
          "source": "Read Text B, *Taking back the streets*, an opinion article, and answer Question 2.\n\n(1) Ten years ago, the main square of my city was a car park with a fountain nobody could reach. Today it is full of café tables, children on scooters and old men playing chess. The change came when the council banned private cars from the centre, and I have yet to meet anyone who wants them back, apart from a few people who seem to have mistaken shouting for an argument.\n\n(2) The first gain was the air. With fewer engines running, the fumes that once hung over the square have largely gone, and people with asthma say they can finally walk through the centre without coughing. The noise has gone too: you can hear birds, conversations, even the fountain.\n\n(3) Walking became safer, especially for children and older people, who no longer have to dodge vans at every corner. Many more people now cycle, which keeps them fitter. Buses, freed from traffic jams, run on time for once.\n\n(4) Shopkeepers were the loudest objectors. Customers, they warned, would never come if they couldn't park outside. In fact, most found the opposite: people on foot linger, look in windows and come back more often. Several empty shops have reopened as bakeries and bookshops.\n\n(5) None of this was free of problems. Deliveries had to be moved to early mornings, and disabled drivers needed special permits, which took far too long to arrive. Some residents on the edge of the zone complain that traffic has simply moved to their streets, and they deserve to be heard.\n\n(6) But the critics who predicted the death of the city centre were spectacularly wrong. Our square is alive again. Other cities should stop debating and start digging up their car parks."
        },
        {
          "kind": "written",
          "id": "assessing-attitude.p-full-q2-car-free-2",
          "question": "Assess the writer's attitude towards the car-free city centre. Use three details from Text B to support your answer. [5]",
          "modelAnswer": "The writer strongly supports the car-free centre and is delighted with the change.\nThey mock opponents as people who \"mistaken shouting for an argument\", showing impatience with them.\nThey are fair about some problems, admitting \"None of this was free of problems\" and that edge residents \"deserve to be heard\".\nThey are scornful of critics who were \"spectacularly wrong\" about the centre dying.\nThe urgent final command to \"start digging up their car parks\" shows passionate, confident support.",
          "marks": 5
        }
      ],
      "form": "full"
    },
    {
      "id": "assessing-attitude.p-admittedly",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Admittedly, the new bridge is expensive.* What does *admittedly* show?",
      "options": [
        {
          "text": "The writer supports the bridge but accepts a weakness",
          "correct": true,
          "feedback": "Yes. A concession."
        },
        {
          "text": "The writer thinks it's cheap",
          "feedback": "They admit it's expensive."
        },
        {
          "text": "Nothing about attitude",
          "feedback": "It's a strong attitude signal."
        },
        {
          "text": "The writer is against the bridge",
          "feedback": "A concession gives ground; it doesn't switch sides."
        }
      ]
    },
    {
      "id": "assessing-attitude.p-precise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *Yet again, the council has promised to fix the roads. We have heard this before.* Which word best describes the writer's attitude?",
      "options": [
        {
          "text": "Nostalgic",
          "feedback": "Not about fond memories."
        },
        {
          "text": "Delighted",
          "feedback": "No praise here."
        },
        {
          "text": "Sceptical",
          "correct": true,
          "feedback": "Yes. *Yet again* and *heard this before* show doubt."
        },
        {
          "text": "Neutral",
          "feedback": "*Yet again* shows feeling."
        }
      ]
    },
    {
      "id": "assessing-attitude.p-layers",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *The festival is a joy: the music, the food, the crowds. Of course, the litter afterwards is a disgrace, and the organisers must do better. But those who want it banned have clearly never danced in the square at midnight.* Which assessment is most complete?",
      "options": [
        {
          "text": "Delighted by the festival, critical of the litter and the organisers, and dismissive of those who want a ban",
          "correct": true,
          "feedback": "Yes. Three sides."
        },
        {
          "text": "Positive about the festival",
          "feedback": "Only one side."
        },
        {
          "text": "Against the festival because of the litter",
          "feedback": "The writer still loves it."
        },
        {
          "text": "Angry with everyone",
          "feedback": "Too broad and inaccurate."
        }
      ]
    },
    {
      "id": "assessing-attitude.p-tap-praise",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows the writer's admiration.",
      "text": "The volunteers did a [remarkable] job of clearing the beach in a single day.",
      "explanation": "*Remarkable* is evaluative.",
      "form": "tap"
    },
    {
      "id": "assessing-attitude.p-tap-scorn",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that shows the writer scorns the opponents.",
      "text": "Wind farms are cheap and clean, whatever [the usual doom-mongers] may say.",
      "explanation": "*Doom-mongers* mocks them.",
      "form": "tap"
    },
    {
      "id": "assessing-attitude.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two phrases that show different sides of the writer's attitude: affection and impatience.",
      "text": "I adore this [scruffy, generous little town], but its council's [endless dithering] over the bypass is maddening.",
      "explanation": "*Scruffy, generous* is affectionate; *endless dithering* is impatient.",
      "form": "tap"
    },
    {
      "id": "assessing-attitude.p-sort-sides",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which side of the attitude does each phrase show?",
      "columns": [
        "Enthusiasm",
        "Concession",
        "Dismissing critics"
      ],
      "rows": [
        {
          "label": "\"a brilliant step forward\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"admittedly, it isn't cheap\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"the predictable grumbling of a few\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three sides of one attitude.",
      "form": "table"
    },
    {
      "id": "assessing-attitude.p-sort-word",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which precise attitude word fits each sentence?",
      "columns": [
        "Nostalgic",
        "Sceptical",
        "Scornful",
        "Ambivalent"
      ],
      "rows": [
        {
          "label": "\"Those long summers at my grandmother's still feel like home.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"The firm promises zero waste; we have heard such promises before.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"The so-called experts clearly haven't read the report.\"",
          "answer": [
            2
          ]
        },
        {
          "label": "\"The tower is magnificent, and a blot on the skyline.\"",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Precise words earn more than *positive* or *negative*.",
      "form": "table"
    },
    {
      "id": "assessing-attitude.p-fix-word-e",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the one word that means *doubtful, not easily convinced* (it begins with *s* and ends with *-ical*).",
      "fields": [
        {
          "answers": [
            "sceptical",
            "skeptical"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Sceptical* (British spelling).",
      "form": "fix"
    },
    {
      "id": "assessing-attitude.p-fix-word-d",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the one word that means *having mixed feelings* (it begins with *a*).",
      "fields": [
        {
          "answers": [
            "ambivalent"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Ambivalent*.",
      "form": "fix"
    },
    {
      "id": "assessing-attitude.p-short-attitude-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *What a wonderful idea the new night bus is! At last, students can get home safely.* What is the writer's attitude to the night bus? Support your answer. [2]",
      "modelAnswer": "The writer is delighted and strongly supports it, calling it \"wonderful\".\n\"At last\" shows relief after a long wait.",
      "form": "short"
    },
    {
      "id": "assessing-attitude.p-short-attitude-a",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Text: *The museum's new wing is, I admit, beautifully designed. But a building that charges families a day's wages to enter is not a museum for everyone.* Assess the writer's attitude to the new wing. [3]",
      "modelAnswer": "The writer admires the design, admitting it is \"beautifully designed\".\nThey are critical of the high price, a \"day's wages\" for families.\nOverall they disapprove because it excludes ordinary people: \"not a museum for everyone\".",
      "form": "short"
    },
    {
      "id": "assessing-attitude.p-short-attitude-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *Once again the ferry was cancelled. Islanders, endlessly patient, simply shrugged. The company, meanwhile, issued another statement full of regret and empty of plans.* Assess the writer's attitude to the ferry company and to the islanders. [3]",
      "modelAnswer": "The writer is frustrated with the company, as \"once again\" shows.\nThey are scornful of its statement, \"full of regret and empty of plans\".\nThey admire or sympathise with the islanders, who are \"endlessly patient\".",
      "form": "short"
    },
    {
      "id": "assessing-attitude.p-st-cafe",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract from Text B.\nThe new café on the corner is a delight. Its coffee is excellent and the staff remember your name. Admittedly, it can be noisy at lunchtime, but that hardly matters.",
      "parts": [
        {
          "kind": "mcq",
          "id": "assessing-attitude.p-st-cafe-1",
          "question": "What is the writer's main attitude to the café?",
          "options": [
            {
              "text": "Delighted",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Disappointed",
              "feedback": "The judgements are positive."
            },
            {
              "text": "Indifferent",
              "feedback": "*A delight* shows strong feeling."
            },
            {
              "text": "Sceptical",
              "feedback": "No doubt shown."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "assessing-attitude.p-st-cafe-2",
          "question": "Tap the word that admits a weakness.",
          "text": "[Admittedly], it can be noisy at lunchtime.",
          "explanation": "A concession.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "assessing-attitude.p-st-cafe-3",
          "question": "Give two details that show the writer likes the café. [2]",
          "modelAnswer": "It is \"a delight\" with \"excellent\" coffee.\nThe staff are friendly and \"remember your name\".",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "assessing-attitude.p-st-zoo",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract from Text B.\nI grew up visiting the city zoo, and I will always be grateful for the wonder it gave me. But wonder is not enough. Many of its animals pace small enclosures in a way that is painful to watch, and its so-called conservation work amounts to a few posters. Zoos that genuinely protect species deserve support; this one does not.",
      "parts": [
        {
          "kind": "written",
          "id": "assessing-attitude.p-st-zoo-1",
          "question": "Assess the writer's attitude to the city zoo. Support your answer with three details. [4]",
          "modelAnswer": "The writer has mixed feelings, but is mainly critical of the zoo.\nThey are nostalgic and grateful for the \"wonder\" it gave them as a child.\nThey are troubled by the animals' suffering, \"painful to watch\".\nThey are scornful of its \"so-called conservation work\", which is only \"a few posters\".",
          "marks": 4
        },
        {
          "kind": "tap",
          "id": "assessing-attitude.p-st-zoo-2",
          "question": "Tap the phrase that shows the writer is not against all zoos.",
          "text": "[Zoos that genuinely protect species deserve support]; this one does not.",
          "explanation": "The criticism is aimed at this zoo.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "assessing-attitude.p-st-zoo-3",
          "question": "What does *so-called* suggest?",
          "options": [
            {
              "text": "The work is excellent",
              "feedback": "The opposite."
            },
            {
              "text": "The writer is quoting a name",
              "feedback": "It's mockery."
            },
            {
              "text": "Nothing",
              "feedback": "It's a strong signal."
            },
            {
              "text": "The writer doesn't believe the work deserves to be called conservation",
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
