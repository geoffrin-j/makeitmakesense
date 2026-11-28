import type { Topic } from "../../schema";

export const frictionDrag: Topic = {
  id: "friction-drag",
  title: "Friction, drag and air resistance",
  summary: "Rub your hands together and they warm up. The same force that does that lets you walk, and slows every falling raindrop.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Rub your palms together quickly for ten seconds."],
      question: {
        kind: "mcq",
        id: "friction-drag.hands",
        question: "Why do they get warm?",
        options: [
          { text: "Friction between the surfaces produces heating", correct: true, feedback: "Yes. Work done against friction transfers energy to the internal (thermal) store of your hands." },
          { text: "Your blood flows faster", feedback: "It's mainly friction: the surfaces rubbing against each other warm up." },
          { text: "Air is trapped and compressed", feedback: "The warming comes from friction between the two surfaces." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Friction** between two solid surfaces is a force that may impede (oppose) motion, and it produces **heating**. Brakes, rubbed hands and a match being struck all heat up because of friction.",
        "Friction always acts **against** the direction of motion (or the direction something is trying to move).",
        "Friction isn't only a nuisance: without it, tyres couldn't grip the road and you couldn't walk.",
      ],
    },
    {
      type: "name-it",
      term: "Friction and drag",
      statement:
        "Solid friction is the force between two surfaces that may impede motion and produce heating. Friction also acts on an object moving through a liquid or a gas: this is drag (in air, air resistance).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "friction-drag.speed",
        question: "A cyclist doubles her speed on a flat road. What happens to the air resistance on her?",
        options: [
          { text: "It increases", correct: true, feedback: "Yes. Drag grows as speed grows, which is why it's much harder to ride fast." },
          { text: "It stays the same", feedback: "Drag depends on speed: faster means more air pushed aside each second." },
          { text: "It decreases", feedback: "Moving faster through the air makes drag bigger, not smaller." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Drag** (fluid friction) acts on things moving through liquids, like a swimmer or a submarine, and through gases, like a car or a falling leaf. In air it's called **air resistance**.",
        "Drag increases with speed and with the area pushing into the fluid. Streamlined shapes (fish, racing cars, aircraft) reduce it; parachutes increase it on purpose.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "friction-drag.steady",
        question: "A box is pushed across a rough floor at a steady speed. How does the push compare with the friction?",
        options: [
          { text: "They are equal", correct: true, feedback: "Yes. Steady speed means zero resultant force, so the push exactly balances friction." },
          { text: "The push is bigger, or the box wouldn't move", feedback: "A bigger push would make it speed up. At a steady speed the forces are balanced." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 0.40 kg ice puck slides across ice. Friction on it is 0.20 N. It is moving at 6.0 m/s. Find its deceleration and how long it takes to stop. (Extended)",
      steps: [
        "Friction is the only horizontal force, so it is the resultant: $a = \\dfrac{F}{m} = \\dfrac{0.20}{0.40}$ $= 0.50$ m/s² backwards.",
        "Time to stop: $\\Delta t = \\dfrac{\\Delta v}{a} = \\dfrac{6.0}{0.50}$ $= 12$ s.",
        "Its kinetic energy ends up as heating of the puck and the ice.",
      ],
      answer: "Deceleration 0.50 m/s²; it stops after 12 s.",
    },
    {
      type: "explain-it",
      id: "friction-drag.teach",
      prompt: "Teach it: explain what friction and drag are, which way they act, one useful and one unwanted effect, and how drag changes with speed.",
      modelAnswer:
        "Friction is a force between two surfaces that opposes motion and produces heating. Drag is friction acting on an object moving through a liquid or gas; in air it's called air resistance. Both act in the opposite direction to the motion. Friction is useful for grip (walking, tyres, brakes) but unwanted in machines, where it wastes energy as heating and causes wear. Drag increases as the speed increases, and also with a larger area facing the flow.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "friction-drag.exam-heat",
          question: "A car brakes hard and stops. What happens to the brake discs?",
          options: [
            { text: "They get hot because of friction", correct: true, feedback: "Yes. Friction between the pads and discs produces heating." },
            { text: "They get cold because the car stops", feedback: "Friction heats the surfaces." },
            { text: "Nothing, because friction is a force, not energy", feedback: "Work done against friction transfers energy as heating." },
            { text: "They gain kinetic energy", feedback: "The car loses kinetic energy; the discs gain internal (thermal) energy." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "friction-drag.exam-describe",
          question: "Describe what is meant by solid friction. [2]",
          modelAnswer: "Solid friction is the force between two surfaces in contact that may impede (oppose) motion.\nIt produces heating of the surfaces.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "friction-drag.exam-swimmer",
          question: "Suggest why competitive swimmers wear tight, smooth swimsuits and caps. [2]",
          modelAnswer:
            "These reduce the drag (friction) force of the water on the swimmer.\nWith less drag opposing the motion, the swimmer can go faster for the same effort (less energy wasted).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Solid friction", meaning: "The force between two surfaces that may impede motion and produce heating." },
        { term: "Drag", meaning: "Friction acting on an object moving through a liquid or a gas." },
        { term: "Air resistance", meaning: "Drag acting on an object moving through air." },
      ],
      points: [
        "Friction and drag act opposite to the direction of motion.",
        "Friction produces heating (brakes, rubbing hands).",
        "Drag increases with speed and with area; streamlining reduces it.",
        "Steady speed: driving force = total friction/drag.",
      ],
      mistakes: [
        "Don't say friction acts in the direction of motion.",
        "Don't think friction is always bad: grip and braking depend on it.",
      ],
      examTips: [
        "\"Describe solid friction\": mention both opposing motion and heating.",
        "Link drag to speed whenever a question involves falling or vehicles.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "friction-drag.p-short-friction",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A cyclist applies the brakes. State two effects of the friction between the brake pads and the wheel.",
      "modelAnswer": "Friction opposes the motion of the wheel, so the bicycle slows down.\nFriction produces heating, so the brake pads and the wheel rim get warm.",
      "form": "short"
    },
    {
      "id": "friction-drag.p-desc-drag",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe what drag is, and how it depends on the speed and shape of an object moving through air or water.",
      "modelAnswer": "Drag is a frictional force acting on an object moving through a liquid or gas (in air, air resistance), opposing the motion.\nDrag increases as the object's speed increases.\nA streamlined shape (smooth and narrow at the front) reduces drag, while a large flat area increases it.",
      "form": "descriptive"
    },
    {
      "id": "friction-drag.p-prac-shoes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A student wants to compare the grip (friction) of three different trainers on a floor. Describe how she could do this with a newton meter.",
      "modelAnswer": "Place each trainer on the same floor, with the same mass inside it, and attach the newton meter.\nPull the trainer horizontally with the newton meter and record the force needed to just make it start sliding.\nRepeat for each trainer: the one needing the largest force has the most friction (the best grip).",
      "form": "practical"
    },
    {
      "id": "friction-drag.p-short-tyres",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why racing cyclists wear smooth, tight clothing but need tyres with good grip.",
      "modelAnswer": "Smooth, tight clothing reduces air resistance (drag), so less energy is wasted and they can go faster.\nTyres need high friction with the road so that they can grip for steering and braking without skidding.",
      "form": "short"
    },
    {
      "id": "friction-drag.p-prac-surfaces",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an investigation into how the type of surface affects the friction on a wooden block pulled across it.",
      "modelAnswer": "The independent variable is the type of surface (for example wood, carpet, sandpaper, tiles) and the dependent variable is the force needed to make the block start to slide.\nKeep the same block, the same mass on it and the same direction of pull.\nPull the block slowly with a newton meter held horizontally and record the reading just as it starts to move.\nRepeat three times for each surface and calculate the average force.",
      "form": "practical"
    },
    {
      "id": "friction-drag.p-desc-cyclist",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain why a racing cyclist crouches low over the handlebars, and why there is a top speed she cannot exceed on flat ground.",
      "modelAnswer": "Crouching reduces the area facing the air and makes her more streamlined, so the air resistance at any speed is smaller.\nAs her speed increases, air resistance increases, so the resultant forward force on her decreases.\nWhen the air resistance (plus friction) equals her maximum driving force, the resultant force is zero.\nShe then cannot accelerate further: that is her top speed, and crouching makes it higher.",
      "form": "descriptive"
    },
    {
      "id": "friction-drag.p-prac-parachute",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Plan an investigation into how the area of a model parachute affects the time it takes to fall a fixed height.",
      "modelAnswer": "The independent variable is the area of the parachute canopy, and the dependent variable is the time taken to fall a fixed height (for example 2.0 m).\nKeep the same load, the same canopy material, the same string length and the same drop height, indoors to avoid draughts.\nDrop each parachute from rest and time its fall with a stopwatch, repeating three times and averaging.\nUse at least five areas and plot fall time against area; a larger area should give more air resistance and a longer fall time.",
      "form": "practical"
    },
    {
      "id": "friction-drag.p-st-lorry",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "A loaded lorry of mass 12 000 kg is travelling at 20 m/s on a level road. Its engine provides a driving force of 6000 N, and the total of air resistance and road friction is also 6000 N.",
      "parts": [
        {
          "kind": "written",
          "id": "friction-drag.p-st-lorry-1",
          "question": "Describe the lorry's motion and explain it in terms of forces.",
          "modelAnswer": "The lorry moves at a constant speed of 20 m/s in a straight line.\nThe driving force and the resistive forces are equal, so the resultant force is zero.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "friction-drag.p-st-lorry-2",
          "question": "The driver brakes, adding a braking force of 30 000 N. Calculate the deceleration of the lorry.",
          "modelAnswer": "Total backward force = 30 000 + 6000 = 36 000 N (the engine no longer drives).\nSo the deceleration is a = F ÷ m = 36 000 ÷ 12 000 = 3.0 m/s².",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Deceleration",
                "value": 3.0,
                "unit": "m/s²"
              }
            ],
            "method": [
              {
                "text": "Total backward force = 30 000 + 6000 = 36 000 N",
                "value": 36000.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "friction-drag.p-st-lorry-3",
          "question": "State what happens to the kinetic energy of the lorry during braking, and where it goes.",
          "modelAnswer": "The lorry's kinetic energy decreases as it slows down.\nFriction in the brakes transfers it mostly to the internal (thermal) energy of the brakes and surroundings, heating them.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "friction-drag.p-st-lorry-4",
          "question": "Explain why the air resistance on the lorry decreases as it slows down.",
          "modelAnswer": "Air resistance depends on speed, so as the speed falls the air resistance becomes smaller.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "friction-drag.p-m-fric-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A sledge slides to the right across snow. In which direction does friction act on it?",
      "options": [
        {
          "text": "Upwards",
          "feedback": "That's the normal push of the snow."
        },
        {
          "text": "To the left",
          "correct": true,
          "feedback": "Yes. Friction opposes the motion."
        },
        {
          "text": "Downwards",
          "feedback": "That's the sledge's weight."
        },
        {
          "text": "To the right",
          "feedback": "Friction acts against the motion."
        }
      ]
    },
    {
      "id": "friction-drag.p-m-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is one effect of friction between two surfaces rubbing together?",
      "options": [
        {
          "text": "The surfaces get colder",
          "feedback": "Friction heats them."
        },
        {
          "text": "The surfaces get warmer",
          "correct": true,
          "feedback": "Yes. Friction produces heating."
        },
        {
          "text": "The objects speed up",
          "feedback": "Friction opposes motion."
        },
        {
          "text": "The surfaces become heavier",
          "feedback": "Mass doesn't change."
        }
      ]
    },
    {
      "id": "friction-drag.p-m-air",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A cyclist speeds up on a flat road. What happens to the air resistance on her?",
      "options": [
        {
          "text": "It becomes zero",
          "feedback": "It gets larger."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. Air resistance grows with speed."
        },
        {
          "text": "It decreases",
          "feedback": "Moving faster through air increases the drag."
        },
        {
          "text": "It stays the same",
          "feedback": "It depends on speed."
        }
      ]
    },
    {
      "id": "friction-drag.p-m-stream",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why are high-speed trains given a smooth, pointed nose?",
      "options": [
        {
          "text": "To reduce air resistance (drag)",
          "correct": true,
          "feedback": "Yes. Streamlining lets air flow past more easily."
        },
        {
          "text": "To make the train heavier",
          "feedback": "The shape doesn't add mass."
        },
        {
          "text": "To increase air resistance for braking",
          "feedback": "Streamlining reduces drag."
        },
        {
          "text": "To increase friction with the rails",
          "feedback": "The shape is about air, not the rails."
        }
      ]
    },
    {
      "id": "friction-drag.p-m-steady",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A crate is pushed across a floor at a steady speed with a force of 150 N. What is the friction on it?",
      "options": [
        {
          "text": "150 N",
          "correct": true,
          "feedback": "Yes. Steady speed means the forces balance."
        },
        {
          "text": "Zero",
          "feedback": "Friction acts on a moving crate on a floor."
        },
        {
          "text": "Less than 150 N",
          "feedback": "Then the crate would speed up."
        },
        {
          "text": "More than 150 N",
          "feedback": "Then the crate would slow down."
        }
      ]
    },
    {
      "id": "friction-drag.p-m-top-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A car's engine is giving its maximum driving force, but the car stops speeding up. Why?",
      "options": [
        {
          "text": "Air resistance and friction have risen to equal the driving force",
          "correct": true,
          "feedback": "Yes. The resultant force is now zero."
        },
        {
          "text": "The engine has stopped working",
          "feedback": "The engine is still giving its maximum force."
        },
        {
          "text": "The car's mass has increased",
          "feedback": "Mass doesn't change."
        },
        {
          "text": "Air resistance has fallen to zero",
          "feedback": "Drag is largest at high speed."
        }
      ]
    },
    {
      "id": "friction-drag.p-m-puck",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A hockey puck slides across ice and slowly comes to rest. What is the best explanation?",
      "options": [
        {
          "text": "A small friction force acts against its motion",
          "correct": true,
          "feedback": "Yes. This resultant force gradually reduces its speed."
        },
        {
          "text": "It runs out of force",
          "feedback": "Moving objects don't need a force to keep moving."
        },
        {
          "text": "Objects always stop by themselves",
          "feedback": "Only a resultant force can slow it."
        },
        {
          "text": "Its weight pulls it to a stop",
          "feedback": "Weight acts downwards, not against its motion."
        }
      ]
    },
    {
      "id": "friction-drag.p-x-friction",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A newton meter used to pull a block reads 0.4 N before it is attached. While pulling the block at a steady speed, it reads 4.6 N. What is the friction force on the block?",
      "answer": 4.2,
      "tolerance": 0.05,
      "explanation": "At steady speed the pull equals the friction. Correct for the zero error: 4.6 − 0.4 = 4.2 N.",
      "form": "practical",
      "unit": "N",
      "decimals": 1
    },
  ],
  // practice-bank:end
};
