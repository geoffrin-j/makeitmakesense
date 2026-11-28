import type { Topic } from "../../schema";

// 0500 Paper 1 Question 2(b), 5 marks (R2, R3): "Assess the writer's attitude towards… Use three details from
// Text B to support your answer." Table C: 4–5 clear understanding with relevant support; 2–3 some understanding
// with some supporting detail; 1 limited understanding. Notes, then a workshop (docs/english.md).

const TEXT_B = `This term, our school tried something radical: no homework set on Fridays. For six weeks, students went home for the weekend with nothing to hand in on Monday. I confess I expected chaos.

What happened instead was quietly wonderful. Students arrived on Monday looking rested. Several told me they had read novels for pleasure, played football with cousins or simply slept. One shy student showed me a comic she had drawn over the weekend; it was brilliant.

The work did not suffer, either. Monday's lessons were livelier, and test results at the end of the trial were no worse than before. Some were better.

Of course, not everyone was convinced. A few parents worried their children would fall behind, and I understand why: exams are stressful, and parents want to help. Their concerns deserve a proper answer, not a dismissive wave.

Less deserving of respect are the commentators who insist that any reduction in homework is a sign of falling standards. Most of them have never spent a Friday afternoon in a classroom.

We will run the trial again next term, with older students too. I hope it becomes permanent. Rest, it turns out, is not the enemy of learning.`;

