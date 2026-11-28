import type { Topic } from "../../schema";

export const cpuFde: Topic = {
  id: "cpu-fde",
  title: "The CPU and the fetch–decode–execute cycle",
  summary: "Inside every phone and laptop, the CPU repeats three steps billions of times a second. Von Neumann architecture: the ALU, control unit, registers and buses, and the FDE cycle.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["You tap \"play\" on a game. Somewhere inside the phone, a chip has to work out what that tap means and what to do next."],
      question: {
        kind: "mcq",
        id: "cpu-fde.role",
        question: "Which part does that processing?",
        options: [
          { text: "The central processing unit (CPU)", correct: true, feedback: "Yes. The CPU processes instructions and data that are input, so that the result can be output." },
          { text: "The screen", feedback: "The screen is an output (and, for touch, input) device. Processing happens in the CPU." },
          { text: "The storage chip", feedback: "Storage holds programs and data; the CPU processes them." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **CPU** processes instructions and data that are input into the computer so that the result can be output. In most devices the CPU is a **microprocessor**: an integrated circuit on a single chip.",
        "Most computers use the **Von Neumann architecture**: instructions and data are both stored in the same memory (RAM), and the CPU fetches them one at a time.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Inside the CPU are two **units**. The **arithmetic logic unit (ALU)** does calculations and logic operations. The **control unit (CU)** decodes instructions and sends control signals to manage the other parts.",
        "There are **registers**, tiny fast stores: the **program counter (PC)** holds the address of the next instruction; the **memory address register (MAR)** holds the address being read from or written to; the **memory data register (MDR)** holds the data or instruction just fetched or to be written; the **current instruction register (CIR)** holds the instruction being decoded and executed; the **accumulator (ACC)** holds results from the ALU.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "cpu-fde.pc",
        question: "Which register holds the address of the next instruction to be fetched?",
        options: [
          { text: "The program counter (PC)", correct: true, feedback: "Yes. After each fetch it is incremented by 1, to point to the next instruction." },
          { text: "The accumulator (ACC)", feedback: "The ACC holds results of calculations." },
          { text: "The memory data register (MDR)", feedback: "The MDR holds the data or instruction itself, not the next address." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Buses** carry signals between the CPU and memory. The **address bus** carries addresses (one way: from the CPU to memory). The **data bus** carries data and instructions (both ways). The **control bus** carries control signals, such as read and write (both ways).",
      ],
    },
    {
      type: "name-it",
      term: "Fetch–decode–execute (FDE) cycle",
      statement: "Fetch: the address in the PC is copied to the MAR and sent along the address bus; the instruction at that address is sent along the data bus to the MDR, then copied to the CIR; the PC is incremented. Decode: the CU decodes the instruction in the CIR. Execute: the instruction is carried out (for example the ALU does a calculation and the result goes to the ACC).",
    },
    {
      type: "visual",
      visual: "fde-cycle",
      caption: "Step through one cycle. Watch which register changes and which bus is used at each step.",
    },
    {
      type: "trap",
      messages: ["During the fetch stage, an instruction arrives from RAM."],
      question: {
        kind: "mcq",
        id: "cpu-fde.mdr",
        question: "Which register does it go into first?",
        options: [
          { text: "The MDR, then it is copied to the CIR", correct: true, feedback: "Yes. Everything coming from memory arrives in the MDR first." },
          { text: "Straight into the CIR", feedback: "It arrives in the MDR first, then is copied to the CIR." },
          { text: "The MAR", feedback: "The MAR holds the address; the instruction itself goes to the MDR." },
          { text: "The PC", feedback: "The PC holds an address, not an instruction." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "cpu-fde.teach",
      prompt: "Teach it: describe the fetch stage of the fetch–decode–execute cycle, naming the registers and buses used.",
      modelAnswer:
        "The address of the next instruction is held in the program counter (PC). It is copied into the memory address register (MAR) and sent to RAM along the address bus. A read signal is sent along the control bus. The instruction stored at that address is sent along the data bus to the memory data register (MDR), and then copied into the current instruction register (CIR). The PC is incremented so it holds the address of the next instruction.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "cpu-fde.exam-bus",
          question: "Which bus carries data in one direction only?",
          options: [
            { text: "The address bus", correct: true, feedback: "Yes. Addresses only travel from the CPU to memory." },
            { text: "The data bus", feedback: "Data travels both ways (read and write)." },
            { text: "The control bus", feedback: "Control signals travel both ways." },
            { text: "USB", feedback: "USB is an external interface, not one of the CPU's buses." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "cpu-fde.exam-units",
          question: "State the purpose of the ALU and the control unit. [2]",
          modelAnswer: "The ALU carries out arithmetic calculations and logic operations.\nThe control unit decodes instructions and sends control signals to manage the other components.",
        },
        {
          format: "structured",
          kind: "written",
          id: "cpu-fde.exam-fde",
          question: "Describe the fetch–decode–execute cycle. [4]",
          modelAnswer: "The address in the PC is copied to the MAR and sent along the address bus to RAM.\nThe instruction at that address is sent along the data bus to the MDR, copied to the CIR, and the PC is incremented.\nThe control unit decodes the instruction in the CIR.\nThe instruction is executed (e.g. the ALU performs a calculation and the result is stored in the ACC).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "CPU", meaning: "Processes the instructions and data that are input, so that the result can be output." },
        { term: "Microprocessor", meaning: "A type of integrated circuit on a single chip (it can act as a CPU)." },
        { term: "Von Neumann architecture", meaning: "A design in which instructions and data are stored in the same memory and fetched by the CPU." },
      ],
      points: [
        "ALU: calculations and logic. CU: decodes instructions, sends control signals.",
        "PC: address of next instruction. MAR: address to read/write. MDR: data/instruction fetched or to be written. CIR: instruction being decoded/executed. ACC: results from the ALU.",
        "Address bus: one way (CPU → memory). Data bus and control bus: both ways.",
        "Fetch: PC → MAR → address bus → RAM → data bus → MDR → CIR; PC + 1. Decode: CU. Execute: e.g. ALU, ACC.",
      ],
      mistakes: [
        "Don't send the instruction straight to the CIR: it goes via the MDR.",
        "Don't say the address bus is two-way.",
      ],
      examTips: [
        "In FDE answers name every register and bus in order; each step is usually a mark.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cpu-fde.p-alu",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which part of the CPU carries out calculations?",
      "options": [
        {
          "text": "The address bus",
          "feedback": "A bus carries signals; it doesn't calculate."
        },
        {
          "text": "The program counter (PC)",
          "feedback": "The PC holds the address of the next instruction."
        },
        {
          "text": "The control unit (CU)",
          "feedback": "The CU decodes instructions and sends control signals."
        },
        {
          "text": "The arithmetic logic unit (ALU)",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "cpu-fde.p-def-cpu",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State the role of the central processing unit (CPU).",
      "modelAnswer": "The CPU processes the instructions and data that are input into the computer, so that the result can be output.",
      "form": "definition"
    },
    {
      "id": "cpu-fde.p-st-registers",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A computer has a CPU with a Von Neumann architecture.",
      "parts": [
        {
          "kind": "mcq",
          "id": "cpu-fde.p-st-registers-1",
          "question": "Which register holds the address of the next instruction to be fetched?",
          "options": [
            {
              "text": "Program counter (PC)",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Accumulator (ACC)",
              "feedback": "The ACC holds results."
            },
            {
              "text": "Current instruction register (CIR)",
              "feedback": "The CIR holds the current instruction."
            },
            {
              "text": "Memory data register (MDR)",
              "feedback": "The MDR holds data or instructions."
            }
          ]
        },
        {
          "kind": "written",
          "id": "cpu-fde.p-st-registers-2",
          "question": "State the purpose of the control unit.",
          "modelAnswer": "It decodes instructions and sends control signals to manage the other components.",
          "marks": 1
        },
        {
          "kind": "grid",
          "id": "cpu-fde.p-st-registers-3",
          "question": "Tick (✓) to show whether each bus carries signals in one direction or in both directions.",
          "columns": [
            "One direction",
            "Both directions"
          ],
          "rows": [
            {
              "label": "Address bus",
              "answer": [
                0
              ]
            },
            {
              "label": "Data bus",
              "answer": [
                1
              ]
            },
            {
              "label": "Control bus",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "The address bus only carries addresses from the CPU to memory; the data and control buses are two-way.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
    {
      "id": "cpu-fde.p-mdr",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "During the fetch stage, which register receives the instruction from memory?",
      "options": [
        {
          "text": "Memory address register (MAR)",
          "feedback": "The MAR holds the address."
        },
        {
          "text": "Program counter (PC)",
          "feedback": "The PC holds the next address."
        },
        {
          "text": "Accumulator (ACC)",
          "feedback": "The ACC holds ALU results."
        },
        {
          "text": "Memory data register (MDR)",
          "correct": true,
          "feedback": "Yes. It's then copied to the CIR."
        }
      ]
    },
    {
      "id": "cpu-fde.p-def-microprocessor",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a microprocessor.",
      "modelAnswer": "A type of integrated circuit on a single chip (that can carry out the functions of a CPU).",
      "form": "definition"
    },
    {
      "id": "cpu-fde.p-short-acc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "State the role of the memory address register (MAR) and the accumulator (ACC).",
      "modelAnswer": "The MAR holds the address of the memory location to be read from or written to.\nThe ACC stores the results of calculations carried out by the ALU.",
      "form": "short"
    },
    {
      "id": "cpu-fde.p-desc-fetch",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe the fetch stage of the fetch–decode–execute cycle.",
      "modelAnswer": "The address in the program counter (PC) is copied to the memory address register (MAR).\nThe address is sent along the address bus to RAM, with a read signal on the control bus.\nThe instruction at that address is sent along the data bus to the memory data register (MDR), then copied to the current instruction register (CIR).\nThe PC is incremented to point to the next instruction.",
      "form": "descriptive"
    },
    {
      "id": "cpu-fde.p-g-registers",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show which register is described.",
      "columns": [
        "PC",
        "MAR",
        "MDR",
        "CIR"
      ],
      "rows": [
        {
          "label": "Holds the instruction being decoded and executed",
          "answer": [
            3
          ]
        },
        {
          "label": "Holds the address of the next instruction",
          "answer": [
            0
          ]
        },
        {
          "label": "Holds the data fetched from memory",
          "answer": [
            2
          ]
        },
        {
          "label": "Holds the address of the location to be accessed",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "CIR: current instruction. PC: next instruction's address. MDR: data or instruction fetched. MAR: address being accessed.",
      "form": "table"
    },
    {
      "id": "cpu-fde.p-von-neumann",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is the key feature of the Von Neumann architecture?",
      "options": [
        {
          "text": "There is no control unit",
          "feedback": "It has a control unit."
        },
        {
          "text": "Instructions and data are stored in the same memory",
          "correct": true,
          "feedback": "Yes. Both are fetched from RAM by the CPU."
        },
        {
          "text": "Instructions are stored in ROM and data in RAM",
          "feedback": "Both are stored in the same memory (RAM)."
        },
        {
          "text": "Each core has its own clock",
          "feedback": "That isn't what defines it."
        }
      ]
    },
    {
      "id": "cpu-fde.p-def-cir",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the purpose of the current instruction register (CIR).",
      "modelAnswer": "It holds the instruction that is currently being decoded and executed.",
      "form": "definition"
    },
    {
      "id": "cpu-fde.p-short-buses",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why the data bus is bidirectional but the address bus is unidirectional.",
      "modelAnswer": "Data must travel both from memory to the CPU (reading) and from the CPU to memory (writing), so the data bus is two-way.\nAddresses are only sent from the CPU to memory, so the address bus only needs one direction.",
      "form": "short"
    },
    {
      "id": "cpu-fde.p-desc-execute",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "An instruction to add a number stored in memory to the accumulator is in the CIR. Describe how it is decoded and executed.",
      "modelAnswer": "The control unit decodes the instruction in the CIR, to find the operation (add) and the address of the data.\nThe address is copied into the MAR and sent along the address bus to RAM.\nThe data at that address is sent along the data bus to the MDR.\nThe ALU adds the value in the MDR to the value in the accumulator, and the result is stored in the ACC.",
      "form": "descriptive"
    },
    {
      "id": "cpu-fde.p-g-fde",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show which stage of the FDE cycle each step belongs to.",
      "columns": [
        "Fetch",
        "Decode",
        "Execute"
      ],
      "rows": [
        {
          "label": "The PC is incremented",
          "answer": [
            0
          ]
        },
        {
          "label": "The control unit works out what the instruction means",
          "answer": [
            1
          ]
        },
        {
          "label": "The ALU adds two numbers",
          "answer": [
            2
          ]
        },
        {
          "label": "The instruction is copied from the MDR to the CIR",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Copying the instruction to the CIR and incrementing the PC happen in fetch; the CU decodes; the ALU's calculation is execution.",
      "form": "table"
    },
    {
      "id": "cpu-fde.p-st-fde",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A CPU executes the instruction LDA 20, which loads the value stored at address 20 into the accumulator.",
      "parts": [
        {
          "kind": "grid",
          "id": "cpu-fde.p-st-fde-1",
          "question": "Tick (✓) to show whether each statement about this instruction's cycle is true or false.",
          "columns": [
            "True",
            "False"
          ],
          "rows": [
            {
              "label": "The instruction is fetched into the MDR before the CIR",
              "answer": [
                0
              ]
            },
            {
              "label": "The address 20 is sent along the data bus",
              "answer": [
                1
              ]
            },
            {
              "label": "The value from address 20 ends up in the accumulator",
              "answer": [
                0
              ]
            },
            {
              "label": "The PC is incremented during the execute stage",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "The instruction goes to the MDR then the CIR; addresses travel on the address bus; the value ends up in the ACC; the PC is incremented during fetch.",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "cpu-fde.p-st-fde-2",
          "question": "Describe the role of the control unit in this cycle.",
          "modelAnswer": "It decodes the instruction in the CIR.\nIt sends control signals (e.g. a read signal on the control bus) to manage the transfer of data.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "cpu-fde.p-st-fde-3",
          "question": "Explain why increasing the clock speed could make this program run faster.",
          "modelAnswer": "The clock speed is the number of cycles per second.\nA faster clock completes more FDE cycles each second, so the instructions are processed sooner.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
