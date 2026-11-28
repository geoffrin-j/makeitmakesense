import type { Topic } from "../../schema";

export const artificialIntelligence: Topic = {
  id: "artificial-intelligence",
  title: "Artificial intelligence",
  summary: "A program that diagnoses car faults like a mechanic, and a spam filter that gets better every week. What AI is, expert systems and machine learning.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Your email's spam filter used to miss some junk mail. Each time you mark an email as spam, it gets better at catching similar ones."],
      question: {
        kind: "mcq",
        id: "artificial-intelligence.spam",
        question: "What is the filter doing?",
        options: [
          { text: "Learning from new data and adapting its own rules", correct: true, feedback: "Yes. That's machine learning." },
          { text: "Following exactly the same fixed rules forever", feedback: "Its behaviour changes as it gets more data: it learns." },
          { text: "Asking a human to read every email", feedback: "It decides by itself, using what it has learnt." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Artificial intelligence (AI)** is a branch of computer science dealing with the simulation of intelligent behaviours by computers.",
        "Its main characteristics: the **collection of data** and the **rules for using that data**; the **ability to reason**; and it can include the **ability to learn and adapt**.",
      ],
    },
    {
      type: "name-it",
      term: "Expert system",
      statement: "An expert system simulates the knowledge of a human expert. It has a knowledge base (facts), a rule base (rules for using the facts), an inference engine (applies the rules to the facts to reach conclusions) and an interface (for the user to enter information and see results).",
    },
    {
      type: "chat",
      messages: [
        "Using an expert system: the user answers questions through the **interface** (\"Does the engine make a noise when you start it?\"). The **inference engine** searches the **knowledge base** using the **rules** in the rule base, and asks further questions as needed. It reaches a conclusion (a diagnosis) and can explain how it got there.",
        "Examples: medical diagnosis, car fault diagnosis, mineral prospecting, financial advice, chess.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "artificial-intelligence.inference",
        question: "Which part of an expert system applies the rules to the facts to reach a conclusion?",
        options: [
          { text: "The inference engine", correct: true, feedback: "Yes." },
          { text: "The knowledge base", feedback: "The knowledge base stores the facts." },
          { text: "The interface", feedback: "The interface lets the user enter data and see results." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Machine learning** is when a program has the ability to automatically adapt its own processes and/or data. Instead of every rule being written by a programmer, it is trained on lots of data, finds patterns, and improves its performance as it gets more data.",
        "Examples: spam filters, product recommendations, face recognition, voice assistants, fraud detection.",
      ],
    },
    {
      type: "trap",
      messages: ["A car-repair expert system always gives the same advice for the same symptoms, and only changes when an engineer adds new rules."],
      question: {
        kind: "mcq",
        id: "artificial-intelligence.ml",
        question: "Is this machine learning?",
        options: [
          { text: "No: it doesn't adapt its own processes; people update its rules", correct: true, feedback: "Yes. Machine learning would change its own processes or data automatically." },
          { text: "Yes: all AI is machine learning", feedback: "Expert systems are AI, but this one doesn't learn by itself." },
          { text: "Yes, because it uses a computer", feedback: "Using a computer isn't enough; it must adapt by itself." },
          { text: "No, because it isn't AI at all", feedback: "An expert system is AI; it just isn't machine learning." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "artificial-intelligence.teach",
      prompt: "Teach it: explain how a medical expert system reaches a diagnosis, naming its four components.",
      modelAnswer:
        "The doctor enters the patient's symptoms through the interface, answering questions the system asks. The inference engine uses the rules in the rule base to search the knowledge base, which contains facts about diseases and symptoms gathered from human experts. The inference engine applies the rules to the facts, asking more questions where needed, and reaches the most likely diagnosis, which is shown through the interface, often with the reasoning and a probability.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "artificial-intelligence.exam-ml",
          question: "Which describes machine learning?",
          options: [
            { text: "A program that automatically adapts its own processes and/or data", correct: true, feedback: "Yes." },
            { text: "A program that only follows fixed rules", feedback: "Machine learning adapts as it gets new data." },
            { text: "A robot with a mechanical arm", feedback: "That's robotics." },
            { text: "Storing data in the cloud", feedback: "That's cloud storage." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "artificial-intelligence.exam-define",
          question: "State what is meant by artificial intelligence. [1]",
          modelAnswer: "A branch of computer science dealing with the simulation of intelligent behaviours by computers.",
        },
        {
          format: "structured",
          kind: "written",
          id: "artificial-intelligence.exam-components",
          question: "Name the four components of an expert system. [4]",
          modelAnswer: "A knowledge base.\nA rule base.\nAn inference engine.\nAn interface.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Artificial intelligence", meaning: "A branch of computer science dealing with the simulation of intelligent behaviours by computers." },
        { term: "Expert system", meaning: "AI that simulates a human expert: knowledge base, rule base, inference engine, interface." },
        { term: "Machine learning", meaning: "When a program can automatically adapt its own processes and/or data." },
      ],
      points: [
        "AI characteristics: collection of data and rules for using it; ability to reason; can include ability to learn and adapt.",
        "Knowledge base: facts. Rule base: rules. Inference engine: applies rules to facts. Interface: user input and output.",
        "Expert systems: medical diagnosis, car faults, prospecting, chess.",
        "Machine learning: spam filters, recommendations, face recognition, fraud detection.",
      ],
      mistakes: [
        "Don't say all AI learns by itself: expert systems may not.",
        "Don't mix up the knowledge base (facts) and the rule base (rules).",
      ],
      examTips: [
        "Learn the four expert-system components and what each does.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "artificial-intelligence.p-kb",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which part of an expert system stores the facts?",
      "options": [
        {
          "text": "The interface",
          "feedback": "It lets the user interact."
        },
        {
          "text": "The actuator",
          "feedback": "Expert systems don't need actuators."
        },
        {
          "text": "The inference engine",
          "feedback": "It applies rules to the facts."
        },
        {
          "text": "The knowledge base",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "artificial-intelligence.p-def-ai",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by artificial intelligence (AI).",
      "modelAnswer": "A branch of computer science dealing with the simulation of intelligent behaviours by computers.",
      "form": "definition"
    },
    {
      "id": "artificial-intelligence.p-g-components",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show which component of an expert system is described.",
      "columns": [
        "Knowledge base",
        "Rule base",
        "Inference engine",
        "Interface"
      ],
      "rows": [
        {
          "label": "Lets the user enter answers and see the result",
          "answer": [
            3
          ]
        },
        {
          "label": "Stores the facts",
          "answer": [
            0
          ]
        },
        {
          "label": "Applies the rules to the facts to reach a conclusion",
          "answer": [
            2
          ]
        },
        {
          "label": "Stores the rules for using the facts",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Interface: user input and output. Knowledge base: facts. Inference engine: reasons. Rule base: rules.",
      "form": "table"
    },
    {
      "id": "artificial-intelligence.p-st-chess",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A chess app uses artificial intelligence to play against the user.",
      "parts": [
        {
          "kind": "written",
          "id": "artificial-intelligence.p-st-chess-1",
          "question": "State two characteristics of AI.",
          "modelAnswer": "It collects data and has rules for using that data.\nIt has the ability to reason (and can learn and adapt).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "artificial-intelligence.p-st-chess-2",
          "question": "The app improves by analysing thousands of games it has played. What is this called?",
          "options": [
            {
              "text": "Robotics",
              "feedback": "Robotics is about robots."
            },
            {
              "text": "Encryption",
              "feedback": "Unrelated."
            },
            {
              "text": "Machine learning",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "An expert system's interface",
              "feedback": "The interface is for user input/output."
            }
          ]
        },
        {
          "kind": "written",
          "id": "artificial-intelligence.p-st-chess-3",
          "question": "Give one other example of where AI is used.",
          "modelAnswer": "Medical diagnosis (or spam filters, face recognition, voice assistants, recommendations).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "artificial-intelligence.p-ml-define",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which statement describes machine learning?",
      "options": [
        {
          "text": "The program controls a robot arm",
          "feedback": "That's robotics."
        },
        {
          "text": "The program can automatically adapt its own processes and/or data",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The program is stored in ROM",
          "feedback": "Unrelated to learning."
        },
        {
          "text": "The program only follows rules written by a programmer",
          "feedback": "That isn't learning."
        }
      ]
    },
    {
      "id": "artificial-intelligence.p-def-expert",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by an expert system.",
      "modelAnswer": "An AI system that simulates the knowledge and decision-making of a human expert in a particular field.",
      "form": "definition"
    },
    {
      "id": "artificial-intelligence.p-short-ml-example",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how a spam filter uses machine learning.",
      "modelAnswer": "It is trained on many emails labelled as spam or not spam, and finds patterns.\nWhen users mark new emails as spam, it adapts its own processes, so it gets better at detecting spam.",
      "form": "short"
    },
    {
      "id": "artificial-intelligence.p-desc-expert",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how an expert system is used to diagnose a fault in a car.",
      "modelAnswer": "The mechanic enters the symptoms through the interface, answering questions.\nThe inference engine uses the rules in the rule base to search the facts in the knowledge base.\nIt reaches a conclusion (the likely fault) and shows it through the interface, with possible solutions.",
      "form": "descriptive"
    },
    {
      "id": "artificial-intelligence.p-reason",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which feature allows an AI system to reach new conclusions from facts and rules it already has?",
      "options": [
        {
          "text": "A faster network",
          "feedback": "Speed doesn't create conclusions."
        },
        {
          "text": "The ability to reason",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A larger monitor",
          "feedback": "Hardware output doesn't reason."
        },
        {
          "text": "Encryption",
          "feedback": "Unrelated."
        }
      ]
    },
    {
      "id": "artificial-intelligence.p-def-inference",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the purpose of the inference engine in an expert system.",
      "modelAnswer": "It applies the rules in the rule base to the facts in the knowledge base to reach conclusions.",
      "form": "definition"
    },
    {
      "id": "artificial-intelligence.p-short-ml-vs-expert",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain one difference between an expert system and a machine learning system.",
      "modelAnswer": "An expert system uses a fixed knowledge base and rule base provided by human experts.\nA machine learning system automatically adapts its own processes and/or data as it receives new data.",
      "form": "short"
    },
    {
      "id": "artificial-intelligence.p-desc-medical",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A hospital is considering using an expert system to help doctors diagnose illnesses. Describe how the system would be used, and give one advantage and one disadvantage.",
      "modelAnswer": "The doctor enters the patient's symptoms through the interface; the inference engine applies the rule base to the knowledge base to suggest a diagnosis.\nThe system can ask further questions and explain its reasoning, with the probability of each possible illness.\nAdvantage: it can hold the knowledge of many experts and give consistent, fast advice.\nDisadvantage: it is only as good as its knowledge base and can't use common sense or notice things the doctor would.",
      "form": "descriptive"
    },
    {
      "id": "artificial-intelligence.p-g-ai-tf",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) to show whether each statement is true or false.",
      "columns": [
        "True",
        "False"
      ],
      "rows": [
        {
          "label": "All AI systems can learn by themselves",
          "answer": [
            1
          ]
        },
        {
          "label": "An expert system has a knowledge base and a rule base",
          "answer": [
            0
          ]
        },
        {
          "label": "Machine learning adapts its own processes and/or data",
          "answer": [
            0
          ]
        },
        {
          "label": "The interface of an expert system applies the rules",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Not all AI learns (expert systems may not). Expert systems have knowledge and rule bases. Machine learning adapts itself. The inference engine, not the interface, applies the rules.",
      "form": "table"
    },
    {
      "id": "artificial-intelligence.p-st-assistant",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A voice assistant answers spoken questions and recommends music.",
      "parts": [
        {
          "kind": "written",
          "id": "artificial-intelligence.p-st-assistant-1",
          "question": "Explain how the music recommendations use machine learning.",
          "modelAnswer": "The assistant collects data about the music the user plays and skips.\nIt automatically adapts its processes / data to recommend music the user is more likely to enjoy.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "artificial-intelligence.p-st-assistant-2",
          "question": "Which input device captures the user's questions?",
          "options": [
            {
              "text": "An actuator",
              "feedback": "That's output."
            },
            {
              "text": "A barcode scanner",
              "feedback": "That reads barcodes."
            },
            {
              "text": "A speaker",
              "feedback": "That's output."
            },
            {
              "text": "A microphone",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "artificial-intelligence.p-st-assistant-3",
          "question": "Give two characteristics of AI shown by the voice assistant.",
          "modelAnswer": "It collects data and has rules for using that data (to answer questions).\nIt can learn and adapt (or reason) from what the user does.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
