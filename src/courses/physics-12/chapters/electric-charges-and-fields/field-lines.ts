import type { Topic } from "../../schema";
import { ar } from "../shared";

export const fieldLines: Topic = {
  id: "field-lines",
  title: "Electric field lines",
  summary: "Faraday drew invisible fields as curves. Their direction shows which way a charge is pushed; their crowding shows how hard.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two electric field lines are drawn crossing each other at a point P."],
      question: {
        kind: "mcq",
        id: "field-lines.cross",
        question: "Why is that impossible?",
        options: [
          {
            text: "At P the field would have two directions at once",
            correct: true,
            feedback: "Yes. The field at a point has one direction; a test charge there could only be pushed one way.",
          },
          { text: "Lines would short-circuit", feedback: "They're not wires. The field at a point has a single direction." },
          { text: "It isn't impossible", feedback: "A crossing would mean two directions of E at one point." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electric field line",
      statement:
        "A curve drawn so that the **tangent** at each point gives the direction of the electric field there. The **density** of lines (number per unit area across them) shows the field's strength: crowded lines, strong field.",
    },
    {
      type: "visual",
      visual: "field-lines",
      caption: "Compare equal and opposite charges (a dipole), two like charges, and unequal charges.",
    },
    {
      type: "chat",
      messages: [
        "**Properties.** (i) Field lines start on positive charges and end on negative charges (or go to or come from infinity). (ii) In a charge-free region they are continuous curves without breaks. (iii) Two lines never cross. (iv) Electrostatic field lines never form closed loops, because the electrostatic field is conservative.",
        "For a single point charge the lines are straight and radial: outwards from +q, inwards to −q. In 3D their density falls as 1/r², just like E.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "field-lines.uniform",
        question: "What do field lines look like in a uniform field, such as between two large charged parallel plates?",
        options: [
          { text: "Parallel, equally spaced straight lines", correct: true, feedback: "Yes. Same direction and same density everywhere." },
          { text: "Radial lines", feedback: "That's a point charge." },
          { text: "Closed loops", feedback: "Electrostatic lines never form closed loops." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A positive test charge is released from rest on a curved field line."],
      question: {
        kind: "mcq",
        id: "field-lines.follow",
        question: "Does it travel along the field line?",
        options: [
          {
            text: "Not in general: the force is along the tangent, but once moving, its inertia carries it off a curved line",
            correct: true,
            feedback: "Yes. Field lines show the direction of force (acceleration), not the path. On a straight line it would follow it.",
          },
          { text: "Yes, always exactly", feedback: "Only for straight field lines; on curves its momentum carries it off." },
          { text: "It moves perpendicular to the line", feedback: "The force is along the tangent to the line." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "field-lines.explain",
      prompt: "State four properties of electric field lines and explain why two field lines cannot cross.",
      modelAnswer:
        "Field lines start from positive charges and end on negative charges (or at infinity). In a charge-free region they are continuous curves without breaks. They never form closed loops in an electrostatic field. Their density shows the strength of the field. Two lines cannot cross because at the crossing point there would be two tangents, meaning two directions of the electric field at one point, which is impossible.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "field-lines.exam-strength",
          question: "How does the spacing of field lines indicate the strength of the field?",
          modelAnswer: "Where lines are closer together the field is stronger; where they spread out it is weaker.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "field-lines.exam-ar-loops",
          question:
            "**Assertion (A):** Electrostatic field lines do not form closed loops.\n**Reason (R):** The electrostatic field is conservative.",
          options: ar(0, [
            "Correct. A closed loop would let a charge gain energy going round it.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "field-lines.exam-sketch",
          question: "Describe the field lines for (a) a single negative charge, (b) two equal positive charges.",
          modelAnswer: "(a) Straight radial lines coming in from infinity and ending on the charge.\n(b) Lines start on each charge and curve away from each other; there is a neutral point midway where no lines pass and the field is zero.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "field-lines.exam-count",
          question: "If 8 field lines are drawn leaving a charge +q, how many lines should end on a charge −2q nearby (with the drawing scaled consistently)?",
          options: [
            { text: "16", correct: true, feedback: "Yes. The number of lines is proportional to the charge." },
            { text: "8", feedback: "−2q has twice the charge: twice the lines." },
            { text: "4", feedback: "More charge, more lines." },
            { text: "0", feedback: "Lines end on negative charges." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Electric field line", meaning: "A curve whose tangent at every point gives the direction of the electric field there." }],
      points: [
        "Start on +, end on − (or at infinity); continuous in charge-free regions.",
        "Never cross; never form closed loops (conservative field).",
        "Density of lines ∝ field strength; number of lines ∝ charge.",
        "Uniform field: parallel, equally spaced lines.",
      ],
      mistakes: ["Don't treat field lines as the paths of charges."],
      examTips: ["Draw arrows on field lines, and show a neutral point for like charges."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "field-lines.p-ar-cross",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Two electric field lines never cross each other.\n**Reason (R):** At any point the electric field has only one direction.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. A crossing would mean two directions at one point."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "field-lines.p-properties",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three properties of electric field lines.",
      "modelAnswer": "Field lines start on positive charges and end on negative charges (or at infinity).\nTwo field lines never cross, because the field has a single direction at each point.\nThey are closer together where the field is stronger, and never form closed loops in electrostatics."
    },
    {
      "id": "field-lines.p-lines-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is an electric field line? Describe (in words) the field lines of (a) an isolated positive charge, (b) an electric dipole, (c) two equal positive charges, and (d) a uniform field.",
      "modelAnswer": "An electric field line is a curve whose tangent at every point gives the direction of the field; the density of lines shows its strength.\n(a) For an isolated positive charge, the lines are straight and radially outwards, to infinity.\n(b) For a dipole, the lines start on +q, curve round and end on −q.\n(c) For two equal positive charges, the lines start on each charge and bend away from each other, leaving a neutral point midway with no lines.\n(d) A uniform field has straight, parallel, equally spaced lines."
    },
    {
      "id": "field-lines.p-no-loop",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why can't electrostatic field lines form closed loops?",
      "modelAnswer": "The electrostatic field is conservative: the work done in taking a charge round any closed path is zero.\nIf a field line formed a closed loop, a charge moved along it would have work done on it all the way round, giving non-zero work, which is impossible."
    },
  ],
  // practice-bank:end
};