export const answering2b: Topic = {
  id: "answering-2b",
  title: "Answering Question 2(b)",
  summary: "Writing the 5-mark Question 2(b) answer: an opening judgement of the writer's attitude, three precise details from Text B each with a short quotation and what it shows, and an attitude that recognises its different sides, in about 8–10 minutes.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "How 2(b) is marked",
          text: "Question 2(b): *Assess the writer's attitude towards… Use three details from Text B to support your answer.* **5 marks**, marked in levels:\n- **4–5:** clear understanding of the writer's attitude, with relevant support from the text.\n- **2–3:** some understanding, with some supporting detail.\n- **1:** limited understanding.\nSo you need two things: a **precise, clear judgement** and **three details** that genuinely support it.",
        },
        {
          heading: "A shape that works",
          text: "1. **Judgement:** the overall attitude and its sides. *The writer is enthusiastic about X, though realistic about its problems.*\n2. **Detail 1** + what it shows.\n3. **Detail 2** + what it shows.\n4. **Detail 3** + what it shows, ideally a different side of the attitude.\nAbout 80–120 words, in 8–10 minutes, after the summary.",
        },
        {
          heading: "Choosing details",
          text: "- Pick the writer's **evaluative words**, the ones that judge: *wonderful*, *disappointingly*, *so-called*, *I confess*.\n- Keep quotations **short**: a word or phrase, embedded in your sentence.\n- A plain fact (*the trial lasted six weeks*) shows nothing unless the writer judges it.\n- Explain each detail: *which shows…*, *suggesting…*.",
        },
        {
          heading: "Rewilding",
          tone: "example",
          text: "Text (extract): *Rewilding is the most exciting idea in conservation for decades… Of course, farmers worry about their crops, and their concerns deserve a hearing. But the hand-wringing of tidy-minded critics should not stop us.*\n**The writer is an enthusiastic supporter of rewilding. They call it \"the most exciting idea in conservation for decades\", showing real excitement. They are fair to farmers, saying their worries \"deserve a hearing\", which suggests a balanced view. However, they mock other critics as \"tidy-minded\", showing impatience with objections they consider petty.**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Make your three details show different sides of the attitude: that proves \"clear understanding\".\n- Use precise attitude words: *sceptical, scornful, nostalgic, fair-minded, delighted*.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- A vague judgement: *the writer is positive*.\n- Listing quotations without saying what each shows.\n- Summarising the arguments, or giving your own opinion.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Evaluative word", meaning: "A word that judges, e.g. *shameful*, *remarkable*, *disappointingly*." }],
      points: [
        "5 marks: clear understanding of the attitude + relevant support.",
        "Open with a precise, two-sided judgement if the attitude has layers.",
        "Three details: short quotation + what it shows.",
        "Pick evaluative words, not plain facts.",
      ],
      mistakes: ["A vague judgement (*positive*).", "Listing quotations without explaining them.", "Giving your own opinion."],
      examTips: ["Spend about 8–10 minutes on 2(b), after the summary."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full Text B. Rate three answers to a 2(b) question, then write and redraft your own.",
    },
    {
      type: "read",
      label: "Text B",
      title: "Weekends off",
      intro: "Read Text B once for the gist. It stays one tap away at the top of the screen.",
      text: TEXT_B,
      task: "**Question 2(b):** Assess the writer's attitude towards the homework-free weekend. Use three details from Text B to support your answer.",
    },
    {
      type: "samples",
      id: "answering-2b.samples",
      prompt: "Three students' answers to this question. Rate each as an examiner would (5 marks).",
      scale: ["1 mark", "2–3 marks", "4–5 marks"],
      samples: [
        {
          name: "Answer A",
          text: "The writer likes the trial because students were rested and test results were no worse. Some parents were worried that children would fall behind. The school will run the trial again next term with older students.",
          level: 1,
          verdict: "Some understanding (the writer *likes* it), but most of it summarises the content. It doesn't show the layers of the attitude, and the details aren't used as evidence.",
        },
        {
          name: "Answer B",
          text: "The writer is positive. \"Quietly wonderful.\" \"It was brilliant.\" \"Some were better.\"",
          level: 0,
          verdict: "A vague judgement and three unexplained quotations. Limited understanding.",
        },
        {
          name: "Answer C",
          text: "The writer is delighted with the homework-free weekend, despite early doubts. They admit they \"expected chaos\", but call the result \"quietly wonderful\", showing surprised pleasure. They are fair to worried parents, whose concerns \"deserve a proper answer\", yet scornful of commentators who \"have never spent a Friday afternoon in a classroom\". Their hope that it \"becomes permanent\" shows strong support.",
          level: 2,
          verdict: "A precise, layered judgement (delighted, fair, scornful) with well-chosen short quotations, each explained.",
        },
      ],
    },
    {
      type: "try",
      label: "Your answer",
      messages: ["Now write your own answer, using the shape: judgement, then three explained details. Try to pick different details from Answer C."],
      question: {
        kind: "written",
        id: "answering-2b.write",
        question: "Assess the writer's attitude towards the homework-free weekend. Use three details from Text B to support your answer. [5]",
        modelAnswer:
          "The writer strongly supports the homework-free weekend and hopes it \"becomes permanent\".\nThey were doubtful at first, admitting \"I confess I expected chaos\".\nThey are delighted by the results, calling them \"quietly wonderful\" and a student's comic \"brilliant\".\nThey respect worried parents, saying their concerns \"deserve a proper answer\".\nThey are scornful of commentators who \"have never spent a Friday afternoon in a classroom\".",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "answering-2b.teach",
      prompt: "Teach it: how do you write a top-level answer to Question 2(b)?",
      modelAnswer:
        "Start with a precise judgement of the writer's overall attitude, including any different sides, for example enthusiastic but realistic. Then give three details from Text B, choosing the writer's evaluative words rather than plain facts, each as a short quotation with a brief explanation of what it shows about the attitude. Try to make the details show different sides, and keep it to around a hundred words.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "answering-2b.exam-sort",
          question: "Does each detail show the writer's attitude?",
          columns: ["Shows attitude", "Just a fact"],
          rows: [
            { label: "\"a shameful waste of public money\"", answer: [0] },
            { label: "\"the project began in 2019\"", answer: [1] },
            { label: "\"astonishingly, nobody was consulted\"", answer: [0] },
          ],
          explanation: "Evaluative words show attitude.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "answering-2b.exam-mcq",
          question: "Which opening judgement is strongest?",
          options: [
            { text: "The writer strongly supports the plan but is frustrated by how slowly it is happening.", correct: true, feedback: "Yes. Precise and two-sided." },
            { text: "The writer has an attitude.", feedback: "Says nothing." },
            { text: "The writer is positive.", feedback: "Vague." },
            { text: "I agree with the writer.", feedback: "Your view isn't asked for." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "answering-2b.exam-short",
          question: "Text: *Sadly, the beautiful old cinema is to close. Its owners blame falling audiences, and who can argue with the figures? Still, the town will be poorer without it.* Assess the writer's attitude to the closure, using two details. [3]",
          modelAnswer: "The writer is sad about the closure, calling it \"Sadly\" and the cinema \"beautiful\".\nThey accept the reasons are fair: \"who can argue with the figures?\"\nThey still feel it is a loss, as the town \"will be poorer without it\".",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "answering-2b.p-full-q2-phones",
      "kind": "case",
      "marks": 20,
      "level": "average",
      "passage": "Read Text B, *Should phones be banned in schools?*, an article by a teacher, and answer Question 2.\n\n(1) When our school banned phones last year, I expected a rebellion. Instead, after a week of grumbling, something remarkable happened: the corridors got louder. Students were talking to each other again.\n\n(2) The case for a ban is not hard to make. Phones are designed to grab attention, and a single notification can break a student's concentration for several minutes. Teachers spent lessons asking students to put them away, time that is now spent teaching.\n\n(3) There were less obvious gains too. Break times became more active: football and card games returned, and the library was busier than I had seen it in years. Without cameras everywhere, students worried less about embarrassing photos being shared, and reports of online bullying during the school day fell. Several told me, a little reluctantly, that they slept better once they stopped checking messages late into the night.\n\n(4) Yet I have doubts, and they are worth stating. Phones are also tools. Some students used them to check homework, look up words or record notes, and families who cannot afford a laptop rely on them. Parents, too, are uneasy about being unable to reach their children, especially on the journey home.\n\n(5) There is also the question of whether we are teaching anything. A ban protects students for six hours a day; it does not show them how to manage a device they will use for the rest of their lives. Self-control, surely, is a skill schools should help them build.\n\n(6) On balance, I would keep our ban, at least for younger students. The atmosphere in our school is happier and calmer. But I would want to see it paired with real lessons in using technology wisely, or we will have simply postponed the problem.",
      "parts": [
        {
          "kind": "written",
          "id": "answering-2b.p-full-q2-phones-1",
          "question": "According to Text B, what are the benefits of banning phones in school?\nUse continuous writing (not note form) and use your own words as far as possible. Your summary should not be more than 120 words. Up to 10 marks are available for reading and up to 5 marks for writing. [15]",
          "modelAnswer": "1 phones are designed to grab attention\n2 notifications break concentration\n3 teachers no longer waste lesson time telling students to put phones away\n4 students talk to each other face to face again\n5 break times are more active, with games and sport\n6 libraries are used more\n7 students worry less about embarrassing photos being shared\n8 less online bullying during the school day\n9 students sleep better when they stop late-night checking\n10 the school atmosphere is happier and calmer\nWriting: continuous sentences, not notes, in your own words as far as possible.\nWriting: ideas grouped and organised clearly, not just in the text's order.\nWriting: concise, no more than 120 words, with no introduction, examples or comment.\nWriting: clear, accurate expression that someone who hasn't read Text B could follow.\nWriting: a range of precise, appropriate vocabulary.",
          "marks": 15,
          "wordLimit": 120,
          "source": "Read Text B, *Should phones be banned in schools?*, an article by a teacher, and answer Question 2.\n\n(1) When our school banned phones last year, I expected a rebellion. Instead, after a week of grumbling, something remarkable happened: the corridors got louder. Students were talking to each other again.\n\n(2) The case for a ban is not hard to make. Phones are designed to grab attention, and a single notification can break a student's concentration for several minutes. Teachers spent lessons asking students to put them away, time that is now spent teaching.\n\n(3) There were less obvious gains too. Break times became more active: football and card games returned, and the library was busier than I had seen it in years. Without cameras everywhere, students worried less about embarrassing photos being shared, and reports of online bullying during the school day fell. Several told me, a little reluctantly, that they slept better once they stopped checking messages late into the night.\n\n(4) Yet I have doubts, and they are worth stating. Phones are also tools. Some students used them to check homework, look up words or record notes, and families who cannot afford a laptop rely on them. Parents, too, are uneasy about being unable to reach their children, especially on the journey home.\n\n(5) There is also the question of whether we are teaching anything. A ban protects students for six hours a day; it does not show them how to manage a device they will use for the rest of their lives. Self-control, surely, is a skill schools should help them build.\n\n(6) On balance, I would keep our ban, at least for younger students. The atmosphere in our school is happier and calmer. But I would want to see it paired with real lessons in using technology wisely, or we will have simply postponed the problem."
        },
        {
          "kind": "written",
          "id": "answering-2b.p-full-q2-phones-2",
          "question": "Assess the writer's attitude towards the school phone ban. Use three details from Text B to support your answer. [5]",
          "modelAnswer": "The writer, a teacher, mostly supports the ban but has mixed feelings.\nThey are pleasantly surprised by its effects, calling the change \"remarkable\".\nThey admit real doubts, saying \"I have doubts, and they are worth stating\" and that phones \"are also tools\".\nThey worry the ban teaches no self-control, as it only \"postponed the problem\".\nTheir conclusion \"On balance, I would keep our ban\" shows a careful, balanced judgement.",
          "marks": 5
        }
      ],
      "form": "full"
    },
    {
      "id": "answering-2b.p-full-q2-care-robots",
      "kind": "case",
      "marks": 20,
      "level": "difficult",
      "passage": "Read Text B, *Robots that care?*, an article, and answer Question 2.\n\n(1) In a care home I visited last spring, a small white robot rolled into the lounge, greeted each resident by name and suggested a quiz. Several people laughed; one woman patted its head. Robots like this are being tested in care homes in many countries, and they raise questions that deserve more than either excitement or panic.\n\n(2) Their supporters point to a real crisis. In many countries the number of older people is rising fast, while the number of carers is not. Staff are stretched thin, and robots could take on routine tasks, such as reminding residents to take medicine, carrying trays or lifting people safely.\n\n(3) Yet the concerns are serious. The most obvious is loneliness. A robot can repeat a name, but it cannot understand a life. If machines replace human contact rather than adding to it, residents may become more isolated, not less.\n\n(4) There are questions of privacy too. Many robots record sound and video to do their work, and residents, some of whom have memory problems, may not fully understand what is being collected or who can see it.\n\n(5) Then there is dignity. Being washed or fed by a machine may feel humiliating to some older people, who have every right to be cared for by another human being. Families, understandably, worry that cost-cutting managers will see robots as a cheap substitute for staff.\n\n(6) Robots are also expensive to buy and maintain, and when they break down, as machines do, residents who have come to depend on them could be left without help.\n\n(7) The carers I met were remarkable: patient, funny, endlessly kind. Robots may yet help them. But if we let machines take their place, we will have solved the wrong problem.",
      "parts": [
        {
          "kind": "written",
          "id": "answering-2b.p-full-q2-care-robots-1",
          "question": "According to Text B, what are the concerns about using robots in care homes?\nUse continuous writing (not note form) and use your own words as far as possible. Your summary should not be more than 120 words. Up to 10 marks are available for reading and up to 5 marks for writing. [15]",
          "modelAnswer": "1 robots cannot truly understand or connect with people\n2 replacing human contact could make residents lonelier\n3 robots record sound and video, threatening privacy\n4 residents with memory problems may not understand what is recorded\n5 it may be unclear who can see the recordings\n6 care from a machine may feel humiliating\n7 older people have a right to human care\n8 managers may use robots as a cheap replacement for staff\n9 robots are costly to buy and maintain\n10 breakdowns could leave dependent residents without help\nWriting: continuous sentences, not notes, in your own words as far as possible.\nWriting: ideas grouped and organised clearly, not just in the text's order.\nWriting: concise, no more than 120 words, with no introduction, examples or comment.\nWriting: clear, accurate expression that someone who hasn't read Text B could follow.\nWriting: a range of precise, appropriate vocabulary.",
          "marks": 15,
          "wordLimit": 120,
          "source": "Read Text B, *Robots that care?*, an article, and answer Question 2.\n\n(1) In a care home I visited last spring, a small white robot rolled into the lounge, greeted each resident by name and suggested a quiz. Several people laughed; one woman patted its head. Robots like this are being tested in care homes in many countries, and they raise questions that deserve more than either excitement or panic.\n\n(2) Their supporters point to a real crisis. In many countries the number of older people is rising fast, while the number of carers is not. Staff are stretched thin, and robots could take on routine tasks, such as reminding residents to take medicine, carrying trays or lifting people safely.\n\n(3) Yet the concerns are serious. The most obvious is loneliness. A robot can repeat a name, but it cannot understand a life. If machines replace human contact rather than adding to it, residents may become more isolated, not less.\n\n(4) There are questions of privacy too. Many robots record sound and video to do their work, and residents, some of whom have memory problems, may not fully understand what is being collected or who can see it.\n\n(5) Then there is dignity. Being washed or fed by a machine may feel humiliating to some older people, who have every right to be cared for by another human being. Families, understandably, worry that cost-cutting managers will see robots as a cheap substitute for staff.\n\n(6) Robots are also expensive to buy and maintain, and when they break down, as machines do, residents who have come to depend on them could be left without help.\n\n(7) The carers I met were remarkable: patient, funny, endlessly kind. Robots may yet help them. But if we let machines take their place, we will have solved the wrong problem."
        },
        {
          "kind": "written",
          "id": "answering-2b.p-full-q2-care-robots-2",
          "question": "Assess the writer's attitude towards robots in care homes. Use three details from Text B to support your answer. [5]",
          "modelAnswer": "The writer is cautious about care robots: open to them as helpers but opposed to them replacing people.\nThey are balanced, saying the issue deserves \"more than either excitement or panic\".\nThey take the concerns seriously, calling them \"serious\" and stressing loneliness, privacy and dignity.\nThey sympathise with families who \"understandably\" fear cost-cutting.\nThey deeply admire human carers as \"remarkable: patient, funny, endlessly kind\", concluding that replacing them would solve \"the wrong problem\".",
          "marks": 5
        }
      ],
      "form": "full"
    },
    {
      "id": "answering-2b.p-marks",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many marks is Question 2(b) worth?",
      "options": [
        {
          "text": "2",
          "feedback": "No."
        },
        {
          "text": "20",
          "feedback": "That's the whole of Question 2."
        },
        {
          "text": "15",
          "feedback": "That's 2(a)."
        },
        {
          "text": "5",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "answering-2b.p-detail",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which detail best supports *the writer admires the nurses*?",
      "options": [
        {
          "text": "There are twelve nurses on the ward",
          "feedback": "A fact."
        },
        {
          "text": "The ward opened in 2015",
          "feedback": "A fact."
        },
        {
          "text": "The nurses work night shifts",
          "feedback": "A fact with no judgement."
        },
        {
          "text": "They call the nurses' work \"tireless and quietly heroic\"",
          "correct": true,
          "feedback": "Yes. Evaluative words."
        }
      ]
    },
    {
      "id": "answering-2b.p-judgement",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which opening sentence for a 2(b) answer is strongest?",
      "options": [
        {
          "text": "The writer has opinions about the scheme.",
          "feedback": "Says nothing."
        },
        {
          "text": "The writer is positive.",
          "feedback": "Vague."
        },
        {
          "text": "I agree with the writer about the scheme.",
          "feedback": "Your view isn't asked for."
        },
        {
          "text": "The writer enthusiastically supports the scheme, while admitting it has been slow to start.",
          "correct": true,
          "feedback": "Yes. Precise and two-sided."
        }
      ]
    },
    {
      "id": "answering-2b.p-tap-concession",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the words where the writer admits a weakness in the plan they support.",
      "text": "The plan will save lives. [It is true that] it will cost more than expected.",
      "explanation": "A concession.",
      "form": "tap"
    },
    {
      "id": "answering-2b.p-tap-frustration",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that shows the writer's frustration.",
      "text": "[Disappointingly], only two schools have taken up the scheme so far.",
      "explanation": "*Disappointingly* shows frustration.",
      "form": "tap"
    },
    {
      "id": "answering-2b.p-tap-fact",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sentence that is a plain fact and shows no attitude.",
      "text": "The new stadium is a triumph of design. [It holds forty thousand people.] Its critics have simply run out of arguments.",
      "explanation": "Capacity is a fact; the other sentences judge.",
      "form": "tap"
    },
    {
      "id": "answering-2b.p-sort-attitude-fact",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Shows the writer's attitude, or just a fact?",
      "columns": [
        "Attitude",
        "Fact"
      ],
      "rows": [
        {
          "label": "\"a shameful waste of money\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"the bridge opened in May\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"astonishingly, nobody was consulted\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"the project cost two million\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Evaluative words show attitude.",
      "form": "table"
    },
    {
      "id": "answering-2b.p-fix-quote",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Text: *The plan is, frankly, a shambles.* Type the single word that shows the writer's attitude most strongly.",
      "fields": [
        {
          "answers": [
            "shambles"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Shambles* is a damning judgement.",
      "form": "fix"
    },
    {
      "id": "answering-2b.p-short-shape",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What two things does a top-level 2(b) answer need, according to the mark scheme? [2]",
      "modelAnswer": "A clear, precise understanding of the writer's attitude.\nRelevant supporting details from the text, explained.",
      "form": "short"
    },
    {
      "id": "answering-2b.p-short-improve",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student writes for 2(b): *The writer is positive. \"Great idea.\" \"Huge success.\" \"Well done.\"* Explain three ways to improve the answer. [3]",
      "modelAnswer": "Give a precise judgement instead of the vague word positive.\nExplain what each quotation shows about the attitude.\nChoose details that show different sides of the attitude, such as any doubts or criticisms.",
      "form": "short"
    },
    {
      "id": "answering-2b.p-short-2b",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Text: *Admittedly, the new school timetable has teething problems: lessons overrun and the canteen queues are long. But students are calmer, teachers say the longer lessons allow real depth, and attendance is up. Those calling for a return to the old system are, frankly, panicking too soon.* Assess the writer's attitude to the new timetable, using three details. [4]",
      "modelAnswer": "The writer strongly supports the new timetable while admitting some problems.\nThey concede it has \"teething problems\", which suggests they expect the problems to pass.\nThey stress its benefits, such as students being \"calmer\" and attendance being up.\nThey dismiss critics as \"panicking too soon\", showing confidence and impatience.",
      "form": "short"
    },
    {
      "id": "answering-2b.p-st-bridge",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the extract from Text B.\nAfter years of delays, the bridge has finally opened, and it is magnificent. Yes, it went over budget. Yes, the opening ceremony was absurdly long. But for the first time, villagers can reach the hospital in minutes rather than hours.",
      "parts": [
        {
          "kind": "grid",
          "id": "answering-2b.p-st-bridge-1",
          "question": "Which side of the attitude does each detail show?",
          "columns": [
            "Frustration",
            "Delight",
            "Concession"
          ],
          "rows": [
            {
              "label": "\"After years of delays… finally\"",
              "answer": [
                0
              ]
            },
            {
              "label": "\"it is magnificent\"",
              "answer": [
                1
              ]
            },
            {
              "label": "\"Yes, it went over budget\"",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Three sides.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "answering-2b.p-st-bridge-2",
          "question": "Assess the writer's attitude to the bridge in two sentences. [2]",
          "modelAnswer": "The writer is delighted with the bridge, calling it \"magnificent\", after frustration at the delays.\nThey admit its faults, such as going over budget, but think its benefit to villagers matters more.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "answering-2b.p-st-bridge-3",
          "question": "Why does the writer mention the hospital last?",
          "options": [
            {
              "text": "Because it is a fact with no attitude",
              "feedback": "Its placement shows what matters most."
            },
            {
              "text": "To end on the most important benefit, outweighing the faults",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "To complain about the hospital",
              "feedback": "No."
            },
            {
              "text": "To change the subject",
              "feedback": "It supports the main view."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
