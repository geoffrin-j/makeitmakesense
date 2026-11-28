import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bernoulli: Topic = {
  id: "bernoulli",
  title: "Bernoulli's principle",
  summary: "Blow over a strip of paper and it rises towards your breath. Faster air, lower pressure.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Hold a strip of paper just under your lower lip so it droops. Now blow hard straight across the top of it."],
      question: {
        kind: "mcq",
        id: "bernoulli.paper",
        question: "What does the paper do?",
        options: [
          {
            text: "It rises",
            correct: true,
            feedback: "Yes. The fast-moving air above has lower pressure than the still air below, so the paper is pushed up.",
          },
          { text: "It's pushed further down", feedback: "You'd expect that, but you're blowing across it, not onto it. The fast air above has lower pressure." },
          { text: "Nothing happens", feedback: "Try it: it lifts. The moving air above it is at lower pressure." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why? Follow a bit of fluid entering a narrow part of a pipe. By continuity it speeds up, so something must push it forward.",
        "That something is a pressure difference: higher pressure behind, lower ahead. So wherever the fluid is fast, its pressure is low.",
        "Bernoulli made this exact using the work–energy theorem. Work done by pressure goes into the fluid's kinetic and potential energy.",
      ],
    },
    {
      type: "name-it",
      term: "Bernoulli's principle",
      statement:
        "Along a streamline in steady flow of an incompressible, non-viscous fluid, the sum of pressure, kinetic energy per unit volume and potential energy per unit volume stays constant.",
      formula: "P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}",
    },
    {
      type: "derivation",
      title: "Bernoulli's equation",
      steps: [
        "An ideal liquid flows steadily through a pipe. At end 1: pressure $P_1$, speed $v_1$, height $h_1$; at end 2: $P_2$, $v_2$, $h_2$.",
        "In a short time a volume $\\Delta V$ is pushed in at end 1 and the same volume comes out at end 2. Net work done by the pressures: $W = (P_1 - P_2)\\Delta V$.",
        "That volume has mass $\\rho\\Delta V$. Its gain in KE is $\\tfrac12\\rho\\Delta V(v_2^2 - v_1^2)$ and its gain in PE is $\\rho\\Delta V g(h_2 - h_1)$.",
        "Work–energy theorem: $(P_1 - P_2)\\Delta V$ $= \\tfrac12\\rho\\Delta V(v_2^2 - v_1^2)$ $+ \\rho\\Delta Vg(h_2 - h_1)$.",
        "Divide by $\\Delta V$ and collect each end's terms on its own side.",
      ],
      result: "\\begin{gathered}P_1 + \\tfrac12\\rho v_1^2 + \\rho g h_1 \\\\ = P_2 + \\tfrac12\\rho v_2^2 + \\rho g h_2\\end{gathered}",
    },
    {
      type: "visual",
      visual: "venturi",
      caption: "Squeeze the middle of a horizontal pipe. The water speeds up there, and the pressure (shown by the height in each tube) drops.",
    },
    {
      type: "trap",
      messages: ["In a garden hose, the water in a narrow section moves faster than in a wide section at the same height."],
      question: {
        kind: "mcq",
        id: "bernoulli.fast-pressure",
        question: "Where is the water pressure higher?",
        options: [
          { text: "In the wide, slow section", correct: true, feedback: "Yes. With $h$ the same, $P + \\frac{1}{2}\\rho v^2$ is constant: more speed means less pressure." },
          { text: "In the narrow, fast section", feedback: "It feels as if fast water pushes harder, but along a streamline faster flow means lower pressure." },
          { text: "The same in both", feedback: "Only if the speed were the same. Here the narrow part is faster, so its pressure is lower." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Water flows through a horizontal pipe at 2.0 m/s and then enters a narrower part where it moves at 4.0 m/s."],
      question: {
        kind: "mcq",
        id: "bernoulli.drop",
        question: "By how much does the pressure fall?",
        options: [
          { text: "6000 Pa", correct: true, feedback: "Yes. $\\Delta P = \\frac{1}{2}\\rho(v_2^2 - v_1^2) = \\frac{1}{2} \\times 1000 \\times (16 - 4)$." },
          { text: "2000 Pa", feedback: "Use the squares of the speeds: $16 - 4 = 12$, not $4 - 2$." },
          { text: "8000 Pa", feedback: "That's $\\frac{1}{2}\\rho v_2^2$ alone. Subtract $\\frac{1}{2}\\rho v_1^2$." },
        ],
      },
      after: ["Set $v = 0$ everywhere and Bernoulli becomes $P_1 - P_2 = \\rho g(h_2 - h_1)$: the pressure-with-depth rule you already know."],
    },
    {
      type: "worked",
      problem: "Water flows along a horizontal pipe at 2.0 m s⁻¹ with pressure $1.5 \\times 10^5$ Pa. The pipe narrows to a quarter of its area. Find the speed and the pressure in the narrow part.",
      steps: [
        "Continuity: a quarter of the area means four times the speed, $v_2 = 8.0$ m s⁻¹.",
        "Bernoulli at the same height: $P_1 + \\tfrac12\\rho v_1^2 = P_2 + \\tfrac12\\rho v_2^2$.",
        "$P_1 - P_2 = \\tfrac12 \\times 1000 \\times (64 - 4)$ $= 3.0 \\times 10^4$ Pa. So $P_2 = 1.5 \\times 10^5 - 0.3 \\times 10^5$.",
      ],
      answer: "8.0 m s⁻¹ at $1.2 \\times 10^5$ Pa: faster, and lower pressure.",
    },
    {
      type: "explain-it",
      id: "bernoulli.explain-limits",
      prompt: "State the conditions under which Bernoulli's equation holds, and why each one matters.",
      modelAnswer:
        "The flow must be steady (not turbulent), so pressure and velocity at each point don't fluctuate. The fluid must be incompressible, because the derivation doesn't account for elastic energy stored by compression. It must be non-viscous, because viscosity turns some energy into heat, which the equation leaves out. And the equation applies along a single streamline.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bernoulli.exam-state",
          question: "Write Bernoulli's equation and name each term.",
          modelAnswer: "$P + \\frac{1}{2}\\rho v^2 + \\rho g h$ = constant: pressure, kinetic energy per unit volume, potential energy per unit volume.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bernoulli.exam-ar-rest",
          question:
            "**Assertion (A):** For a fluid at rest, Bernoulli's equation gives $P_1 - P_2 = \\rho g(h_2 - h_1)$.\n**Reason (R):** For a fluid at rest, the kinetic energy terms are zero.",
          options: ar(0, [
            "Correct. Drop the $\\frac{1}{2}\\rho v^2$ terms and the hydrostatic result is left.",
            "R is precisely why A follows, so it does explain it.",
            "R is true: $v = 0$.",
            "A is true: it's the pressure-with-depth relation.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bernoulli.exam-venturi",
          question:
            "Water flows through a horizontal pipe whose cross-section narrows from 20 cm² to 10 cm². The pressure difference between the wide and narrow parts is 600 Pa. Find the speed in the wide part.",
          modelAnswer:
            "Continuity: $v_2 = 2v_1$.\nBernoulli: $600 = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$ $= \\frac{1}{2} \\times 1000 \\times 3v_1^2$.\n$v_1^2 = 0.4$, so $v_1 \\approx 0.63$ m s⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bernoulli.exam-roof",
          question: "In a cyclone, strong winds blow over a flat roof. The roof may be lifted off because:",
          options: [
            {
              text: "Pressure above the roof falls below the pressure of the still air inside",
              correct: true,
              feedback: "Yes. Fast wind above means low pressure; the higher pressure inside pushes the roof up.",
            },
            { text: "The wind pushes the roof up from below", feedback: "The wind blows over the top. The upward push comes from the still air inside." },
            { text: "Pressure inside the house falls", feedback: "The air inside is still, so its pressure stays near normal. The outside pressure drops." },
            { text: "Air is pushed down onto the roof and it bounces", feedback: "Moving air over the top has lower pressure; the net force is upward." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Bernoulli's principle", meaning: "Along a streamline in steady, incompressible, non-viscous flow, $P + \\frac{1}{2}\\rho v^2 + \\rho g h$ is constant." },
      ],
      formulas: [
        { tex: "P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}", note: "Pressure + KE per volume + PE per volume.", units: "each term in Pa (J m⁻³)" },
      ],
      points: [
        "Same height: faster flow → lower pressure.",
        "With $v = 0$ it gives $\\Delta P = \\rho g \\Delta h$.",
        "Fails for viscous, turbulent or compressible flow.",
      ],
      mistakes: [
        "Don't say faster flow means higher pressure.",
        "Don't apply Bernoulli across turbulent or viscous flow.",
        "Don't forget the $\\rho g h$ term when heights differ.",
      ],
      examTips: [
        "Derive it from the work–energy theorem on a fluid element.",
        "Combine with continuity in Venturi problems.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bernoulli.p-statement",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Bernoulli's principle, explain each term in it, and give the conditions under which it holds.",
      "modelAnswer": "For streamline flow, the quantity $P + \\tfrac12\\rho v^2 + \\rho gh$ stays constant along a streamline.\n$P$ is the pressure, $\\tfrac12\\rho v^2$ is the kinetic energy per unit volume, and $\\rho gh$ is the potential energy per unit volume.\nIt holds for steady (streamline) flow of an incompressible fluid with no viscosity."
    },
    {
      "id": "bernoulli.p-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "State Bernoulli's principle and derive it for a fluid flowing steadily through a pipe of varying cross-section and height.",
      "modelAnswer": "Bernoulli's principle: for streamline flow of an ideal fluid, $P + \\tfrac12\\rho v^2 + \\rho gh$ is constant along a streamline.\nConsider fluid entering one end of a pipe at pressure $P_1$, speed $v_1$, height $h_1$, and leaving the other end at $P_2$, $v_2$, $h_2$; in time $\\Delta t$ a volume $\\Delta V$ passes through each end (continuity).\nThe net work done on the fluid by the pressure forces is $(P_1 - P_2)\\Delta V$.\nThis work changes its kinetic energy by $\\tfrac12\\rho\\Delta V(v_2^2 - v_1^2)$ and its potential energy by $\\rho g\\Delta V(h_2 - h_1)$.\nEquating and dividing by $\\Delta V$ gives $P_1 + \\tfrac12\\rho v_1^2 + \\rho gh_1 = P_2 + \\tfrac12\\rho v_2^2 + \\rho gh_2$."
    },
  ],
  // practice-bank:end
};
