import type { Topic } from "../../schema";

export const storageDevices: Topic = {
  id: "storage-devices",
  title: "Primary and secondary storage",
  summary: "Why a computer needs RAM and ROM, and how hard disks, Blu-ray discs and SSDs store data: magnetic, optical and solid-state storage.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["You're writing an essay and the power goes off before you save. When the laptop restarts, the essay is gone, but all your apps and saved files are still there."],
      question: {
        kind: "mcq",
        id: "storage-devices.power",
        question: "Why was the unsaved essay lost?",
        options: [
          { text: "It was only in RAM, which is volatile: it loses its contents without power", correct: true, feedback: "Yes. Saved files are on secondary storage, which is non-volatile." },
          { text: "The hard disk was wiped", feedback: "Your saved files survived, so the disk wasn't wiped. Unsaved work lives in RAM." },
          { text: "ROM was erased", feedback: "ROM can't be erased by a power cut; and your essay wasn't in ROM." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Primary storage** is directly accessed by the CPU. There are two kinds.",
        "**RAM** (random access memory) holds the data and instructions currently in use (the operating system, open programs, your unsaved essay). It can be read from and written to, and it is **volatile**: its contents are lost when the power is off.",
        "**ROM** (read only memory) holds the instructions needed to start the computer (the bootloader / BIOS). It can only be read, not changed, and it is **non-volatile**: its contents stay when the power is off.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "storage-devices.both",
        question: "Why does a computer need ROM as well as RAM?",
        options: [
          { text: "To store the start-up instructions permanently, since RAM is empty when the power comes on", correct: true, feedback: "Yes. ROM keeps the boot instructions even without power." },
          { text: "Because ROM is faster than RAM", feedback: "That isn't the reason; ROM is needed because it is non-volatile." },
          { text: "To store the user's files", feedback: "Files go on secondary storage." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Secondary storage** is not directly accessed by the CPU. It is non-volatile and is needed for more permanent storage of data and programs. There are three types.",
        "**Magnetic** (hard disk drive, HDD): data is stored on spinning **platters**, divided into **tracks** and **sectors**. A read/write head uses an electromagnet to magnetise (write) or read tiny areas. Large capacity, low cost per GiB, but moving parts make it slower and less robust.",
        "**Optical** (CD, DVD, Blu-ray): a **laser** burns or reads tiny **pits** and **lands** on the disc's surface; the reflected light pattern is read as binary. Cheap and portable, but low capacity and easily scratched. Blu-ray uses a shorter wavelength (blue-violet) laser, so it holds more.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Solid-state** (flash memory: SSD, SD card, USB drive) uses **NAND or NOR** technology. **Transistors** act as **control gates** and **floating gates**: electrons are trapped in the floating gate to store a 0 or 1, even without power. No moving parts: fast, robust, low power and silent, but more expensive per GiB.",
      ],
    },
    {
      type: "name-it",
      term: "Primary and secondary storage",
      statement: "Primary storage (RAM and ROM) is directly accessed by the CPU. Secondary storage is not directly accessed by the CPU and stores data more permanently: magnetic (HDD), optical (CD, DVD, Blu-ray) and solid-state (SSD, SD card, USB drive).",
    },
    {
      type: "trap",
      messages: ["A photographer wants storage for a laptop that she carries on hiking trips, where it often gets knocked."],
      question: {
        kind: "mcq",
        id: "storage-devices.robust",
        question: "Which is most suitable?",
        options: [
          { text: "A solid-state drive: no moving parts, so it is robust", correct: true, feedback: "Yes. A knock can damage an HDD's moving head and platters." },
          { text: "A hard disk drive, because it is cheaper", feedback: "Cheaper per GiB, but its moving parts can be damaged by knocks." },
          { text: "DVDs, because they are portable", feedback: "DVDs are low capacity and scratch easily." },
          { text: "More RAM", feedback: "RAM is volatile; photos would be lost when the laptop turns off." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "storage-devices.teach",
      prompt: "Teach it: describe how data is stored on a solid-state drive, and give two advantages it has over a hard disk drive.",
      modelAnswer:
        "A solid-state drive uses flash memory built from NAND (or NOR) technology. Transistors act as control gates and floating gates; electrons trapped in a floating gate store the binary value, and they stay there without power, so it is non-volatile. Compared with a hard disk drive, it has no moving parts, so it is faster to access data and more robust (less likely to be damaged if dropped); it also uses less power and is silent.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "storage-devices.exam-pits",
          question: "Which type of storage uses a laser to read pits and lands?",
          options: [
            { text: "Optical", correct: true, feedback: "Yes: CD, DVD and Blu-ray." },
            { text: "Magnetic", feedback: "Magnetic storage uses electromagnets on platters." },
            { text: "Solid-state", feedback: "Solid-state uses transistors in flash memory." },
            { text: "RAM", feedback: "RAM is primary storage, made of chips." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "storage-devices.exam-ram-rom",
          question: "Give two differences between RAM and ROM. [2]",
          modelAnswer: "RAM is volatile (loses its contents without power), but ROM is non-volatile.\nRAM can be read from and written to, but ROM can only be read (RAM stores data in use; ROM stores start-up instructions).",
        },
        {
          format: "structured",
          kind: "written",
          id: "storage-devices.exam-hdd",
          question: "Describe how data is stored on a hard disk drive. [3]",
          modelAnswer: "Data is stored on platters, which are divided into tracks and sectors.\nThe platters spin and a read/write head moves across them.\nThe head uses an electromagnet to magnetise areas of the surface to store (write) the binary data, and to read it.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Primary storage", meaning: "Storage directly accessed by the CPU: RAM and ROM." },
        { term: "Secondary storage", meaning: "Non-volatile storage not directly accessed by the CPU, for more permanent storage." },
        { term: "Volatile", meaning: "Loses its contents when the power is turned off." },
      ],
      points: [
        "RAM: volatile, read/write, holds data and programs currently in use.",
        "ROM: non-volatile, read only, holds the start-up instructions (bootloader).",
        "Magnetic (HDD): platters, tracks and sectors, electromagnets; large and cheap, moving parts.",
        "Optical (CD, DVD, Blu-ray): laser, pits and lands; cheap, portable, low capacity.",
        "Solid-state (SSD, SD card, USB drive): NAND/NOR flash, control and floating gates; fast, robust, more expensive.",
      ],
      mistakes: [
        "Don't call ROM volatile.",
        "Don't say an SSD uses magnets or lasers.",
      ],
      examTips: [
        "For \"most suitable storage\", compare capacity, speed, cost, portability and robustness for the scenario.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "storage-devices.p-volatile",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which type of storage loses its contents when the power is switched off?",
      "options": [
        {
          "text": "HDD",
          "feedback": "A hard disk is non-volatile."
        },
        {
          "text": "SSD",
          "feedback": "An SSD is non-volatile."
        },
        {
          "text": "ROM",
          "feedback": "ROM is non-volatile."
        },
        {
          "text": "RAM",
          "correct": true,
          "feedback": "Yes. RAM is volatile."
        }
      ]
    },
    {
      "id": "storage-devices.p-short-rom",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State what ROM stores in a computer, and why it must be non-volatile.",
      "modelAnswer": "ROM stores the start-up (boot) instructions.\nThey must stay when the power is off, so the computer can start up next time.",
      "form": "short"
    },
    {
      "id": "storage-devices.p-desc-optical",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how data is read from an optical disc such as a DVD.",
      "modelAnswer": "The disc spins and a laser is shone onto its surface.\nThe surface has pits and lands, which reflect the laser light differently.\nThe reflected light is detected and converted into binary (1s and 0s).",
      "form": "descriptive"
    },
    {
      "id": "storage-devices.p-g-ram-rom",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show whether each statement is about RAM or ROM.",
      "columns": [
        "RAM",
        "ROM"
      ],
      "rows": [
        {
          "label": "It is volatile",
          "answer": [
            0
          ]
        },
        {
          "label": "It stores the start-up instructions",
          "answer": [
            1
          ]
        },
        {
          "label": "It stores the programs currently in use",
          "answer": [
            0
          ]
        },
        {
          "label": "Its contents can't be changed",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "RAM is volatile and stores programs and data in use; ROM is read only and stores the start-up instructions.",
      "form": "table"
    },
    {
      "id": "storage-devices.p-st-laptop",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Ravi buys a laptop with 16 GiB of RAM and a 512 GiB solid-state drive (SSD).",
      "parts": [
        {
          "kind": "written",
          "id": "storage-devices.p-st-laptop-1",
          "question": "State what is stored in the RAM while Ravi is using the laptop.",
          "modelAnswer": "The data and programs (and parts of the operating system) currently in use.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "storage-devices.p-st-laptop-2",
          "question": "Explain why the laptop also needs secondary storage.",
          "modelAnswer": "RAM is volatile, so its contents are lost when the laptop is switched off.\nSecondary storage is non-volatile, so files and programs are kept permanently.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "storage-devices.p-st-laptop-3",
          "question": "Which is an advantage of an SSD over a hard disk drive?",
          "options": [
            {
              "text": "It uses a laser",
              "feedback": "That's optical storage."
            },
            {
              "text": "It is cheaper per GiB",
              "feedback": "HDDs are usually cheaper per GiB."
            },
            {
              "text": "It uses magnetic platters",
              "feedback": "That's an HDD."
            },
            {
              "text": "It has no moving parts, so it is faster and more robust",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "storage-devices.p-def-secondary",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by secondary storage.",
      "modelAnswer": "Non-volatile storage that is not directly accessed by the CPU, used to store data more permanently.",
      "form": "definition"
    },
    {
      "id": "storage-devices.p-desc-ssd",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a solid-state drive stores data.",
      "modelAnswer": "It uses flash memory (NAND or NOR technology).\nTransistors act as control gates and floating gates.\nElectrons are trapped in the floating gate to store the binary value, which stays without power.",
      "form": "descriptive"
    },
    {
      "id": "storage-devices.p-g-types",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show the type of storage.",
      "columns": [
        "Magnetic",
        "Optical",
        "Solid-state"
      ],
      "rows": [
        {
          "label": "Blu-ray disc",
          "answer": [
            1
          ]
        },
        {
          "label": "Hard disk drive",
          "answer": [
            0
          ]
        },
        {
          "label": "USB flash drive",
          "answer": [
            2
          ]
        },
        {
          "label": "SD card",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Blu-ray is optical (laser); a hard disk is magnetic; USB drives and SD cards are solid-state (flash).",
      "form": "table"
    },
    {
      "id": "storage-devices.p-hdd-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is a hard disk drive still used in many data centres?",
      "options": [
        {
          "text": "It has a large capacity at a low cost per GiB",
          "correct": true,
          "feedback": "Yes. For huge amounts of data, cost matters most."
        },
        {
          "text": "It is faster than an SSD",
          "feedback": "SSDs are faster."
        },
        {
          "text": "It is volatile",
          "feedback": "HDDs are non-volatile."
        },
        {
          "text": "It has no moving parts",
          "feedback": "HDDs have moving parts."
        }
      ]
    },
    {
      "id": "storage-devices.p-def-volatile",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by volatile memory, and give one example.",
      "modelAnswer": "Memory that loses its contents when the power is switched off, for example RAM.",
      "form": "definition"
    },
    {
      "id": "storage-devices.p-desc-compare",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Compare magnetic and solid-state storage for a laptop that is carried every day.",
      "modelAnswer": "Solid-state has no moving parts, so it is more robust if the laptop is knocked; a hard disk's moving parts can be damaged.\nSolid-state has faster access times, so the laptop starts and opens files more quickly.\nSolid-state uses less power, so the battery lasts longer, and it is lighter and silent.\nMagnetic storage is cheaper per GiB and can offer larger capacity for the same price.",
      "form": "descriptive"
    },
    {
      "id": "storage-devices.p-g-storage-tf",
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
          "label": "Optical storage uses pits and lands",
          "answer": [
            0
          ]
        },
        {
          "label": "A hard disk drive uses NAND technology",
          "answer": [
            1
          ]
        },
        {
          "label": "Virtual memory is part of RAM",
          "answer": [
            1
          ]
        },
        {
          "label": "Solid-state storage uses floating gates",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Optical: pits and lands (true). HDDs use magnetic platters, not NAND (false). Virtual memory is on secondary storage (false). Flash uses floating gates (true).",
      "form": "table"
    },
    {
      "id": "storage-devices.p-st-server",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A video streaming company stores films on its servers and streams them to customers.",
      "parts": [
        {
          "kind": "written",
          "id": "storage-devices.p-st-server-1",
          "question": "The company uses hard disk drives for its archive of old films. Give two reasons why.",
          "modelAnswer": "Hard disk drives have a very large capacity.\nThey have a low cost per GiB, which matters when storing huge amounts of data.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "storage-devices.p-st-server-2",
          "question": "Recently released films are stored on SSDs. Explain why.",
          "modelAnswer": "SSDs have much faster access times, so popular films can be read quickly.\nMany customers watch new films at the same time, so speed matters most for them.",
          "marks": 2
        },
        {
          "kind": "grid",
          "id": "storage-devices.p-st-server-3",
          "question": "Tick (✓) one box in each row to show whether each statement applies to RAM or ROM in the servers.",
          "columns": [
            "RAM",
            "ROM"
          ],
          "rows": [
            {
              "label": "Stores the bootloader",
              "answer": [
                1
              ]
            },
            {
              "label": "Holds parts of films being streamed right now",
              "answer": [
                0
              ]
            },
            {
              "label": "Is volatile",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "ROM stores the bootloader; RAM holds data in use and is volatile.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "storage-devices.p-st-server-4",
          "question": "Explain what would happen to the data in the servers' RAM during a power cut.",
          "modelAnswer": "It would be lost, because RAM is volatile.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
