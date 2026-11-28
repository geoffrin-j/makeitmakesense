import type { Topic } from "../../schema";

export const impactOfBias: Topic = {
  id: "impact-of-bias",
  title: "The impact of bias",
  summary: "Going beyond spotting bias to explaining its impact: how loaded language, selection, omission, ordering, quotations and images steer readers, and evaluating how reliable a text is.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Two reports of the same protest. Report A quotes three angry shop owners and one protester. Report B quotes three protesters and one shop owner."],
      question: {
        kind: "mcq",
        id: "impact-of-bias.hook",
        question: "How might each report affect its readers?",
        options: [
          { text: "Readers of A are likely to side with the shop owners; readers of B with the protesters", correct: true, feedback: "Yes. Who gets quoted, and how often, steers sympathy without a single opinion being stated." },
          { text: "Both will have the same effect", feedback: "The balance of voices differs." },
          { text: "Quotations can't be biased", feedback: "Choosing which to include is a form of bias." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Subtle forms of bias:** **selection** (which facts and voices appear), **omission** (what's left out), **ordering** (what comes first or last), **quotation choice**, **headlines and images** that frame the story, and **labels** (*freedom fighters* or *rebels*).",
        "**Impact:** bias shapes which side readers sympathise with, what they think the problem is, and what they think should happen.",
      ],
    },
    {
      type: "name-it",
      term: "Impact of bias",
      statement: "Bias works through selection, omission, ordering, loaded labels, chosen quotations and framing images. Analysing its impact means explaining how these choices steer the reader's opinion, and evaluating the text's reliability and what a fairer version would include.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "impact-of-bias.label",
        question: "One report calls a group \"campaigners\"; another calls them \"troublemakers\". What is the impact?",
        options: [
          { text: "The labels frame the same people as admirable or as a nuisance before any facts are given", correct: true, feedback: "Yes. Labels set the reader's attitude." },
          { text: "No impact: they're just names", feedback: "Labels carry strong connotations." },
          { text: "They mean the same thing", feedback: "Their connotations are opposite." },
          { text: "It only matters in fiction", feedback: "It matters especially in news." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Evaluating reliability:** Who wrote it and why? Are sources named? Is evidence specific and checkable? Are other views included? Is it recent?",
        "**Write about impact like this:** *By quoting only the shop owners, the report presents the protest as purely disruptive, leading readers to see the protesters as the problem.*",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The article is biased because it uses facts.\""],
      question: {
        kind: "mcq",
        id: "impact-of-bias.facts",
        question: "What's wrong with this?",
        options: [
          { text: "Facts aren't bias in themselves: the issue is which facts are selected or left out, and how they're presented", correct: true, feedback: "Yes. Explain the selection, not the existence, of facts." },
          { text: "Nothing", feedback: "Using facts doesn't make a text biased." },
          { text: "Articles never use facts", feedback: "They usually do." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain the impact: a headline reads \"Council Wastes Millions on Pointless Bridge\". The article doesn't mention that the old bridge was unsafe.",
      steps: [
        "Loaded words: \"wastes\", \"pointless\" frame the spending as foolish.",
        "Omission: the safety problem, which would justify the cost, is left out.",
        "Impact: readers are led to see the council as wasteful; the text is unreliable because a key fact is missing.",
      ],
      answer: "The loaded words \"wastes\" and \"pointless\" frame the bridge as a foolish expense, and by omitting that the old bridge was unsafe, the article removes the main justification. Readers are steered to blame the council, which makes the article unreliable.",
    },
    {
      type: "explain-it",
      id: "impact-of-bias.teach",
      prompt: "Teach it: describe three subtle forms of bias and their impact on readers.",
      modelAnswer:
        "Selection and omission: choosing only facts and quotations that support one side leads readers to believe that side without seeing the full picture. Loaded labels: calling people 'campaigners' or 'troublemakers' sets the reader's attitude before any facts. Ordering and framing: putting one view first, or using a dramatic headline or image, shapes how everything after it is read.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "impact-of-bias.exam-sort",
          question: "Which form of bias is it?",
          columns: ["Selection", "Omission", "Loaded label"],
          rows: [
            { label: "Only quoting supporters of a plan", answer: [0] },
            { label: "Not mentioning that a cheaper option existed", answer: [1] },
            { label: "Calling a strike \"chaos\"", answer: [2] },
          ],
          explanation: "Bias takes many forms.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "impact-of-bias.exam-tap",
          question: "Tap the label that frames the people negatively.",
          text: "Dozens of [protest mobs] gathered outside the factory gates on Monday.",
          explanation: "Mobs suggests disorder and threat.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "impact-of-bias.exam-short",
          question: "Give three questions you could ask to judge how reliable a news article is. [3]",
          modelAnswer: "Who wrote it, and might they gain from a particular view?\nAre sources and evidence named and checkable?\nDoes it include more than one side of the story?",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Omission", meaning: "Leaving out information that would change the reader's view." },
        { term: "Framing", meaning: "Presenting a story in a way that shapes how it is understood." },
      ],
      points: [
        "Forms: selection, omission, ordering, labels, quotations, headlines, images.",
        "Impact: steers sympathy, blame and conclusions.",
        "Reliability: author, sources, evidence, balance, date.",
      ],
      mistakes: ["Don't say a text is biased just because it contains facts."],
      examTips: ["Explain how the bias affects the reader, not just that it exists."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "impact-of-bias.p-omission",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is omission?",
      "options": [
        {
          "text": "Leaving out information that would change the reader's view",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Spelling mistakes",
          "feedback": "No."
        },
        {
          "text": "A long headline",
          "feedback": "No."
        },
        {
          "text": "Using too many facts",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "impact-of-bias.p-label",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A report calls protesters \"a mob\". What is the impact?",
      "options": [
        {
          "text": "No impact",
          "feedback": "Labels carry strong connotations."
        },
        {
          "text": "It's neutral",
          "feedback": "It isn't."
        },
        {
          "text": "Readers see them as disorderly and threatening before any facts",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Readers admire them",
          "feedback": "The opposite."
        }
      ]
    },
    {
      "id": "impact-of-bias.p-reliable",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which source is likely to be most reliable on the safety of a new medicine?",
      "options": [
        {
          "text": "An advert by the company selling it",
          "feedback": "They gain from praise."
        },
        {
          "text": "A celebrity's opinion",
          "feedback": "Not expert evidence."
        },
        {
          "text": "An independent study published with its methods and data",
          "correct": true,
          "feedback": "Yes. Checkable and independent."
        },
        {
          "text": "An anonymous social media post",
          "feedback": "Can't be checked."
        }
      ]
    },
    {
      "id": "impact-of-bias.p-tap-frame",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two loaded words in the headline.",
      "text": "Council [Squanders] Cash on [Pointless] Bridge",
      "explanation": "Both frame the decision negatively.",
      "form": "tap"
    },
    {
      "id": "impact-of-bias.p-sort-bias",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which form of bias?",
      "columns": [
        "Selection",
        "Omission",
        "Loaded label"
      ],
      "rows": [
        {
          "label": "Quoting only angry residents",
          "answer": [
            0
          ]
        },
        {
          "label": "Calling a strike \"chaos\"",
          "answer": [
            2
          ]
        },
        {
          "label": "Not mentioning the old bridge was unsafe",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Bias takes many forms.",
      "form": "table"
    },
    {
      "id": "impact-of-bias.p-fix-neutral",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite neutrally: \"The reckless council wasted money on the bridge.\"",
      "fields": [
        {
          "answers": [
            "The council spent money on the bridge.",
            "The council spent money on a bridge."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Remove loaded words.",
      "form": "fix"
    },
    {
      "id": "impact-of-bias.p-short-impact",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A report quotes only people who support a new factory. What is the impact on readers? [2]",
      "modelAnswer": "Readers only hear one side, so the factory seems popular and beneficial.\nThey may not realise there are objections, so their view is shaped unfairly.",
      "form": "short"
    },
    {
      "id": "impact-of-bias.p-write-two",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write two headlines for the same event (a school closing early because of snow): one neutral, one biased. Explain the difference in one sentence. [4]",
      "modelAnswer": "Writes a neutral headline.\nWrites a biased headline with a loaded word.\nBoth describe the same event.\nExplains how the loaded word changes the reader's view.",
      "form": "writing"
    },
    {
      "id": "impact-of-bias.p-st-report",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the report.\n\"Angry residents slammed the council's ugly new car park yesterday. 'It's a disgrace,' said one. The council said it would ease traffic.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "impact-of-bias.p-st-report-1",
          "question": "Tap the two loaded words.",
          "text": "Angry residents [slammed] the council's [ugly] new car park yesterday.",
          "explanation": "Slammed and ugly are emotive.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "impact-of-bias.p-st-report-2",
          "question": "Where is the council's view placed?",
          "options": [
            {
              "text": "In the headline",
              "feedback": "No."
            },
            {
              "text": "At the very end, briefly",
              "correct": true,
              "feedback": "Yes. Its position reduces its impact."
            },
            {
              "text": "Nowhere",
              "feedback": "It's there, briefly."
            },
            {
              "text": "First",
              "feedback": "It comes last."
            }
          ]
        },
        {
          "kind": "written",
          "id": "impact-of-bias.p-st-report-3",
          "question": "Explain how the report's structure affects readers. [2]",
          "modelAnswer": "Opening with angry residents and a strong quotation sets readers against the car park.\nThe council's reason comes last and briefly, so it has little chance to persuade.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
