import type { Topic } from "../../schema";
import { ar } from "../shared";

export const heatWork: Topic = {
  id: "heat-work",
  title: "Heat, internal energy and work",
  summary: "You can warm your hands by holding a hot cup or by rubbing them together. Same result, two different routes.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Your hands are cold. You can hold a cup of hot chai, or rub your palms together fast."],
      question: {
        kind: "mcq",
        id: "heat-work.hands",
        question: "What's the difference between the two?",
        options: [
          {
            text: "The cup transfers heat; rubbing does work. Both raise the internal energy of your hands",
            correct: true,
            feedback: "Yes. Heat flows because of a temperature difference; work is energy transferred by forces moving things. Either way, internal energy rises.",
          },
          { text: "Only the cup gives real heat; rubbing just feels warm", feedback: "Rubbing really warms your skin: friction does work that becomes internal energy." },
          { text: "There's no difference at all", feedback: "The end result is similar, but the mechanisms differ: heat flow versus work." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Rubbing your palms and holding hot chai both warm your hands. Either way, the same thing inside your hands increases: the jiggling energy of their molecules.",
      ],
    },
    {
      type: "name-it",
      term: "Internal energy",
      statement:
        "The sum of the kinetic and potential energies of a system's molecules, measured in the frame where its centre of mass is at rest. It counts only the random, disordered motion, not the motion of the body as a whole. It is a **state variable**: it depends only on the state, not on how the system got there.",
    },
    {
      type: "chat",
      messages: [
        "**Heat** and **work** are two ways of transferring energy into or out of a system. Heat flows because of a temperature difference. Work is done by forces, like a piston pushing on a gas. Heat and work are not things a system 'has'. It makes no sense to say a gas contains 50 J of heat, only that 50 J of heat flowed in during some process.",
      ],
    },
    {
      type: "trap",
      messages: ["A bullet is flying at high speed."],
      question: {
        kind: "mcq",
        id: "heat-work.bullet",
        question: "Is its kinetic energy as a whole part of its internal energy?",
        options: [
          {
            text: "No: internal energy counts only the random motion of molecules relative to the centre of mass",
            correct: true,
            feedback: "Yes. When it hits a target and stops, some of that ordered kinetic energy becomes disordered internal energy, and it heats up.",
          },
          { text: "Yes: all kinetic energy is internal energy", feedback: "Motion of the body as a whole isn't included. Internal energy is the random motion inside it." },
          { text: "Only if the bullet is hot", feedback: "Hot or not, its bulk motion doesn't count as internal energy." },
        ],
      },
    },
    {
      type: "predict",
      messages: [
        "Careful when you switch subjects. In physics (NCERT), $\\Delta W$ is work done **by** the system. In chemistry (NCERT), $w$ is work done **on** the system.",
      ],
      question: {
        kind: "mcq",
        id: "heat-work.sign",
        question: "A gas expands and pushes a piston out, doing 200 J of work. What is the work in each subject's convention?",
        options: [
          { text: "Physics $\\Delta W = +200$ J; chemistry $w = -200$ J", correct: true, feedback: "Yes. Same event, opposite signs. Physics writes $\\Delta Q = \\Delta U + \\Delta W$; chemistry writes $\\Delta U = q + w$." },
          { text: "Both +200 J", feedback: "Chemistry counts work done on the system, and here the gas does work on its surroundings: $w = -200$ J." },
          { text: "Physics −200 J; chemistry +200 J", feedback: "The other way round: physics counts work done by the gas as positive." },
        ],
      },
    },
    {
      type: "worked",
      problem: "1.0 kg of water in an insulated container is stirred by a paddle, which does 4186 J of work on it. By how much does its temperature rise?",
      steps: [
        "Insulated, so no heat flows: all the work goes into the water's internal energy.",
        "The same rise in internal energy would need 4186 J of heat: $\\Delta T = \\frac{4186}{1.0 \\times 4186}$.",
        "Joule used exactly this kind of experiment to show that work and heat are two ways of transferring the same energy.",
      ],
      answer: "1 K.",
    },
    {
      type: "explain-it",
      id: "heat-work.explain-state",
      prompt: "Explain why internal energy is a state variable but heat is not.",
      modelAnswer:
        "Internal energy is the total molecular energy of the system at a given moment, so it has a definite value for each equilibrium state; the change between two states is the same whatever route is taken. Heat is energy transferred during a process. Different routes between the same two states can involve different amounts of heat (and work), so heat depends on the path and isn't a property of the state.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "heat-work.exam-define",
          question: "Define internal energy of a system.",
          modelAnswer: "The sum of the kinetic and potential energies of its molecules, in the frame where its centre of mass is at rest.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "heat-work.exam-ar-path",
          question:
            "**Assertion (A):** The change in internal energy between two states is the same for every path.\n**Reason (R):** Internal energy is a state variable.",
          options: ar(0, [
            "Correct. A state variable's change depends only on the end states.",
            "R is the reason $\\Delta U$ is path-independent, so it does explain A.",
            "R is true: $U$ depends only on the state.",
            "A is true: unlike $Q$ and $W$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "heat-work.exam-two-ways",
          question: "Give two ways of raising the temperature of a gas in a cylinder, one by heat and one by work.",
          modelAnswer:
            "Heat: place the cylinder in contact with a hotter body (e.g. a flame) so heat flows in.\nWork: push the piston in quickly, compressing the gas; the work done on it raises its internal energy and temperature.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "heat-work.exam-which-state",
          question: "Which of these is NOT a state variable?",
          options: [
            { text: "Work done on the gas", correct: true, feedback: "Yes. Work depends on the path between states." },
            { text: "Internal energy", feedback: "Internal energy is a state variable." },
            { text: "Temperature", feedback: "Temperature is a state variable." },
            { text: "Pressure", feedback: "Pressure is a state variable." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Internal energy", meaning: "Sum of molecular kinetic and potential energies in the centre-of-mass frame (random motion only); a state variable." },
      ],
      points: [
        "Heat and work are modes of energy transfer, not things a system contains.",
        "$U$ depends only on the state; $Q$ and $W$ depend on the path.",
        "Physics (NCERT): $\\Delta W$ = work done BY the system. Chemistry (NCERT): $w$ = work done ON the system.",
        "Bulk motion of a body is not part of its internal energy.",
      ],
      mistakes: [
        "Don't say a body 'contains' heat or work.",
        "Don't count the bulk kinetic energy of a body as internal energy.",
        "Don't mix physics and chemistry sign conventions for work.",
      ],
      examTips: [
        "Check which sign convention a question uses.",
        "Give one example each of changing $U$ by heat and by work.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "heat-work.p-heat-vs-work",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Heat and work are both ways of transferring energy. How do they differ?",
      "modelAnswer": "Heat is energy transferred because of a temperature difference between a system and its surroundings.\nWork is energy transferred by other means, such as a force moving a piston, without needing any temperature difference."
    },
  ],
  // practice-bank:end
};
