import type { Topic } from "../../schema";

export const cpuPerformance: Topic = {
  id: "cpu-performance",
  title: "CPU performance, instruction sets and embedded systems",
  summary: "Why one laptop is faster than another: cores, cache and clock speed. Plus the CPU's instruction set, and the tiny computers inside washing machines and cars.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Two laptops look identical. One has a 2.0 GHz dual-core CPU; the other a 3.5 GHz quad-core CPU."],
      question: {
        kind: "mcq",
        id: "cpu-performance.laptops",
        question: "Which is likely to run demanding software faster?",
        options: [
          { text: "The 3.5 GHz quad-core: a faster clock and more cores", correct: true, feedback: "Yes. Both the clock speed and the number of cores affect performance." },
          { text: "The 2.0 GHz dual-core, because it uses less power", feedback: "Lower power use can be good for battery life, but it won't make it faster." },
          { text: "They'd be the same: speed depends only on RAM", feedback: "RAM matters, but the CPU's clock, cores and cache matter too." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **clock** sends out regular pulses, and the CPU carries out instructions in time with them. Clock speed is measured in hertz: 3.5 GHz means 3.5 billion cycles a second. A faster clock means more instructions can be processed per second.",
        "A **core** is a complete processing unit (with its own ALU, CU and registers). A quad-core CPU has four, so it can process several instructions at the same time.",
        "**Cache** is a small amount of very fast memory inside or next to the CPU. It stores frequently used instructions and data, so the CPU doesn't have to fetch them from slower RAM as often. A larger cache means fewer slow fetches.",
      ],
    },
    {
      type: "name-it",
      term: "Factors affecting CPU performance",
      statement: "More cores: more instructions processed at the same time. Larger cache: more frequently used data and instructions stored close to the CPU, so fewer slower fetches from RAM. Faster clock speed: more FDE cycles per second.",
    },
    {
      type: "trap",
      messages: ["A student says: \"doubling the number of cores always doubles the speed.\""],
      question: {
        kind: "mcq",
        id: "cpu-performance.cores",
        question: "Why is that wrong?",
        options: [
          { text: "Not all tasks can be split between cores, and the cores must communicate, so the gain is usually less", correct: true, feedback: "Yes. More cores help most when the software can divide its work between them." },
          { text: "Cores make a computer slower", feedback: "More cores usually help; they just don't always double the speed." },
          { text: "Only the clock speed matters", feedback: "Cores, cache and clock speed all matter." },
          { text: "Each core needs its own computer", feedback: "All the cores sit inside one CPU." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Every CPU has an **instruction set**: the list of all the commands it can process. These commands are **machine code** (binary), such as load, add, store and jump. A program must be in that CPU's machine code to run on it.",
        "An **embedded system** is a computer system built into a larger device to perform one **dedicated function**: in a washing machine, a car's anti-lock brakes, a security system, a lighting system or a vending machine. A **general-purpose** computer, like a PC or laptop, can do many different jobs.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "cpu-performance.embedded",
        question: "Which is an embedded system?",
        options: [
          { text: "The controller in a microwave oven", correct: true, feedback: "Yes. It does one dedicated job: controlling the microwave." },
          { text: "A laptop", feedback: "A laptop is general-purpose: it runs many kinds of programs." },
          { text: "A desktop PC", feedback: "A PC is general-purpose." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Embedded systems are usually small, cheap to make, use little power and are reliable, because they do one job. But they are hard to upgrade, and a fault often means replacing the whole unit. Some can be updated over the internet, which also makes them a security risk.",
      ],
    },
    {
      type: "explain-it",
      id: "cpu-performance.teach",
      prompt: "Teach it: explain how the cache and the number of cores affect the performance of a CPU.",
      modelAnswer:
        "Cache is a small amount of very fast memory close to the CPU that stores frequently used instructions and data. A larger cache means more of them can be fetched quickly from cache rather than from slower RAM, so the CPU works faster. A core is a processing unit; with more cores, the CPU can process more instructions at the same time, so performance improves (if the software can share its work between the cores).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "cpu-performance.exam-instruction",
          question: "What is an instruction set?",
          options: [
            { text: "The list of all the commands a CPU can process, in machine code", correct: true, feedback: "Yes." },
            { text: "The set of programs installed on a computer", feedback: "That's software; an instruction set belongs to the CPU." },
            { text: "The rules for writing pseudocode", feedback: "Pseudocode isn't processed by a CPU." },
            { text: "The registers inside the CPU", feedback: "Registers store data; the instruction set lists commands." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "cpu-performance.exam-clock",
          question: "Explain how increasing the clock speed affects the performance of a CPU. [2]",
          modelAnswer: "The clock speed is the number of cycles per second (e.g. 3 GHz).\nA faster clock means more FDE cycles, so more instructions are processed per second.",
        },
        {
          format: "structured",
          kind: "written",
          id: "cpu-performance.exam-embedded",
          question: "Describe what is meant by an embedded system, and give two examples. [3]",
          modelAnswer: "An embedded system is a computer system built into a larger device to perform a dedicated function.\nExample: the controller in a washing machine.\nExample: a car's engine management system (or a vending machine, a security system).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Core", meaning: "A processing unit within the CPU; more cores can process more instructions at once." },
        { term: "Cache", meaning: "Small, very fast memory close to the CPU storing frequently used instructions and data." },
        { term: "Clock", meaning: "Sends regular pulses; the clock speed is the number of cycles per second." },
        { term: "Instruction set", meaning: "The list of all the commands (machine code) a CPU can process." },
        { term: "Embedded system", meaning: "A computer system inside a larger device, performing a dedicated function." },
      ],
      points: [
        "More cores, larger cache and faster clock speed all improve performance.",
        "Embedded: washing machines, cars, security systems, lighting systems, vending machines.",
        "General-purpose (PC, laptop): many different functions.",
      ],
      mistakes: [
        "Don't say cache is the same as RAM: it is much smaller and faster.",
        "Don't say more cores always doubles speed.",
      ],
      examTips: [
        "Explain the effect, not just the definition: \"so more instructions are processed per second\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cpu-performance.p-short-embedded",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two examples of devices that contain an embedded system.",
      "modelAnswer": "A washing machine.\nA car (or a vending machine, a security system, a lighting system, a microwave).",
      "form": "short"
    },
    {
      "id": "cpu-performance.p-desc-performance",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe three factors that affect the performance of a CPU.",
      "modelAnswer": "The number of cores: more cores can process more instructions at the same time.\nThe size of the cache: a larger cache stores more frequently used data close to the CPU.\nThe clock speed: a faster clock processes more instructions per second.",
      "form": "descriptive"
    },
    {
      "id": "cpu-performance.p-st-washing",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A washing machine contains an embedded system that controls each wash programme.",
      "parts": [
        {
          "kind": "written",
          "id": "cpu-performance.p-st-washing-1",
          "question": "State what is meant by an embedded system.",
          "modelAnswer": "A computer system built into a larger device to perform a dedicated function.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "cpu-performance.p-st-washing-2",
          "question": "Give two advantages of using an embedded system in the washing machine.",
          "modelAnswer": "It is small and cheap to produce.\nIt uses little power (and is reliable, because it does one job).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "cpu-performance.p-st-washing-3",
          "question": "Which of these is a general-purpose computer, not an embedded system?",
          "options": [
            {
              "text": "A laptop",
              "correct": true,
              "feedback": "Yes. It can run many different programs."
            },
            {
              "text": "A vending machine controller",
              "feedback": "That does one dedicated job."
            },
            {
              "text": "A home security system",
              "feedback": "That's embedded."
            },
            {
              "text": "A car's engine management system",
              "feedback": "That's embedded."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "cpu-performance.p-cache",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What does cache store?",
      "options": [
        {
          "text": "The start-up instructions",
          "feedback": "That's ROM."
        },
        {
          "text": "All the files on the computer",
          "feedback": "That's secondary storage."
        },
        {
          "text": "Web pages only",
          "feedback": "CPU cache holds any frequently used instructions and data."
        },
        {
          "text": "Frequently used instructions and data, close to the CPU",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "cpu-performance.p-def-instruction-set",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by an instruction set.",
      "modelAnswer": "A list of all the commands (in machine code) that can be processed by a CPU.",
      "form": "definition"
    },
    {
      "id": "cpu-performance.p-g-embedded",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show whether each is an embedded system or a general-purpose computer.",
      "columns": [
        "Embedded system",
        "General-purpose computer"
      ],
      "rows": [
        {
          "label": "A laptop",
          "answer": [
            1
          ]
        },
        {
          "label": "The controller in a dishwasher",
          "answer": [
            0
          ]
        },
        {
          "label": "A car's anti-lock braking system",
          "answer": [
            0
          ]
        },
        {
          "label": "A desktop PC",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Embedded systems do a dedicated job inside a device (dishwasher, brakes). Laptops and PCs are general-purpose.",
      "form": "table"
    },
    {
      "id": "cpu-performance.p-st-phone",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A phone company is designing a new smartphone. It is choosing a CPU.",
      "parts": [
        {
          "kind": "written",
          "id": "cpu-performance.p-st-phone-1",
          "question": "Explain how increasing the number of cores could improve the phone's performance.",
          "modelAnswer": "Each core can process instructions, so more instructions can be processed at the same time.\nSo tasks (or several apps) run faster, if the work can be shared between cores.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "cpu-performance.p-st-phone-2",
          "question": "State what is meant by the clock speed of the CPU.",
          "modelAnswer": "The number of (FDE) cycles the CPU can carry out per second (e.g. 3 GHz).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "cpu-performance.p-st-phone-3",
          "question": "A larger cache improves performance because…",
          "options": [
            {
              "text": "it stores the operating system permanently",
              "feedback": "The OS is stored on secondary storage; cache is temporary."
            },
            {
              "text": "it gives the phone more storage for photos",
              "feedback": "That's secondary storage."
            },
            {
              "text": "it makes the clock faster",
              "feedback": "Cache doesn't change the clock speed."
            },
            {
              "text": "frequently used data can be fetched from fast cache instead of slower RAM",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "cpu-performance.p-st-phone-4",
          "question": "The phone also contains embedded systems. State what is meant by an embedded system.",
          "modelAnswer": "A computer system built into a larger device to perform a dedicated function.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "cpu-performance.p-short-embedded-dis",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Give two disadvantages of embedded systems.",
      "modelAnswer": "They are difficult to upgrade, because they are built into the device.\nIf they fail, the whole unit may need replacing (and devices connected to the internet can be hacked).",
      "form": "short"
    },
  ],
  // practice-bank:end
};
