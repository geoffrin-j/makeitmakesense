import type { Topic } from "../../schema";

export const transmissionMethods: Topic = {
  id: "transmission-methods",
  title: "Methods of data transmission and USB",
  summary: "Bits can travel one after another or side by side, one way or both ways. Serial, parallel, simplex, half-duplex and full-duplex, and the USB interface.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A walkie-talkie lets you talk or listen, but not both at once. A phone call lets you both talk at the same time."],
      question: {
        kind: "mcq",
        id: "transmission-methods.walkie",
        question: "What is the difference?",
        options: [
          { text: "The walkie-talkie sends data both ways but one way at a time; the phone sends both ways at once", correct: true, feedback: "Yes. That's half-duplex compared with full-duplex." },
          { text: "The walkie-talkie only sends data one way", feedback: "You can both talk and listen on it, just not at the same time." },
          { text: "The phone sends data faster", feedback: "The difference is direction: one way at a time, or both ways at once." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "First: how many bits at once. **Serial** transmission sends data one bit at a time, down a single wire. **Parallel** transmission sends several bits at the same time, down several wires.",
        "Parallel is faster over short distances, but over long distances the bits can arrive at slightly different times (**skewing**), so the data can be corrupted. Serial is more reliable over long distances and cheaper, as it needs fewer wires.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "transmission-methods.long",
        question: "Which method is best for sending data 200 m along a cable between buildings?",
        options: [
          { text: "Serial: one wire, no skewing, reliable over a long distance", correct: true, feedback: "Yes. Over long distances parallel bits can arrive out of step." },
          { text: "Parallel: it is always faster", feedback: "It's faster only over short distances; over 200 m bits can skew and corrupt the data." },
          { text: "It makes no difference", feedback: "Distance matters: parallel bits can become out of step over long cables." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Second: which direction. **Simplex**: data travels in one direction only (a computer to a printer, a TV broadcast). **Half-duplex**: both directions, but only one at a time (a walkie-talkie). **Full-duplex**: both directions at the same time (a phone call, a broadband connection).",
      ],
    },
    {
      type: "name-it",
      term: "Data transmission methods",
      statement: "Serial: one bit at a time over a single wire. Parallel: several bits at once over several wires. Simplex: one direction only. Half-duplex: both directions, but not at the same time. Full-duplex: both directions at the same time.",
    },
    {
      type: "trap",
      messages: ["A computer sends data to a printer, and the printer sends back messages such as \"out of paper\"."],
      question: {
        kind: "mcq",
        id: "transmission-methods.printer",
        question: "Is that connection simplex?",
        options: [
          { text: "No: data goes both ways, so it is at least half-duplex", correct: true, feedback: "Yes. If the printer can reply, data travels in both directions. Simplex means one way only." },
          { text: "Yes: printers always use simplex", feedback: "If the printer sends messages back, data travels both ways, so it isn't simplex." },
          { text: "Yes, because the printer is an output device", feedback: "The question is the direction of data, and here it goes both ways." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**USB** (universal serial bus) is a standard interface for connecting devices. As its name says, it uses serial transmission.",
        "Benefits: devices are detected automatically and the right driver is loaded; there is only one way to connect (standard connectors); it supplies power to the device; it is backwards compatible and widely used. Drawbacks: the cable length is limited (about 5 m); older USB versions are slower than some other connections.",
      ],
    },
    {
      type: "explain-it",
      id: "transmission-methods.teach",
      prompt: "Teach it: explain the difference between serial and parallel transmission, and say which is better for connecting a keyboard to a computer and why.",
      modelAnswer:
        "Serial transmission sends data one bit at a time along a single wire; parallel transmission sends several bits at the same time along several wires. Parallel can be faster over short distances, but the bits can arrive out of step (skew) over longer distances. A keyboard sends small amounts of data, so serial (USB) is suitable: it needs fewer wires, is cheaper and reliable, and is fast enough.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "transmission-methods.exam-half",
          question: "Which describes half-duplex transmission?",
          options: [
            { text: "Data can travel in both directions, but only one direction at a time", correct: true, feedback: "Yes." },
            { text: "Data travels in one direction only", feedback: "That's simplex." },
            { text: "Data travels in both directions at the same time", feedback: "That's full-duplex." },
            { text: "Several bits are sent at the same time", feedback: "That's parallel." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "transmission-methods.exam-usb",
          question: "Give two benefits of using a USB connection to connect a device to a computer. [2]",
          modelAnswer: "The device is detected automatically (and the correct driver is loaded).\nThe connector can only be inserted one way / it is a standard connection (it can also power the device).",
        },
        {
          format: "structured",
          kind: "written",
          id: "transmission-methods.exam-parallel",
          question: "Explain why parallel transmission is not suitable for sending data over a long distance. [2]",
          modelAnswer: "Over a long distance the bits can arrive at slightly different times (skewing).\nThis can corrupt the data, so serial is more reliable (and parallel needs more wires, so it is more expensive).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Serial", meaning: "Data sent one bit at a time over a single wire." },
        { term: "Parallel", meaning: "Several bits sent at the same time over several wires." },
        { term: "Simplex", meaning: "Data sent in one direction only." },
        { term: "Half-duplex", meaning: "Data sent in both directions, but only one direction at a time." },
        { term: "Full-duplex", meaning: "Data sent in both directions at the same time." },
      ],
      points: [
        "Serial: reliable over long distances, fewer wires, cheaper; slower than parallel over short distances.",
        "Parallel: faster over short distances; skewing over long distances; more wires.",
        "Examples: simplex (computer → printer with no replies, TV broadcast), half-duplex (walkie-talkie), full-duplex (phone call, broadband).",
        "USB: serial. Benefits: automatic detection, standard connectors, powers devices, widely used. Drawbacks: limited cable length (about 5 m), some versions slower.",
      ],
      mistakes: [
        "Don't mix up the two pairs: serial/parallel is how many bits at once; simplex/duplex is direction.",
        "Don't say parallel is always faster: not over long distances.",
      ],
      examTips: [
        "\"Suitability\" answers: say the method, then why it fits the scenario (distance, speed, direction).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transmission-methods.p-simplex",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A TV station broadcasts to televisions, which never send data back. Which method of data transmission is this?",
      "options": [
        {
          "text": "Parallel",
          "feedback": "Parallel describes how many bits are sent at once, not direction."
        },
        {
          "text": "Simplex",
          "correct": true,
          "feedback": "Yes. Data travels in one direction only."
        },
        {
          "text": "Full-duplex",
          "feedback": "Full-duplex allows both directions at once."
        },
        {
          "text": "Half-duplex",
          "feedback": "Half-duplex allows both directions, one at a time."
        }
      ]
    },
    {
      "id": "transmission-methods.p-short-serial",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe serial data transmission.",
      "modelAnswer": "Data is sent one bit at a time.\nThe bits are sent along a single wire (channel), one after another.",
      "form": "short"
    },
    {
      "id": "transmission-methods.p-g-methods",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show the method of data transmission described.",
      "columns": [
        "Simplex",
        "Half-duplex",
        "Full-duplex"
      ],
      "rows": [
        {
          "label": "Data is sent in both directions at the same time",
          "answer": [
            2
          ]
        },
        {
          "label": "Data is sent in one direction only",
          "answer": [
            0
          ]
        },
        {
          "label": "Data is sent in both directions, but only one way at a time",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Simplex: one direction only. Half-duplex: both directions, one at a time. Full-duplex: both directions at once.",
      "form": "table"
    },
    {
      "id": "transmission-methods.p-short-usb",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two drawbacks of the USB interface.",
      "modelAnswer": "The maximum cable length is limited (about 5 m).\nSome (older) versions of USB transmit data more slowly than other connections.",
      "form": "short"
    },
    {
      "id": "transmission-methods.p-g-serial-parallel",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show whether each statement applies to serial or parallel transmission.",
      "columns": [
        "Serial",
        "Parallel"
      ],
      "rows": [
        {
          "label": "Sends one bit at a time",
          "answer": [
            0
          ]
        },
        {
          "label": "Bits may arrive out of step (skew) over long distances",
          "answer": [
            1
          ]
        },
        {
          "label": "Uses a single wire",
          "answer": [
            0
          ]
        },
        {
          "label": "Is often faster over very short distances",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Serial: one bit at a time over one wire. Parallel: several bits at once over several wires, faster over short distances but bits can skew over long ones.",
      "form": "table"
    },
    {
      "id": "transmission-methods.p-full-duplex",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why does a video call need full-duplex transmission?",
      "options": [
        {
          "text": "Video needs parallel wires",
          "feedback": "Duplex is about direction, not the number of wires."
        },
        {
          "text": "So that the data is encrypted",
          "feedback": "Full-duplex doesn't encrypt."
        },
        {
          "text": "Both people need to send and receive sound and video at the same time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Simplex can't carry video",
          "feedback": "Simplex can carry video one way (like TV); a call needs both ways at once."
        }
      ]
    },
    {
      "id": "transmission-methods.p-desc-suit",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A factory needs to connect a sensor to a computer 50 m away, and a computer to a printer on the same desk. Explain which method (serial or parallel) is most suitable for each, and why.",
      "modelAnswer": "The sensor should use serial transmission.\nOver 50 m, parallel bits could skew (arrive out of step) and corrupt the data; serial is reliable and needs fewer wires (cheaper).\nThe printer could use parallel (or serial such as USB), because it is very close.\nOver a short distance parallel bits stay in step and it can transfer data faster.",
      "form": "descriptive"
    },
    {
      "id": "transmission-methods.p-st-usb",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A student connects a new graphics tablet to a laptop using USB.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transmission-methods.p-st-usb-1",
          "question": "USB uses which kind of transmission?",
          "options": [
            {
              "text": "Parallel",
              "feedback": "USB is serial."
            },
            {
              "text": "Serial",
              "correct": true,
              "feedback": "Yes: universal serial bus."
            },
            {
              "text": "Wireless",
              "feedback": "USB is a cable interface."
            },
            {
              "text": "Simplex",
              "feedback": "That's direction; USB is a serial interface."
            }
          ]
        },
        {
          "kind": "written",
          "id": "transmission-methods.p-st-usb-2",
          "question": "Describe two benefits of USB for connecting the tablet.",
          "modelAnswer": "The laptop detects the tablet automatically and loads the right driver.\nThe connector only fits one way / it can power the tablet, so no separate power supply is needed.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "transmission-methods.p-st-usb-3",
          "question": "The tablet sends pen positions to the laptop and the laptop sends settings back, but not at the same time. State and explain the type of transmission.",
          "modelAnswer": "It is half-duplex transmission.\nData travels in both directions, but only one direction at a time.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
