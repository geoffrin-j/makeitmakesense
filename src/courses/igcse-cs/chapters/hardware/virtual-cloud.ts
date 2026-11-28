import type { Topic } from "../../schema";

export const virtualCloud: Topic = {
  id: "virtual-cloud",
  title: "Virtual memory and cloud storage",
  summary: "Open too many browser tabs and the computer slows down but doesn't crash. Virtual memory explained, and storing data on the cloud versus locally.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You have a game, a video call and 40 browser tabs open. RAM is full, but you open one more app and it still works, just more slowly."],
      question: {
        kind: "mcq",
        id: "virtual-cloud.full",
        question: "Where does the computer find the extra memory?",
        options: [
          { text: "It uses part of secondary storage as virtual memory", correct: true, feedback: "Yes. Pages of data are moved between RAM and secondary storage when needed." },
          { text: "It deletes the oldest app", feedback: "Nothing is deleted; data is moved to virtual memory." },
          { text: "It uses ROM", feedback: "ROM is read only; it can't hold running programs." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Virtual memory** is an area of secondary storage (HDD or SSD) used as if it were extra RAM, when RAM is full.",
        "Data is moved in blocks called **pages**. Pages that aren't needed right now are moved from RAM to virtual memory; when they are needed again, they are moved back into RAM (and other pages moved out).",
        "It is needed so that the computer doesn't run out of memory or crash when RAM is full, and more programs can be open at once. But secondary storage is much slower than RAM, so too much swapping makes the computer slow down (**disk thrashing** if it happens constantly).",
      ],
    },
    {
      type: "name-it",
      term: "Virtual memory",
      statement: "Virtual memory is an area of secondary storage used as an extension of RAM when RAM is full. Pages of data are transferred between RAM and virtual memory when they are needed.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "virtual-cloud.speed",
        question: "Why does a computer slow down when it uses virtual memory a lot?",
        options: [
          { text: "Secondary storage is much slower to access than RAM", correct: true, feedback: "Yes. Every page moved to and from the disk takes time." },
          { text: "Virtual memory deletes data", feedback: "Data isn't deleted; it is moved, which takes time." },
          { text: "The CPU's clock slows down", feedback: "The clock speed doesn't change; data access is slower." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Cloud storage** means storing data on remote servers, accessed over the internet, rather than locally on your own device. The cloud still needs **physical servers and storage**: big data centres owned by the provider.",
        "Advantages: access from any device, anywhere with internet; easy sharing and collaboration; the provider handles backups; you can buy more space as you need it. Disadvantages: needs an internet connection; may be slow to upload and download large files; data security and privacy depend on the provider; ongoing cost; if the provider has an outage, you can't reach your files.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"cloud storage means my files float in the internet, not on any physical device.\""],
      question: {
        kind: "mcq",
        id: "virtual-cloud.physical",
        question: "What is wrong with that?",
        options: [
          { text: "Cloud data is stored on physical servers in data centres; it is just remote", correct: true, feedback: "Yes. 'The cloud' is someone else's computers." },
          { text: "Nothing: cloud data isn't stored physically", feedback: "It is stored physically, on the provider's servers." },
          { text: "Cloud files are stored in your RAM", feedback: "They are stored on remote servers' secondary storage." },
          { text: "Cloud files are stored in ROM", feedback: "They're on remote servers' secondary storage." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "virtual-cloud.teach",
      prompt: "Teach it: explain what virtual memory is, how it is used, and why it is needed.",
      modelAnswer:
        "Virtual memory is part of the secondary storage (hard disk or SSD) that is used as extra RAM. When RAM is full, pages of data that are not currently needed are moved from RAM into virtual memory, and moved back into RAM when they are needed. It is needed so that the computer does not run out of memory, can keep more programs open at once, and doesn't crash; however it is slower than RAM.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "virtual-cloud.exam-where",
          question: "Where is virtual memory located?",
          options: [
            { text: "On secondary storage", correct: true, feedback: "Yes." },
            { text: "In the CPU's cache", feedback: "Cache is fast memory in the CPU, not virtual memory." },
            { text: "In ROM", feedback: "ROM is read only." },
            { text: "In the cloud", feedback: "Virtual memory is on the computer's own secondary storage." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "virtual-cloud.exam-cloud",
          question: "Give two advantages of storing data on the cloud compared with storing it locally. [2]",
          modelAnswer: "The data can be accessed from any device, anywhere with an internet connection.\nThe provider backs up the data (and storage can easily be increased, files shared).",
        },
        {
          format: "structured",
          kind: "written",
          id: "virtual-cloud.exam-cloud-dis",
          question: "Give two disadvantages of storing data on the cloud. [2]",
          modelAnswer: "An internet connection is needed to access the data.\nThe security of the data depends on the provider (and there may be ongoing costs or slow uploads).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Virtual memory", meaning: "Secondary storage used as an extension of RAM when RAM is full." },
        { term: "Cloud storage", meaning: "Storing data on remote physical servers, accessed over the internet." },
      ],
      points: [
        "Pages are transferred between RAM and virtual memory when needed.",
        "Virtual memory stops the computer running out of memory, but is slower than RAM.",
        "Cloud: access anywhere, sharing, backups, scalable. But: internet needed, security/privacy, cost, outages.",
        "Local storage: no internet needed, you control security; but a single device can be lost or damaged.",
      ],
      mistakes: [
        "Don't put virtual memory in RAM or ROM: it is on secondary storage.",
        "Don't say the cloud has no physical storage.",
      ],
      examTips: [
        "Virtual memory answers: where (secondary storage), how (pages moved), why (RAM full).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "virtual-cloud.p-def-cloud",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by cloud storage.",
      "modelAnswer": "Storing data on remote (physical) servers that are accessed over the internet.",
      "form": "definition"
    },
    {
      "id": "virtual-cloud.p-desc-virtual",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe what virtual memory is and when it is used.",
      "modelAnswer": "Virtual memory is an area of secondary storage used as if it were extra RAM.\nIt is used when RAM is full.\nPages of data that are not needed are moved from RAM to virtual memory, and back again when they are needed.",
      "form": "descriptive"
    },
    {
      "id": "virtual-cloud.p-pages",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In virtual memory, what is transferred between RAM and secondary storage?",
      "options": [
        {
          "text": "Pixels",
          "feedback": "Pixels are parts of images."
        },
        {
          "text": "Packets",
          "feedback": "Packets are for network transmission."
        },
        {
          "text": "Pages of data",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Sectors of ROM",
          "feedback": "ROM isn't involved."
        }
      ]
    },
    {
      "id": "virtual-cloud.p-short-slow",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why using a lot of virtual memory makes a computer run slowly.",
      "modelAnswer": "Virtual memory is on secondary storage, which is much slower to access than RAM.\nMoving pages between RAM and secondary storage takes time.",
      "form": "short"
    },
    {
      "id": "virtual-cloud.p-desc-cloud",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "A photographer is deciding whether to store her photos on the cloud or on an external hard drive. Explain two advantages and two disadvantages of using the cloud.",
      "modelAnswer": "Advantage: she can access the photos from any device, anywhere with internet.\nAdvantage: the provider backs up the data, so it won't be lost if her own device breaks.\nDisadvantage: she needs an internet connection, and uploading large photo files may be slow.\nDisadvantage: the security of her photos depends on the provider (and there may be an ongoing cost).",
      "form": "descriptive"
    },
    {
      "id": "virtual-cloud.p-st-video",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A student edits a long video on a computer with 8 GiB of RAM. The RAM becomes full.",
      "parts": [
        {
          "kind": "written",
          "id": "virtual-cloud.p-st-video-1",
          "question": "State what is meant by virtual memory.",
          "modelAnswer": "An area of secondary storage used as an extension of RAM.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "virtual-cloud.p-st-video-2",
          "question": "Describe how virtual memory is used when the RAM is full.",
          "modelAnswer": "Pages of data that are not currently needed are moved from RAM to virtual memory.\nWhen they are needed again, they are moved back into RAM (and other pages are moved out).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "virtual-cloud.p-st-video-3",
          "question": "Why does the computer slow down while using virtual memory?",
          "options": [
            {
              "text": "The video is compressed",
              "feedback": "Compression isn't involved."
            },
            {
              "text": "The CPU's clock speed drops",
              "feedback": "The clock doesn't change."
            },
            {
              "text": "ROM is being used",
              "feedback": "ROM isn't used for this."
            },
            {
              "text": "Secondary storage is slower to access than RAM",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "virtual-cloud.p-st-video-4",
          "question": "Suggest one change to the computer that would reduce the use of virtual memory.",
          "modelAnswer": "Install more RAM.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "virtual-cloud.p-thrash",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A computer spends most of its time moving pages between RAM and virtual memory, and becomes very slow. What would help most?",
      "options": [
        {
          "text": "Install more RAM",
          "correct": true,
          "feedback": "Yes. More RAM means fewer pages need to go to virtual memory."
        },
        {
          "text": "Use cloud storage",
          "feedback": "Cloud storage isn't used as virtual memory."
        },
        {
          "text": "Increase the size of ROM",
          "feedback": "ROM only holds start-up instructions."
        },
        {
          "text": "Use a bigger hard disk",
          "feedback": "The problem is too little RAM, not disk space."
        }
      ]
    },
    {
      "id": "virtual-cloud.p-short-why-needed",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why virtual memory is necessary in a computer.",
      "modelAnswer": "Without it, the computer would run out of memory when RAM is full (programs could crash or fail to open).\nVirtual memory lets more programs and data be used than RAM alone can hold.",
      "form": "short"
    },
    {
      "id": "virtual-cloud.p-g-cloud",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show whether each statement is an advantage or a disadvantage of cloud storage, compared with local storage.",
      "columns": [
        "Advantage",
        "Disadvantage"
      ],
      "rows": [
        {
          "label": "Files can be accessed from any device",
          "answer": [
            0
          ]
        },
        {
          "label": "An internet connection is needed",
          "answer": [
            1
          ]
        },
        {
          "label": "The provider backs up the data",
          "answer": [
            0
          ]
        },
        {
          "label": "The user doesn't control the security of the data",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Anywhere access and backups are advantages; needing the internet and relying on the provider's security are disadvantages.",
      "form": "table"
    },
  ],
  // practice-bank:end
};
