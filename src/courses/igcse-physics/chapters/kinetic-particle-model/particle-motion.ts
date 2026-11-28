import type { Topic } from "../../schema";

export const particleMotion: Topic = {
  id: "particle-motion",
  title: "Temperature, gas pressure and Brownian motion",
  summary: "Hotter means faster particles, down to absolute zero at −273 °C. How moving particles create gas pressure, and the jiggling smoke specks that proved particles exist.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["In 1827 a botanist looked at tiny grains in water through a microscope. They jiggled about randomly, all the time, even though the water was perfectly still."],
      question: {
        kind: "mcq",
        id: "particle-motion.pollen",
        question: "What was making them move?",
        options: [
          { text: "Invisible water molecules hitting them unevenly from all sides", correct: true, feedback: "Yes. This random motion is evidence that liquids and gases are made of moving particles." },
          { text: "The grains were alive and swimming", feedback: "Dead grains, and even specks of dust or smoke, move the same way." },
          { text: "Currents in the water", feedback: "The water was still; currents would carry grains together, not jiggle each one randomly." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **kinetic particle model**: particles are always moving. The higher the temperature, the faster they move: the **average kinetic energy** of the particles increases with temperature.",
        "Cool something down and its particles slow down. At **absolute zero**, −273 °C, the particles have the least kinetic energy they can have. Nothing can be colder.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "particle-motion.cool",
        question: "What happens to the particles of a gas as it is cooled?",
        options: [
          { text: "They move more slowly: their average kinetic energy decreases", correct: true, feedback: "Yes. Temperature is linked to the particles' kinetic energy." },
          { text: "They get smaller", feedback: "Particles don't change size." },
          { text: "They stop moving at 0 °C", feedback: "They're still moving at 0 °C; the lowest possible temperature is −273 °C." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Gas **pressure**: gas particles move randomly and keep colliding with the walls of their container. Each collision pushes on the wall. Many collisions every second produce a steady push: the gas pressure.",
        "**Extended:** each collision exerts a force on the surface; pressure is the total force per unit area of the surface.",
      ],
    },
    {
      type: "visual",
      visual: "brownian-motion",
      caption: "The big speck is a smoke particle; the small dots are air molecules (normally far too small to see). Raise the temperature and watch the speck.",
    },
    {
      type: "name-it",
      term: "Brownian motion",
      statement: "The random motion of microscopic particles in a suspension (e.g. smoke in air, pollen in water) is evidence for the kinetic particle model. It is caused by random collisions between the microscopic particles and the fast-moving particles of the gas or liquid.",
    },
    {
      type: "trap",
      messages: ["**Extended:** a student writes: \"the smoke particles move because the air atoms are bigger than them.\""],
      question: {
        kind: "mcq",
        id: "particle-motion.size",
        question: "What should it say?",
        options: [
          { text: "Light, fast-moving air molecules hit the much bigger smoke particles unevenly, moving them", correct: true, feedback: "Yes. Smoke particles are microscopic (visible in a microscope); air molecules are far smaller and lighter, but very fast." },
          { text: "The smoke particles are atoms", feedback: "Smoke particles are microscopic specks, made of huge numbers of atoms." },
          { text: "The air molecules are visible in the microscope", feedback: "Only the smoke specks are visible; the air molecules are far too small." },
          { text: "Smoke particles move by themselves", feedback: "They move only because they are hit by air molecules." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "particle-motion.teach",
      prompt: "Teach it: describe what you see when smoke particles in air are viewed through a microscope, and explain what causes it.",
      modelAnswer:
        "The smoke particles are seen as bright specks that move in a random, jerky, zig-zag way, changing direction all the time. This is because the air molecules, which are too small to see, are moving quickly in random directions. They collide with the smoke particles unevenly from different sides, so the smoke particles are pushed in random directions. This is evidence that air is made of particles in constant random motion.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "particle-motion.exam-zero",
          question: "What is absolute zero?",
          options: [
            { text: "−273 °C, the temperature at which particles have the least kinetic energy", correct: true, feedback: "Yes." },
            { text: "0 °C, the freezing point of water", feedback: "Particles still move at 0 °C." },
            { text: "The temperature at which a gas condenses", feedback: "That's the boiling point, which differs for each substance." },
            { text: "−100 °C", feedback: "Absolute zero is −273 °C." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "particle-motion.exam-pressure",
          question: "Describe how the particles of a gas in a sealed container produce a pressure on its walls. [2]",
          modelAnswer: "The gas particles move randomly and collide with the walls.\nEach collision exerts a force on the wall; the force per unit area is the pressure.",
        },
        {
          format: "structured",
          kind: "written",
          id: "particle-motion.exam-brownian",
          question: "Explain why smoke particles in air move about randomly. [2]",
          modelAnswer: "Air molecules are moving quickly in random directions.\nThey collide with the smoke particles unevenly from different sides, so the smoke particles move randomly.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Absolute zero", meaning: "−273 °C (0 K): the lowest possible temperature, at which particles have the least kinetic energy." },
        { term: "Brownian motion", meaning: "The random motion of microscopic particles in a suspension, caused by collisions with the particles of the liquid or gas." },
      ],
      points: [
        "Higher temperature → particles move faster (greater average kinetic energy).",
        "Gas pressure is caused by particles colliding with surfaces. Extended: pressure = force per unit area from these collisions.",
        "Brownian motion is evidence for the kinetic particle model.",
        "Extended: microscopic particles are moved by collisions with light, fast-moving molecules; say atoms or molecules for the gas, microscopic particles for the smoke.",
      ],
      mistakes: [
        "Don't call smoke specks atoms or molecules.",
        "Don't say particles stop moving at 0 °C.",
      ],
      examTips: [
        "Brownian motion answers: random motion, collisions, fast-moving molecules, from all sides / unevenly.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "particle-motion.p-hotter",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What happens to the particles of a gas when its temperature rises?",
      "options": [
        {
          "text": "They get bigger",
          "feedback": "Particles don't change size."
        },
        {
          "text": "They move more slowly",
          "feedback": "Heating speeds them up."
        },
        {
          "text": "They move faster",
          "correct": true,
          "feedback": "Yes. Their average kinetic energy increases."
        },
        {
          "text": "They stop colliding",
          "feedback": "They collide more often."
        }
      ]
    },
    {
      "id": "particle-motion.p-abs-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is absolute zero in degrees Celsius?",
      "options": [
        {
          "text": "273 °C",
          "feedback": "It is below zero: −273 °C."
        },
        {
          "text": "−273 °C",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "−100 °C",
          "feedback": "Absolute zero is −273 °C."
        },
        {
          "text": "0 °C",
          "feedback": "That's the freezing point of water."
        }
      ]
    },
    {
      "id": "particle-motion.p-pressure-cause",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What causes the pressure of a gas on the walls of its container?",
      "options": [
        {
          "text": "Particles stopping moving",
          "feedback": "Moving particles cause pressure."
        },
        {
          "text": "Particles sticking to the walls",
          "feedback": "They bounce off; the collisions cause pressure."
        },
        {
          "text": "The weight of the container",
          "feedback": "The pressure comes from the gas particles."
        },
        {
          "text": "Particles colliding with the walls",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "particle-motion.p-brownian-see",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Smoke in air is viewed through a microscope. How do the smoke particles move?",
      "options": [
        {
          "text": "In circles",
          "feedback": "Their motion is random."
        },
        {
          "text": "Randomly, in a jerky zig-zag way",
          "correct": true,
          "feedback": "Yes. This is Brownian motion."
        },
        {
          "text": "Not at all",
          "feedback": "They jiggle constantly."
        },
        {
          "text": "In straight lines",
          "feedback": "They change direction all the time."
        }
      ]
    },
    {
      "id": "particle-motion.p-def-abs-zero",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by absolute zero.",
      "modelAnswer": "The lowest possible temperature, −273 °C (0 K), at which particles have the least kinetic energy.",
      "form": "definition"
    },
    {
      "id": "particle-motion.p-def-brownian",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by Brownian motion.",
      "modelAnswer": "The random motion of microscopic particles in a suspension in a liquid or gas.",
      "form": "definition"
    },
    {
      "id": "particle-motion.p-short-temp",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe the relationship between the temperature of a gas and the motion of its particles.",
      "modelAnswer": "As the temperature increases, the particles move faster.\nTheir average kinetic energy increases with temperature.",
      "form": "short"
    },
    {
      "id": "particle-motion.p-desc-pressure",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how the particles of a gas produce a pressure on the walls of a container.",
      "modelAnswer": "The gas particles move quickly in random directions.\nThey collide with the walls of the container and bounce off.\nEach collision exerts a force on the wall; together these produce the pressure.",
      "form": "descriptive"
    },
    {
      "id": "particle-motion.p-x-microscope",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "To observe Brownian motion of smoke particles, what apparatus is needed?",
      "options": [
        {
          "text": "A measuring cylinder",
          "feedback": "That measures volumes."
        },
        {
          "text": "A microscope and a smoke cell lit from the side",
          "correct": true,
          "feedback": "Yes. The smoke specks show up as bright points of light."
        },
        {
          "text": "A newton meter",
          "feedback": "That measures forces."
        },
        {
          "text": "A thermometer only",
          "feedback": "You need to see the specks, so a microscope."
        }
      ],
      "form": "practical"
    },
    {
      "id": "particle-motion.p-st-smoke",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student looks at smoke particles in air through a microscope.",
      "parts": [
        {
          "kind": "written",
          "id": "particle-motion.p-st-smoke-1",
          "question": "Describe the motion of the smoke particles.",
          "modelAnswer": "They move randomly in a jerky, zig-zag way.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "particle-motion.p-st-smoke-2",
          "question": "Explain what causes this motion.",
          "modelAnswer": "Air molecules are moving quickly in random directions.\nThey collide with the smoke particles from all sides unevenly, pushing them about.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "particle-motion.p-st-smoke-3",
          "question": "This motion is evidence for…",
          "options": [
            {
              "text": "the kinetic particle model of matter",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "air having no particles",
              "feedback": "It shows air has moving particles."
            },
            {
              "text": "smoke being a liquid",
              "feedback": "Smoke specks are solid particles."
            },
            {
              "text": "the smoke being alive",
              "feedback": "Smoke isn't alive."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "particle-motion.p-zero-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What happens to the particles of a substance at absolute zero?",
      "options": [
        {
          "text": "They have the least possible kinetic energy",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They break apart",
          "feedback": "Particles don't break apart."
        },
        {
          "text": "They move at their fastest",
          "feedback": "That's the opposite."
        },
        {
          "text": "They become a gas",
          "feedback": "Absolute zero is the coldest possible."
        }
      ]
    },
    {
      "id": "particle-motion.p-force-area",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** gas pressure is…",
      "options": [
        {
          "text": "the number of particles in the container",
          "feedback": "Pressure is force per unit area."
        },
        {
          "text": "the force exerted by particle collisions per unit area of the surface",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the mass of the gas per unit volume",
          "feedback": "That's density."
        },
        {
          "text": "the speed of the particles",
          "feedback": "Speed affects it, but pressure is force per unit area."
        }
      ],
      "extended": true
    },
    {
      "id": "particle-motion.p-light-fast",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** smoke particles in air are moved by collisions with…",
      "options": [
        {
          "text": "light, fast-moving air molecules",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "heavy, slow air molecules",
          "feedback": "Air molecules are much lighter than smoke particles, but fast."
        },
        {
          "text": "other smoke particles only",
          "feedback": "Mainly by air molecules."
        },
        {
          "text": "the microscope's light",
          "feedback": "Light doesn't push them noticeably."
        }
      ],
      "extended": true
    },
    {
      "id": "particle-motion.p-warmer-brown",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The smoke cell is warmed. What happens to the Brownian motion?",
      "options": [
        {
          "text": "It stops",
          "feedback": "It increases."
        },
        {
          "text": "It becomes slower",
          "feedback": "Warming speeds it up."
        },
        {
          "text": "It becomes more vigorous",
          "correct": true,
          "feedback": "Yes. The air molecules move faster, so the kicks are harder."
        },
        {
          "text": "It becomes regular",
          "feedback": "It stays random."
        }
      ]
    },
    {
      "id": "particle-motion.p-def-pressure",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by pressure, in terms of the particles of a gas.",
      "modelAnswer": "The force exerted by gas particles colliding with a surface, per unit area of that surface.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "particle-motion.p-short-evidence",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why Brownian motion is evidence for the kinetic particle model.",
      "modelAnswer": "It shows that the microscopic particles are being hit by particles we can't see.\nThis means the liquid or gas is made of tiny particles in constant random motion.",
      "form": "short"
    },
    {
      "id": "particle-motion.p-desc-brownian",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe and explain the motion of pollen grains suspended in water, seen through a microscope.",
      "modelAnswer": "The pollen grains move about randomly in a jerky, zig-zag way.\nWater molecules are moving quickly in random directions and collide with the grains.\nThe collisions are uneven from different sides, so the grains are pushed in random directions.",
      "form": "descriptive"
    },
    {
      "id": "particle-motion.p-x-smoke-cell",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a smoke-cell experiment, why is the light shone from the side?",
      "options": [
        {
          "text": "So the smoke particles scatter light and show up as bright specks",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To push the smoke particles",
          "feedback": "Light doesn't move them noticeably."
        },
        {
          "text": "To measure the temperature",
          "feedback": "It makes the specks visible."
        },
        {
          "text": "To heat the smoke",
          "feedback": "Light isn't used to heat it."
        }
      ],
      "form": "practical"
    },
    {
      "id": "particle-motion.p-st-zero",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Scientists cool a sample of helium gas to very low temperatures.",
      "parts": [
        {
          "kind": "written",
          "id": "particle-motion.p-st-zero-1",
          "question": "State what happens to the motion of the helium atoms as it is cooled.",
          "modelAnswer": "They move more slowly (their kinetic energy decreases).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "particle-motion.p-st-zero-2",
          "question": "State the lowest possible temperature in °C and in K.",
          "modelAnswer": "The lowest possible temperature is −273 °C.\nIn kelvin this is 0 K (absolute zero).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "particle-motion.p-st-zero-3",
          "question": "The helium is in a sealed container of fixed volume. State and explain what happens to its pressure as it cools.",
          "modelAnswer": "The pressure decreases.\nThe slower atoms hit the walls less often and with less force.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "particle-motion.p-atoms-term",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in a Brownian motion experiment with smoke in air, which term correctly describes what hits the smoke specks?",
      "options": [
        {
          "text": "Light particles from the lamp",
          "feedback": "The air molecules do."
        },
        {
          "text": "Air molecules",
          "correct": true,
          "feedback": "Yes. Use atoms or molecules for the gas, and microscopic particles for the smoke."
        },
        {
          "text": "Smoke molecules",
          "feedback": "The specks themselves are microscopic particles; they're hit by air molecules."
        },
        {
          "text": "Electrons",
          "feedback": "The air molecules hit them."
        }
      ],
      "extended": true
    },
    {
      "id": "particle-motion.p-kinetic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two gases are at the same temperature. What is the same for both?",
      "options": [
        {
          "text": "The average kinetic energy of their particles",
          "correct": true,
          "feedback": "Yes. Temperature measures this."
        },
        {
          "text": "The speed of every particle",
          "feedback": "Particles have a range of speeds."
        },
        {
          "text": "The mass of their particles",
          "feedback": "Different gases have different masses."
        },
        {
          "text": "Their pressure",
          "feedback": "Pressure depends on volume and amount too."
        }
      ]
    },
    {
      "id": "particle-motion.p-pressure-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What would the pressure of a gas be at absolute zero, in theory?",
      "options": [
        {
          "text": "Zero, because the particles would have the least kinetic energy and not hit the walls",
          "correct": true,
          "feedback": "Yes (in theory; real gases liquefy first)."
        },
        {
          "text": "The same as at 0 °C",
          "feedback": "It falls as temperature falls."
        },
        {
          "text": "273 kPa",
          "feedback": "There's no such rule."
        },
        {
          "text": "Very high",
          "feedback": "Particles slow down, so pressure falls."
        }
      ]
    },
    {
      "id": "particle-motion.p-more-collisions",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a gas is heated at constant volume. Why does the pressure increase?",
      "options": [
        {
          "text": "The particles hit the walls more often and each collision exerts a larger force",
          "correct": true,
          "feedback": "Yes: both effects."
        },
        {
          "text": "The particles get bigger",
          "feedback": "They don't."
        },
        {
          "text": "The walls move inwards",
          "feedback": "The volume is constant."
        },
        {
          "text": "There are more particles",
          "feedback": "The amount of gas is fixed."
        }
      ],
      "extended": true
    },
    {
      "id": "particle-motion.p-def-microscopic",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** explain the difference between the terms microscopic particles and molecules in a Brownian motion experiment.",
      "modelAnswer": "Microscopic particles (e.g. smoke specks) are visible in a microscope, whereas the molecules of the air are far smaller and cannot be seen.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "particle-motion.p-short-faster",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why small, light molecules can move a much larger smoke particle.",
      "modelAnswer": "The molecules move very fast and collide with the smoke particle in huge numbers.\nThe collisions are unbalanced at any moment, so there is a resultant force that moves the particle.",
      "form": "short",
      "extended": true
    },
    {
      "id": "particle-motion.p-desc-model",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** use the kinetic particle model to explain why a gas exerts a pressure, and why the pressure increases when the gas is heated at constant volume.",
      "modelAnswer": "Gas particles move quickly in random directions and collide with the walls of the container.\nEach collision exerts a force on the wall; pressure is the total force per unit area.\nWhen heated, the particles gain kinetic energy and move faster.\nThey collide with the walls more often and with greater force, so the force per unit area, the pressure, increases.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "particle-motion.p-x-focus",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a smoke cell, a student sees only blurry light. What should she adjust first?",
      "options": [
        {
          "text": "The focus of the microscope",
          "correct": true,
          "feedback": "Yes. Sharp specks need the microscope focused on the smoke."
        },
        {
          "text": "The temperature of the room",
          "feedback": "That changes the motion, not the image."
        },
        {
          "text": "The amount of smoke to zero",
          "feedback": "She needs smoke to see specks."
        },
        {
          "text": "The colour of the lamp",
          "feedback": "Focus first."
        }
      ],
      "form": "practical"
    },
    {
      "id": "particle-motion.p-st-brownian",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** in 1905, the random motion of pollen and dust particles was used as evidence that molecules exist.",
      "parts": [
        {
          "kind": "written",
          "id": "particle-motion.p-st-brownian-1",
          "question": "Describe what is seen when dust particles in water are viewed through a microscope.",
          "modelAnswer": "The particles move randomly in a jerky, zig-zag way, changing direction constantly.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "particle-motion.p-st-brownian-2",
          "question": "Explain why the dust particles move like this.",
          "modelAnswer": "Water molecules move quickly in random directions and hit the dust particles.\nThe collisions are uneven, so there is a resultant force in a random direction that changes all the time.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "particle-motion.p-st-brownian-3",
          "question": "Explain why the water molecules themselves are not seen.",
          "modelAnswer": "They are far too small to be seen with the microscope (much smaller than the dust particles).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "particle-motion.p-st-brownian-4",
          "question": "Predict how the motion changes if the water is warmer, and explain.",
          "modelAnswer": "The motion becomes more vigorous (faster).\nThe water molecules move faster, so they hit the dust particles harder and more often.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
