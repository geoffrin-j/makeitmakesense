import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electricPotential: Topic = {
  id: "electric-potential",
  title: "Electrostatic potential and potential difference",
  summary: "Lifting a bucket up a hill stores energy; pushing a charge towards another charge does too. Potential is that stored energy per coulomb.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You push a small positive charge slowly towards a fixed positive charge. You have to keep pushing against the repulsion."],
      question: {
        kind: "mcq",
        id: "electric-potential.work",
        question: "Where does the work you do go?",
        options: [
          {
            text: "It is stored as electric potential energy of the charge",
            correct: true,
            feedback: "Yes. Like lifting a mass against gravity. Let go and the charge rushes back, turning that energy into kinetic energy.",
          },
          { text: "It is lost as heat", feedback: "Moving slowly, there's no friction loss: the energy is stored." },
          { text: "It vanishes", feedback: "Energy is conserved: it's stored as potential energy." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The electrostatic force is **conservative**: the work done in moving a charge from one point to another depends only on the end points, not on the path. So we can define a potential energy, as with gravity.",
        "Dividing by the charge gives something that depends only on the source charges: the **potential**.",
      ],
    },
    {
      type: "name-it",
      term: "Electrostatic potential",
      statement:
        "The electrostatic potential at a point is the work done by an external force in bringing a unit positive charge from infinity to that point, slowly (without acceleration). It is a **scalar**, measured in **volts** (1 V = 1 J C⁻¹). The **potential difference** between P and R is the work done per unit charge in moving a charge from R to P.",
      formula: "V_P - V_R = \\frac{W_{RP}}{q}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electric-potential.ev",
        question: "How much work is done in moving a 2 μC charge between two points with a potential difference of 50 V?",
        options: [
          { text: "1 × 10⁻⁴ J", correct: true, feedback: "Yes. W = qΔV = 2 × 10⁻⁶ × 50." },
          { text: "25 J", feedback: "Multiply, not divide: W = qV." },
          { text: "100 J", feedback: "Use q in coulombs: 2 × 10⁻⁶ C." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Only potential **differences** are physically meaningful; we are free to choose where V = 0. Usually we take V = 0 at **infinity**, far from all charges.",
        "A positive charge naturally moves from higher to lower potential, losing potential energy; a negative charge moves from lower to higher potential.",
      ],
    },
    {
      type: "trap",
      messages: ["A charge is moved from A to B by two different paths: a straight line, and a long winding route."],
      question: {
        kind: "mcq",
        id: "electric-potential.path",
        question: "In which case is more work done against the electric field?",
        options: [
          { text: "The same in both cases", correct: true, feedback: "Yes. The electrostatic field is conservative: work depends only on the end points." },
          { text: "The winding route", feedback: "Longer path, but the extra work cancels out: only the end points matter." },
          { text: "The straight line", feedback: "Work is path independent here." },
        ],
      },
    },
    {
      type: "worked",
      problem: "An external agent does 1.2 × 10⁻⁴ J of work to move a 3.0 μC charge slowly from point R to point P in an electrostatic field. (a) Find $V_P - V_R$. (b) How much work must the agent do to carry a 2.0 μC charge from P back to R?",
      steps: [
        "(a) $V_P - V_R = \\frac{W_{RP}}{q}$ $= \\frac{1.2 \\times 10^{-4}}{3.0 \\times 10^{-6}}$ $= 40$ V. P is at the higher potential.",
        "(b) $W_{PR} = q(V_R - V_P)$ $= 2.0 \\times 10^{-6} \\times (-40)$ $= -8.0 \\times 10^{-5}$ J.",
        "The negative sign means the field itself pushes the charge from P to R; the agent only holds it back. The path taken doesn't matter.",
      ],
      answer: "40 V; −8.0 × 10⁻⁵ J (the field does the work).",
    },
    {
      type: "explain-it",
      id: "electric-potential.explain",
      prompt: "Define electrostatic potential and explain why we can define a potential at all for an electrostatic field.",
      modelAnswer:
        "The electrostatic potential at a point is the work done by an external agent in bringing a unit positive test charge from infinity to that point without acceleration; its unit is the volt (J/C). A potential can be defined because the electrostatic force is conservative: the work done in moving a charge between two points depends only on the points, not on the path. So each point can be given a definite value of potential energy per unit charge.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electric-potential.exam-unit",
          question: "Is electrostatic potential a scalar or a vector? Write its SI unit.",
          modelAnswer: "A scalar; the volt (J C⁻¹).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electric-potential.exam-ar-path",
          question:
            "**Assertion (A):** The work done in moving a charge between two points in an electrostatic field is independent of the path.\n**Reason (R):** The electrostatic force is conservative.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electric-potential.exam-work",
          question: "An electron is moved from a point at 20 V to a point at 120 V. Find the work done by the field and say whether the electron gains or loses potential energy.",
          modelAnswer: "The change in potential energy is qΔV = (−1.6 × 10⁻¹⁹)(120 − 20) = −1.6 × 10⁻¹⁷ J, so the electron loses potential energy.\nThe field does positive work of 1.6 × 10⁻¹⁷ J on it (a negative charge moves naturally towards higher potential).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electric-potential.exam-kinetic",
          question: "A proton is accelerated from rest through a potential difference of 1000 V. Its kinetic energy is:",
          options: [
            { text: "1.6 × 10⁻¹⁶ J (1000 eV)", correct: true, feedback: "Yes. K = qV." },
            { text: "1000 J", feedback: "Multiply by the proton's charge 1.6 × 10⁻¹⁹ C." },
            { text: "1.6 × 10⁻²² J", feedback: "Multiply, not divide, by 1000." },
            { text: "zero", feedback: "The field does work on it." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electrostatic potential", meaning: "Work done by an external force in bringing a unit positive charge from infinity to the point without acceleration. Scalar; unit volt." },
        { term: "Potential difference", meaning: "Work done per unit charge in moving a charge between two points." },
      ],
      formulas: [{ tex: "W = q(V_P - V_R)", note: "Work to move q from R to P." }],
      points: [
        "Electrostatic force is conservative: work is path independent.",
        "V = 0 is usually taken at infinity; only differences matter.",
        "Positive charges move from high to low potential.",
      ],
      mistakes: ["Don't forget the sign of q when finding work.", "Don't treat potential as a vector."],
      examTips: ["State 'without acceleration' and 'unit positive charge' in the definition."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-potential.p-define-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define electric potential and potential difference. State the SI unit of each.",
      "modelAnswer": "The potential at a point is the work done by an external agent in bringing a unit positive charge slowly from infinity to that point.\nThe potential difference between two points is the work done per unit positive charge in moving a test charge slowly from one to the other.\nBoth are measured in volts, where one volt is one joule per coulomb."
    },
    {
      "id": "electric-potential.p-ar-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The potential can be zero at a point where the electric field is not zero.\n**Reason (R):** Since the field is minus the gradient of potential, the field must be zero wherever the potential is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: E depends on how V changes, not on its value."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. On a dipole's equatorial line, V = 0 but E ≠ 0."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electric-potential.p-gun-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In an electron gun, electrons leave a hot cathode almost at rest and are accelerated towards an anode held at 500 V relative to the cathode. The anode is 2 cm from the cathode.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electric-potential.p-gun-m-1",
          "question": "The kinetic energy gained by each electron is",
          "options": [
            {
              "text": "250 eV",
              "feedback": "No half here: KE = eV."
            },
            {
              "text": "500 eV",
              "correct": true,
              "feedback": "eV for a charge e through 500 V."
            },
            {
              "text": "500 J",
              "feedback": "That's in electronvolts."
            },
            {
              "text": "1000 eV",
              "feedback": "One electron charge."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-potential.p-gun-m-2",
          "question": "In joules, this energy is",
          "options": [
            {
              "text": "8 × 10⁻¹⁹ J",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "3.2 × 10⁻²² J",
              "feedback": "Multiply by 500."
            },
            {
              "text": "8 × 10⁻¹⁷ J",
              "correct": true,
              "feedback": "500 × 1.6 × 10⁻¹⁹."
            },
            {
              "text": "1.6 × 10⁻¹⁹ J",
              "feedback": "That's 1 eV."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-potential.p-gun-m-3",
          "question": "If the field between them is uniform, its magnitude is",
          "options": [
            {
              "text": "1 × 10⁴ V m⁻¹",
              "feedback": "500/0.02 = 25 000."
            },
            {
              "text": "250 V m⁻¹",
              "feedback": "Divide by 0.02 m."
            },
            {
              "text": "2.5 × 10⁴ V m⁻¹",
              "correct": true,
              "feedback": "E = V/d = 500/0.02."
            },
            {
              "text": "10 V m⁻¹",
              "feedback": "Use metres: 0.02 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-potential.p-gun-m-4",
          "question": "A proton accelerated through the same 500 V (in the opposite direction) gains",
          "options": [
            {
              "text": "the same speed",
              "feedback": "It's heavier, so it's slower."
            },
            {
              "text": "the same energy, 500 eV, but less speed",
              "correct": true,
              "feedback": "Same charge size; larger mass."
            },
            {
              "text": "less energy",
              "feedback": "Same charge magnitude."
            },
            {
              "text": "more energy, as it is heavier",
              "feedback": "Energy = qV, independent of mass."
            }
          ]
        }
      ]
    },
    {
      "id": "electric-potential.p-relation-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the relation between electric field and potential. Use it to explain why the field points from high to low potential and why equipotentials are closer together where the field is stronger.",
      "modelAnswer": "Consider two equipotentials at V and V + dV, a small perpendicular distance dl apart.\nMoving a unit positive charge from the higher to the lower one, the field does work E dl on it, which equals the fall in potential |dV|.\nSo the field is E = −dV/dl, the negative of the rate of change of potential along the normal.\nThe minus sign shows that the field points in the direction in which the potential falls most steeply.\nSince E = |dV|/dl, for a fixed step in potential the spacing dl is smaller where E is larger, so equipotentials crowd together in strong fields."
    },
    {
      "id": "electric-potential.p-work-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A charge of 2 μC is moved from point A at 50 V to point B at −30 V. Find the work done by an external agent and by the field.",
      "modelAnswer": "The external agent does work W = q(VB − VA) = 2 × 10⁻⁶ × (−30 − 50) = −1.6 × 10⁻⁴ J.\nThe field does +1.6 × 10⁻⁴ J, since the positive charge moves to a lower potential."
    },
  ],
  // practice-bank:end
};
