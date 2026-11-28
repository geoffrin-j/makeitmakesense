import type { Topic } from "../../schema";

export const inputOutput: Topic = {
  id: "input-output",
  title: "Input and output devices",
  summary: "Scanning a QR code, tapping a screen, printing a ticket: what input and output devices are, and how the ones on the syllabus work.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["At a supermarket self-checkout, you scan a barcode, tap the touch screen to pay, and a receipt prints."],
      question: {
        kind: "mcq",
        id: "input-output.checkout",
        question: "Which of these is an output device?",
        options: [
          { text: "The receipt printer", correct: true, feedback: "Yes. It takes data from the computer and turns it into something people can use." },
          { text: "The barcode scanner", feedback: "That's an input device: it sends data into the computer." },
          { text: "The touch screen only", feedback: "A touch screen is both input (touch) and output (display). The printer is output only." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An **input device** allows data to be entered into a computer so that it can be processed. Without input devices, a computer couldn't receive instructions or data from people or the environment.",
        "An **output device** takes data from the computer and presents it in a form that people can use (or that makes something happen). Without them, we couldn't see or use the results of processing.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Input devices on the syllabus: **barcode scanner** (a laser or light shines on the bars; the reflected light pattern is turned into a number), **QR code scanner** (a camera captures the square pattern, which holds much more data, such as a web address), **digital camera** (light is captured by a sensor of millions of pixels), **keyboard**, **microphone** (sound waves vibrate a diaphragm, making an electrical signal), **optical mouse** (an LED and sensor detect movement over a surface).",
        "**Touch screens:** **resistive** (two layers press together where you touch, completing a circuit; works with gloves or a stylus, but less clear), **capacitive** (your finger changes the electrical charge on the screen; very responsive and supports multi-touch, but not with ordinary gloves), **infra-red** (a grid of infra-red beams across the screen is broken by your finger). **2D and 3D scanners** turn documents or objects into digital data.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "input-output.gloves",
        question: "A ski-hire shop needs a touch screen customers can use while wearing thick gloves. Which type is most suitable?",
        options: [
          { text: "Resistive (or infra-red)", correct: true, feedback: "Yes. Resistive works by pressure, and infra-red by breaking beams, so gloves don't matter." },
          { text: "Capacitive", feedback: "Capacitive screens need the electrical properties of a bare finger." },
          { text: "None: touch screens never work with gloves", feedback: "Resistive and infra-red ones do." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Output devices on the syllabus: **inkjet printer** (tiny droplets of ink sprayed onto paper), **laser printer** (a laser charges a drum; toner sticks to it and is fused onto the paper by heat; fast for large volumes), **3D printer** (builds an object layer by layer from plastic or other materials), **speaker**, **LED screen** and **LCD screen** (LCD uses liquid crystals with a backlight, usually LEDs), **DLP projector** and **LCD projector**, and the **actuator**.",
        "An **actuator** is a motor, valve or switch that turns a signal from the computer into movement or action, for example opening a window in a greenhouse.",
      ],
    },
    {
      type: "name-it",
      term: "Input and output devices",
      statement: "An input device allows data to be entered into a computer to be processed. An output device presents the results of processing in a usable form, or carries out an action (an actuator).",
    },
    {
      type: "trap",
      messages: ["A school office prints 2000 copies of a newsletter every week."],
      question: {
        kind: "mcq",
        id: "input-output.laser",
        question: "Which printer is the most suitable?",
        options: [
          { text: "A laser printer: fast, with a low cost per page for high volumes", correct: true, feedback: "Yes. Laser printers are built for large print runs." },
          { text: "An inkjet printer, because it is the cheapest to buy", feedback: "Cheap to buy, but slow and expensive per page for 2000 copies." },
          { text: "A 3D printer", feedback: "3D printers make solid objects, not paper newsletters." },
          { text: "A DLP projector", feedback: "A projector displays images; it doesn't print." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "input-output.teach",
      prompt: "Teach it: explain the difference between a resistive and a capacitive touch screen, and when you'd choose each.",
      modelAnswer:
        "A resistive touch screen has two flexible layers; pressing the screen pushes them together, completing a circuit at that point, so it works with a stylus or gloves, but it is less clear and less responsive. A capacitive touch screen detects the change in electrical charge when a finger touches it; it is very responsive, clear and supports multi-touch, but needs a bare finger or special stylus. Choose resistive for outdoor or industrial use with gloves; choose capacitive for phones and tablets.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "input-output.exam-input",
          question: "Which is an input device?",
          options: [
            { text: "A microphone", correct: true, feedback: "Yes. It converts sound into data for the computer." },
            { text: "A speaker", feedback: "A speaker is an output device." },
            { text: "An actuator", feedback: "An actuator is an output device." },
            { text: "A DLP projector", feedback: "A projector is an output device." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "input-output.exam-why",
          question: "Explain why a computer needs input devices. [2]",
          modelAnswer: "Input devices allow data (or instructions) to be entered into the computer.\nWithout them the computer would have no data to process.",
        },
        {
          format: "structured",
          kind: "written",
          id: "input-output.exam-3d",
          question: "Describe how a 3D printer produces an object. [2]",
          modelAnswer: "The 3D printer uses a digital design (from a 3D model).\nIt builds the object layer by layer, from a material such as plastic.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Input device", meaning: "Allows data to be entered into a computer to be processed." },
        { term: "Output device", meaning: "Presents the results of processing in a usable form, or performs an action." },
        { term: "Actuator", meaning: "An output device (motor, valve, switch) that turns a signal into movement or action." },
      ],
      points: [
        "Input: barcode scanner, QR code scanner, digital camera, keyboard, microphone, optical mouse, touch screens, 2D and 3D scanners.",
        "Touch screens: resistive (pressure; gloves OK), capacitive (charge; responsive, multi-touch), infra-red (beams broken).",
        "Output: actuator, DLP and LCD projectors, inkjet, laser and 3D printers, LED and LCD screens, speaker.",
        "Laser printers: fast, high volume. Inkjet: cheap to buy, good photos, slower.",
      ],
      mistakes: [
        "Don't call a touch screen output only: it is both input and output.",
        "Don't say an actuator is a sensor: sensors are input, actuators output.",
      ],
      examTips: [
        "For \"most suitable device\", link a feature to the scenario (gloves → resistive).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "input-output.p-def-input",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by an input device.",
      "modelAnswer": "A device that allows data to be entered into a computer so that it can be processed.",
      "form": "definition"
    },
    {
      "id": "input-output.p-short-output",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two examples of output devices.",
      "modelAnswer": "A speaker is an output device.\nA laser printer is an output device (or an LCD screen, LED screen, inkjet printer, 3D printer, projector, actuator).",
      "form": "short"
    },
    {
      "id": "input-output.p-desc-barcode",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a barcode scanner reads a barcode.",
      "modelAnswer": "A light (laser or LED) is shone onto the barcode.\nThe black bars reflect less light than the white spaces, and a sensor detects the reflected pattern.\nThe pattern is converted into a number (digital data) that the computer can look up.",
      "form": "descriptive"
    },
    {
      "id": "input-output.p-g-io",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show whether each device is an input device or an output device.",
      "columns": [
        "Input",
        "Output"
      ],
      "rows": [
        {
          "label": "Microphone",
          "answer": [
            0
          ]
        },
        {
          "label": "Laser printer",
          "answer": [
            1
          ]
        },
        {
          "label": "Optical mouse",
          "answer": [
            0
          ]
        },
        {
          "label": "Actuator",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Microphones and mice send data into the computer (input). Printers and actuators present results or act on them (output).",
      "form": "table"
    },
    {
      "id": "input-output.p-capacitive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How does a capacitive touch screen detect a touch?",
      "options": [
        {
          "text": "The finger changes the electrical charge on the screen at that point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Two layers are pressed together to complete a circuit",
          "feedback": "That's resistive."
        },
        {
          "text": "A grid of infra-red beams is broken",
          "feedback": "That's infra-red."
        },
        {
          "text": "A camera watches the finger",
          "feedback": "Touch screens don't use cameras."
        }
      ]
    },
    {
      "id": "input-output.p-short-laser",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A school prints thousands of exam papers each term. Explain why a laser printer is more suitable than an inkjet printer.",
      "modelAnswer": "A laser printer prints much faster, so large numbers of pages are produced quickly.\nIt has a lower cost per page for high volumes (and its toner lasts longer than ink cartridges).",
      "form": "short"
    },
    {
      "id": "input-output.p-desc-resistive",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a resistive touch screen works.",
      "modelAnswer": "It has two flexible layers with a small gap between them.\nWhen the screen is pressed, the layers touch and complete a circuit at that point.\nThe position of the touch is calculated from where the circuit is completed.",
      "form": "descriptive"
    },
    {
      "id": "input-output.p-st-kiosk",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A cinema has self-service ticket machines. Customers choose films on a touch screen and a ticket is printed.",
      "parts": [
        {
          "kind": "written",
          "id": "input-output.p-st-kiosk-1",
          "question": "The cinema chooses capacitive touch screens. Give one advantage and one disadvantage of capacitive screens.",
          "modelAnswer": "Advantage: very responsive and clear, and they support multi-touch.\nDisadvantage: they don't work with ordinary gloves (or a normal stylus).",
          "marks": 2
        },
        {
          "kind": "grid",
          "id": "input-output.p-st-kiosk-2",
          "question": "Tick (✓) to show whether each part of the machine is an input or an output device.",
          "columns": [
            "Input",
            "Output"
          ],
          "rows": [
            {
              "label": "QR code scanner for booked tickets",
              "answer": [
                0
              ]
            },
            {
              "label": "Ticket printer",
              "answer": [
                1
              ]
            },
            {
              "label": "Speaker for spoken instructions",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "The QR scanner sends data in; the printer and speaker present output.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "input-output.p-st-kiosk-3",
          "question": "Describe how the QR code scanner reads a customer's booking.",
          "modelAnswer": "A camera captures an image of the QR code.\nThe square pattern is decoded into data (e.g. the booking reference), which the computer uses.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "input-output.p-dlp",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which output device uses millions of tiny mirrors to create an image?",
      "options": [
        {
          "text": "A DLP projector",
          "correct": true,
          "feedback": "Yes. Digital light processing uses micromirrors."
        },
        {
          "text": "An LED screen",
          "feedback": "LED screens use light emitting diodes."
        },
        {
          "text": "An inkjet printer",
          "feedback": "Inkjets spray ink droplets."
        },
        {
          "text": "An LCD projector",
          "feedback": "LCD projectors pass light through liquid crystal panels."
        }
      ]
    },
    {
      "id": "input-output.p-def-actuator",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by an actuator.",
      "modelAnswer": "An output device (such as a motor, valve or switch) that turns a signal from a computer into physical movement or action.",
      "form": "definition"
    },
    {
      "id": "input-output.p-g-touch",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show which type of touch screen is described.",
      "columns": [
        "Resistive",
        "Capacitive",
        "Infra-red"
      ],
      "rows": [
        {
          "label": "Two layers are pressed together",
          "answer": [
            0
          ]
        },
        {
          "label": "A grid of invisible beams is broken by the finger",
          "answer": [
            2
          ]
        },
        {
          "label": "The electrical charge at the point of touch changes",
          "answer": [
            1
          ]
        },
        {
          "label": "Works well with multi-touch on a smartphone",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Resistive: pressure on two layers. Infra-red: beams broken. Capacitive: change in charge, ideal for multi-touch phones.",
      "form": "table"
    },
    {
      "id": "input-output.p-st-printers",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A school needs printers for three jobs: thousands of worksheets each week, photos for a display, and plastic parts for a robotics club.",
      "parts": [
        {
          "kind": "grid",
          "id": "input-output.p-st-printers-1",
          "question": "Tick (✓) one box in each row to show the most suitable printer.",
          "columns": [
            "Inkjet",
            "Laser",
            "3D printer"
          ],
          "rows": [
            {
              "label": "Thousands of worksheets",
              "answer": [
                1
              ]
            },
            {
              "label": "High-quality photos",
              "answer": [
                0
              ]
            },
            {
              "label": "Plastic robot parts",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Laser for fast, high-volume printing; inkjet for good-quality photos; 3D printer for solid objects.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "input-output.p-st-printers-2",
          "question": "Describe how a laser printer prints a page.",
          "modelAnswer": "A laser is used to put an electrical charge pattern of the page onto a rotating drum.\nPowdered toner sticks to the charged areas of the drum and is transferred onto the paper.\nThe paper is heated (fused) so that the toner sticks permanently.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "input-output.p-st-printers-3",
          "question": "Explain how a 3D printer produces a part.",
          "modelAnswer": "It uses a 3D design (digital model) of the part, divided into layers.\nIt builds the part layer by layer, by depositing (e.g. melted plastic) material.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
