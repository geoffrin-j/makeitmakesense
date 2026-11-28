import type { Topic } from "../../schema";

export const systemSoftware: Topic = {
  id: "system-software",
  title: "System software and the operating system",
  summary: "Your photo app needs the operating system, which needs the firmware, which needs the hardware. System and application software, and what an operating system does.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You install a new drawing app on your tablet. It saves files, uses the touch screen and runs alongside your music app, but its makers never wrote any code for your particular screen."],
      question: {
        kind: "mcq",
        id: "system-software.who",
        question: "Which software handles the screen, files and running several apps at once?",
        options: [
          { text: "The operating system", correct: true, feedback: "Yes. Apps rely on the operating system to manage the hardware for them." },
          { text: "The drawing app itself", feedback: "The app asks the operating system to do these jobs; it doesn't manage the hardware itself." },
          { text: "The music app", feedback: "Each app relies on the operating system." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**System software** provides the services the computer needs to run: the **operating system** (Windows, macOS, Android, iOS, Linux) and **utility software** (anti-virus, disk defragmenter, backup, compression tools).",
        "**Application software** provides the services the user needs: word processors, web browsers, games, photo editors, spreadsheets.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "system-software.classify",
        question: "Which is system software?",
        options: [
          { text: "Anti-virus software", correct: true, feedback: "Yes. It's utility software, which keeps the computer running safely." },
          { text: "A web browser", feedback: "A browser is application software: it serves the user." },
          { text: "A spreadsheet", feedback: "That's application software." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Functions of an operating system",
      statement: "An operating system manages files, handles interrupts, provides an interface, manages peripherals and drivers, manages memory, manages multitasking, provides a platform for running applications, provides system security and manages user accounts.",
    },
    {
      type: "chat",
      messages: [
        "A few of those in detail. **Managing memory:** deciding which programs and data are in RAM, and where, so they don't overwrite each other (and using virtual memory). **Multitasking:** sharing the CPU's time between processes so several seem to run at once. **Peripherals and drivers:** a **driver** is software that lets the OS communicate with a device such as a printer.",
        "**Providing an interface** (such as a graphical user interface, GUI, with windows and icons, or a command line), and **security and user accounts:** passwords, permissions, and separate settings and files for each user.",
      ],
    },
    {
      type: "trap",
      messages: ["You plug in a new printer, and the computer says \"Installing device software…\" before it will print."],
      question: {
        kind: "mcq",
        id: "system-software.driver",
        question: "What is being installed?",
        options: [
          { text: "A driver, so the operating system can communicate with the printer", correct: true, feedback: "Yes. Managing peripherals and drivers is an OS function." },
          { text: "A new operating system", feedback: "Only a small piece of software for the printer is installed." },
          { text: "A printing app", feedback: "Apps print through the OS; the OS needs the driver." },
          { text: "Firmware for the computer's CPU", feedback: "It's a driver for the printer." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "How does an app get to run? It's a stack. The **hardware** runs the **firmware**: the **bootloader**, stored in ROM, which starts when you switch on and loads the operating system. The **operating system** runs on the firmware. **Applications** run on the operating system.",
      ],
    },
    {
      type: "explain-it",
      id: "system-software.teach",
      prompt: "Teach it: explain the difference between system software and application software, and describe how hardware, firmware and the operating system work together to run an app.",
      modelAnswer:
        "System software provides the services the computer needs to operate, such as the operating system and utility software. Application software provides the services the user needs, such as a word processor or web browser. When the computer is switched on, the hardware runs the firmware (the bootloader in ROM), which loads the operating system. The operating system then runs on the firmware and provides a platform for applications, which run on the operating system and use it to access the hardware.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "system-software.exam-app",
          question: "Which is application software?",
          options: [
            { text: "A photo-editing program", correct: true, feedback: "Yes." },
            { text: "An operating system", feedback: "That's system software." },
            { text: "A disk defragmenter", feedback: "That's utility (system) software." },
            { text: "A device driver", feedback: "That's system software." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "system-software.exam-functions",
          question: "Describe three functions of an operating system. [3]",
          modelAnswer: "It manages memory, deciding where programs and data are stored in RAM.\nIt manages multitasking, sharing the CPU's time between processes.\nIt provides a user interface (or manages files, peripherals and drivers, security, user accounts, interrupts).",
        },
        {
          format: "structured",
          kind: "written",
          id: "system-software.exam-stack",
          question: "Explain how hardware, firmware and an operating system are needed to run application software. [3]",
          modelAnswer: "The bootloader (firmware) is run on the hardware when the computer starts.\nThe firmware loads the operating system, which runs on the firmware.\nThe application software runs on the operating system, which gives it access to the hardware.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "System software", meaning: "Provides the services the computer requires, e.g. the operating system and utility software." },
        { term: "Application software", meaning: "Provides the services the user requires, e.g. a word processor or web browser." },
        { term: "Firmware", meaning: "Software stored in ROM that controls the hardware, e.g. the bootloader." },
      ],
      points: [
        "OS functions: managing files, handling interrupts, providing an interface, managing peripherals and drivers, managing memory, managing multitasking, providing a platform for applications, providing system security, managing user accounts.",
        "Stack: hardware → firmware (bootloader) → operating system → applications.",
        "A driver lets the OS communicate with a peripheral.",
      ],
      mistakes: [
        "Don't call a web browser system software.",
        "Don't just list OS functions in a \"describe\" question: say what each involves.",
      ],
      examTips: [
        "Learn the nine OS functions from the syllabus word for word.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "system-software.p-os",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is an operating system?",
      "options": [
        {
          "text": "A keyboard",
          "feedback": "That's hardware."
        },
        {
          "text": "A spreadsheet",
          "feedback": "That's application software."
        },
        {
          "text": "A web browser",
          "feedback": "That's application software."
        },
        {
          "text": "Android",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "system-software.p-def-app",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by application software.",
      "modelAnswer": "Software that provides the services the user requires (e.g. a word processor or web browser).",
      "form": "definition"
    },
    {
      "id": "system-software.p-short-examples",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give one example of system software and one example of application software.",
      "modelAnswer": "System software: an operating system (or anti-virus / utility software).\nApplication software: a word processor (or a web browser, game, spreadsheet).",
      "form": "short"
    },
    {
      "id": "system-software.p-desc-functions",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe three functions of an operating system.",
      "modelAnswer": "It manages files: saving, opening, naming and organising them in folders.\nIt provides an interface (e.g. a GUI) so the user can interact with the computer.\nIt manages memory, deciding where programs and data are stored in RAM (or multitasking, peripherals and drivers, security, user accounts, interrupts).",
      "form": "descriptive"
    },
    {
      "id": "system-software.p-g-type",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show whether each is system software or application software.",
      "columns": [
        "System software",
        "Application software"
      ],
      "rows": [
        {
          "label": "Operating system",
          "answer": [
            0
          ]
        },
        {
          "label": "Photo-editing program",
          "answer": [
            1
          ]
        },
        {
          "label": "Anti-virus software",
          "answer": [
            0
          ]
        },
        {
          "label": "Web browser",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Operating systems and utilities such as anti-virus are system software; programs the user works with are application software.",
      "form": "table"
    },
    {
      "id": "system-software.p-driver",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the purpose of a device driver?",
      "options": [
        {
          "text": "To translate a program into machine code",
          "feedback": "That's a translator."
        },
        {
          "text": "To protect against viruses",
          "feedback": "That's anti-virus software."
        },
        {
          "text": "To start the computer",
          "feedback": "That's the bootloader."
        },
        {
          "text": "To let the operating system communicate with a peripheral device",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "system-software.p-def-firmware",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by firmware, and give an example.",
      "modelAnswer": "Software stored permanently in ROM that controls the hardware, for example the bootloader.",
      "form": "definition"
    },
    {
      "id": "system-software.p-short-multitask",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how an operating system manages multitasking.",
      "modelAnswer": "It shares the CPU's processing time between the processes (programs) that are running.\nEach process gets a turn, so several programs appear to run at the same time.",
      "form": "short"
    },
    {
      "id": "system-software.p-g-functions",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) to show whether each is a function of an operating system.",
      "columns": [
        "Function of an OS",
        "Not a function of an OS"
      ],
      "rows": [
        {
          "label": "Managing user accounts",
          "answer": [
            0
          ]
        },
        {
          "label": "Writing a letter",
          "answer": [
            1
          ]
        },
        {
          "label": "Managing memory",
          "answer": [
            0
          ]
        },
        {
          "label": "Handling interrupts",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Managing user accounts, memory and interrupts are OS functions; writing a letter is done by application software.",
      "form": "table"
    },
    {
      "id": "system-software.p-st-boot",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "When a tablet is switched on, it starts up and then the user opens a music app.",
      "parts": [
        {
          "kind": "written",
          "id": "system-software.p-st-boot-1",
          "question": "Explain how the hardware, firmware and operating system are needed to run the music app.",
          "modelAnswer": "The hardware runs the firmware (the bootloader, stored in ROM).\nThe bootloader loads the operating system, which runs on the firmware.\nThe music app runs on the operating system, which gives it access to the hardware.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "system-software.p-st-boot-2",
          "question": "Where is the bootloader stored?",
          "options": [
            {
              "text": "RAM",
              "feedback": "RAM is empty when the power comes on."
            },
            {
              "text": "Virtual memory",
              "feedback": "Virtual memory is used while running."
            },
            {
              "text": "Cache",
              "feedback": "Cache is temporary."
            },
            {
              "text": "ROM",
              "correct": true,
              "feedback": "Yes. It must stay when the power is off."
            }
          ]
        },
        {
          "kind": "written",
          "id": "system-software.p-st-boot-3",
          "question": "State one way the operating system provides security on the tablet.",
          "modelAnswer": "It manages user accounts with passwords (or permissions, biometrics).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "system-software.p-def-utility",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by utility software, and give one example.",
      "modelAnswer": "System software that helps to maintain or protect the computer, for example anti-virus software (or a defragmenter, backup software).",
      "form": "definition"
    },
    {
      "id": "system-software.p-desc-memory",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain how the operating system manages memory and peripherals.",
      "modelAnswer": "It decides which programs and data are loaded into RAM, and where, and frees memory when a program closes.\nIt makes sure programs don't overwrite each other's memory (and uses virtual memory when RAM is full).\nIt uses device drivers to communicate with peripherals such as printers and keyboards.\nIt manages the data sent to and from peripherals (e.g. queuing print jobs).",
      "form": "descriptive"
    },
  ],
  // practice-bank:end
};
