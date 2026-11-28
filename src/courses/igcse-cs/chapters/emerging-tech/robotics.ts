import type { Topic } from "../../schema";

export const robotics: Topic = {
  id: "robotics",
  title: "Robotics",
  summary: "From car-factory arms to robot vacuum cleaners and delivery drones. What robotics is, what makes something a robot, and the advantages and disadvantages of using them.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A robot vacuum cleaner moves around a room, turns when it bumps into a chair, and goes back to its charger when its battery is low."],
      question: {
        kind: "mcq",
        id: "robotics.vacuum",
        question: "What makes it a robot rather than an ordinary vacuum cleaner?",
        options: [
          { text: "It has a mechanical structure, sensors, a microprocessor and actuators, and it is programmable", correct: true, feedback: "Yes. Those are the characteristics of a robot." },
          { text: "It looks like a person", feedback: "Robots don't need to look human." },
          { text: "It is expensive", feedback: "Price isn't what makes something a robot." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Robotics** is a branch of computer science that incorporates the design, construction and operation of robots. Examples: factory equipment (welding and painting arms), domestic robots (vacuum cleaners, lawn mowers) and drones.",
      ],
    },
    {
      type: "name-it",
      term: "Characteristics of a robot",
      statement: "A robot has a mechanical structure or framework; electrical components such as sensors, microprocessors and actuators; and it is programmable.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "robotics.programmable",
        question: "A factory robot arm is reprogrammed to weld a new car model. Which characteristic does that show?",
        options: [
          { text: "It is programmable", correct: true, feedback: "Yes. The same hardware can be given new instructions." },
          { text: "It has a mechanical structure", feedback: "It does, but changing its task shows that it is programmable." },
          { text: "It has a sensor", feedback: "Reprogramming shows it is programmable." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Robots are used in **industry** (assembly, welding, packing), **transport** (driverless trains, delivery drones), **agriculture** (fruit picking, weeding, milking), **medicine** (precise surgery, delivering medicines in hospitals), **domestic settings** (cleaning, lawn mowing) and **entertainment** (theme-park rides, toys, film cameras).",
        "Advantages: work 24/7 without breaks; can do dangerous or repetitive jobs; very precise and consistent; can reduce labour costs. Disadvantages: expensive to buy, set up and maintain; can only do what they are programmed for; can replace human jobs; can break down and stop production.",
      ],
    },
    {
      type: "trap",
      messages: ["A hospital uses a robot to assist with eye surgery."],
      question: {
        kind: "mcq",
        id: "robotics.surgery",
        question: "Which is the strongest advantage in this case?",
        options: [
          { text: "It can make very small, precise, steady movements", correct: true, feedback: "Yes. Precision matters most in eye surgery." },
          { text: "It works 24 hours a day", feedback: "True of robots generally, but precision is what matters here." },
          { text: "It is cheap", feedback: "Surgical robots are very expensive." },
          { text: "It can decide what operation the patient needs", feedback: "It is programmed and guided; it doesn't diagnose the patient." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "robotics.teach",
      prompt: "Teach it: describe the characteristics of a robot, using a delivery drone as your example.",
      modelAnswer:
        "A robot has a mechanical structure or framework: a drone has a frame, arms and propellers. It has electrical components: sensors such as a camera, GPS and proximity sensors to avoid obstacles, a microprocessor that processes the sensor data, and actuators (motors) that turn the propellers. It is programmable: it can be given a route and instructions for delivering the parcel.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "robotics.exam-define",
          question: "What is robotics?",
          options: [
            { text: "A branch of computer science that incorporates the design, construction and operation of robots", correct: true, feedback: "Yes." },
            { text: "The study of artificial intelligence only", feedback: "AI is a separate branch, though robots may use it." },
            { text: "Building computers", feedback: "Robotics is about robots." },
            { text: "Writing programs for websites", feedback: "That's web development." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "robotics.exam-characteristics",
          question: "Describe the characteristics of a robot. [3]",
          modelAnswer: "It has a mechanical structure or framework.\nIt has electrical components such as sensors, microprocessors and actuators.\nIt is programmable.",
        },
        {
          format: "structured",
          kind: "written",
          id: "robotics.exam-farm",
          question: "Give one advantage and one disadvantage of using robots to pick fruit on a farm. [2]",
          modelAnswer: "Advantage: they can work all day and night without breaks, so fruit is picked quickly.\nDisadvantage: they are expensive to buy and maintain (or may damage fruit, replace workers' jobs).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Robotics", meaning: "A branch of computer science that incorporates the design, construction and operation of robots." },
      ],
      points: [
        "Characteristics: mechanical structure/framework; electrical components (sensors, microprocessors, actuators); programmable.",
        "Examples: factory equipment, domestic robots, drones.",
        "Areas: industry, transport, agriculture, medicine, domestic settings, entertainment.",
        "Advantages: 24/7, dangerous/repetitive tasks, precise, lower labour costs. Disadvantages: expensive, limited to programming, job losses, breakdowns.",
      ],
      mistakes: [
        "Don't say a robot must look like a human.",
      ],
      examTips: [
        "Use the three syllabus characteristics word for word.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "robotics.p-def-robotics",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by robotics.",
      "modelAnswer": "A branch of computer science that incorporates the design, construction and operation of robots.",
      "form": "definition"
    },
    {
      "id": "robotics.p-short-uses",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two areas where robots are used.",
      "modelAnswer": "In industry, e.g. car assembly lines.\nIn medicine, e.g. assisting surgery (or transport, agriculture, domestic settings, entertainment).",
      "form": "short"
    },
    {
      "id": "robotics.p-desc-characteristics",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the characteristics of a robot.",
      "modelAnswer": "It has a mechanical structure or framework.\nIt has electrical components such as sensors, microprocessors and actuators.\nIt is programmable.",
      "form": "descriptive"
    },
    {
      "id": "robotics.p-st-vacuum",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A family buys a robot vacuum cleaner.",
      "parts": [
        {
          "kind": "mcq",
          "id": "robotics.p-st-vacuum-1",
          "question": "Which sensor helps it avoid bumping into furniture?",
          "options": [
            {
              "text": "Proximity",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "pH",
              "feedback": "pH measures acidity."
            },
            {
              "text": "Humidity",
              "feedback": "Humidity measures water vapour."
            },
            {
              "text": "Gas",
              "feedback": "Gas sensors detect gases."
            }
          ]
        },
        {
          "kind": "written",
          "id": "robotics.p-st-vacuum-2",
          "question": "Give one advantage and one disadvantage of the robot vacuum cleaner for the family.",
          "modelAnswer": "Advantage: it cleans automatically, saving the family time (it can clean while they're out).\nDisadvantage: it is expensive (or can get stuck, can't clean stairs, needs maintenance).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "robotics.p-st-vacuum-3",
          "question": "State the type of component that drives its wheels.",
          "modelAnswer": "An actuator (a motor).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "robotics.p-short-dis",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two disadvantages of using robots in a car factory.",
      "modelAnswer": "They are expensive to buy, set up and maintain.\nThey may replace workers' jobs (or can only do what they are programmed for, and stop production if they break down).",
      "form": "short"
    },
    {
      "id": "robotics.p-g-advdis",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show whether each is an advantage or a disadvantage of using robots in a warehouse.",
      "columns": [
        "Advantage",
        "Disadvantage"
      ],
      "rows": [
        {
          "label": "They can work 24 hours a day",
          "answer": [
            0
          ]
        },
        {
          "label": "They are expensive to maintain",
          "answer": [
            1
          ]
        },
        {
          "label": "They can lift heavy loads safely",
          "answer": [
            0
          ]
        },
        {
          "label": "They may replace human jobs",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Working non-stop and lifting heavy loads safely are advantages; maintenance cost and job losses are disadvantages.",
      "form": "table"
    },
    {
      "id": "robotics.p-st-drone",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A company uses drones to deliver parcels.",
      "parts": [
        {
          "kind": "written",
          "id": "robotics.p-st-drone-1",
          "question": "Describe the characteristics that make a drone a robot.",
          "modelAnswer": "It has a mechanical structure (frame and propellers).\nIt has electrical components: sensors (e.g. GPS, cameras), a microprocessor and actuators (motors).\nIt is programmable (e.g. with a delivery route).",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "robotics.p-st-drone-2",
          "question": "Give one advantage and one disadvantage of using drones for deliveries.",
          "modelAnswer": "Advantage: fast delivery, avoiding traffic (or can reach remote places).\nDisadvantage: limited range and weight they can carry (or affected by weather, privacy and safety concerns).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "robotics.p-st-drone-3",
          "question": "Which sensor lets the drone avoid flying into a building?",
          "options": [
            {
              "text": "Humidity",
              "feedback": "Humidity measures water vapour."
            },
            {
              "text": "pH",
              "feedback": "pH measures acidity."
            },
            {
              "text": "Moisture",
              "feedback": "Moisture measures water in soil."
            },
            {
              "text": "Proximity",
              "correct": true,
              "feedback": "Yes. It detects how close objects are."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "robotics.p-def-domestic",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Give one example of a domestic robot and state the task it performs.",
      "modelAnswer": "A robot lawn mower, which cuts the grass automatically (or a robot vacuum cleaner that cleans floors).",
      "form": "definition"
    },
    {
      "id": "robotics.p-desc-surgery",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Evaluate the use of robots in medicine.",
      "modelAnswer": "Robots can make very precise, steady movements, so surgery can be less invasive and recovery faster.\nThey don't get tired, so they can perform long or repetitive tasks consistently (e.g. delivering medicines in hospitals).\nHowever, they are very expensive to buy and maintain, and staff need training to use them.\nThey can only do what they are programmed for and may fail, so a human expert must supervise.",
      "form": "descriptive"
    },
  ],
  // practice-bank:end
};
