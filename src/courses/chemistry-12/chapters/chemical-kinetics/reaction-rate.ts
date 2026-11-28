import type { Topic } from "../../schema";
import { ar } from "../shared";

export const reactionRate: Topic = {
  id: "reaction-rate",
  title: "Rate of a chemical reaction",
  summary: "Fireworks explode in a flash; iron rusts over years. Kinetics measures how fast a reaction goes: the change in concentration per unit time.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Thermodynamics tells you that diamond should slowly turn into graphite at room temperature. Yet diamonds last for millions of years."],
      question: {
        kind: "mcq",
        id: "reaction-rate.diamond",
        question: "What does this tell you?",
        options: [
          {
            text: "Whether a reaction can happen and how fast it happens are different questions",
            correct: true,
            feedback: "Yes. Thermodynamics says diamond → graphite is feasible; kinetics says it's unimaginably slow. This chapter is about the second question.",
          },
          { text: "Thermodynamics is wrong about diamond", feedback: "It's right: the change is feasible. It's just extremely slow." },
          { text: "Diamond is already at equilibrium with graphite", feedback: "Graphite is more stable; diamond just converts too slowly to notice." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Chemical kinetics** studies reaction rates, the factors that affect them, and the **mechanism**: the sequence of steps by which reactants become products.",
        "Rate means change per unit time. For $\\ce{R -> P}$, as time passes, [R] falls and [P] rises. The **average rate** over a time interval Δt is $r_{\\text{av}} = -\\dfrac{\\Delta[\\ce{R}]}{\\Delta t} = +\\dfrac{\\Delta[\\ce{P}]}{\\Delta t}$. The minus sign makes the rate positive, since Δ[R] is negative.",
        "Units are concentration per time, usually mol L⁻¹ s⁻¹. For gases, partial pressures can be used: atm s⁻¹.",
      ],
    },
    {
      type: "predict",
      messages: ["In a reaction, [R] falls from 0.040 M to 0.030 M in the first 10 s, and from 0.030 M to 0.024 M in the next 10 s."],
      question: {
        kind: "mcq",
        id: "reaction-rate.slows",
        question: "What do you notice about the average rate?",
        options: [
          { text: "It falls: 1.0 × 10⁻³ then 6 × 10⁻⁴ mol L⁻¹ s⁻¹, as reactant is used up", correct: true, feedback: "Yes. Rates usually drop as reactant concentrations drop." },
          { text: "It stays constant", feedback: "Compare the drops: 0.010 M, then 0.006 M, in equal times." },
          { text: "It rises", feedback: "Less change in the same time means a slower rate." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Instantaneous rate",
      statement:
        "Because the rate keeps changing, the average rate over a long interval hides what's happening at any moment. The **instantaneous rate** is the rate at a particular instant: the average rate as Δt → 0. It equals the **slope of the tangent** to the concentration–time curve at that instant: $r_{\\text{inst}} = -\\dfrac{d[\\ce{R}]}{dt} = \\dfrac{d[\\ce{P}]}{dt}$.",
    },
    {
      type: "chat",
      messages: [
        "When the stoichiometric coefficients aren't all 1, the species change at different speeds. In $\\ce{2HI(g) -> H2(g) + I2(g)}$, HI disappears twice as fast as H₂ appears.",
        "To get one rate for the reaction, divide each change by its coefficient: Rate $= -\\dfrac{1}{2}\\dfrac{\\Delta[\\ce{HI}]}{\\Delta t} = \\dfrac{\\Delta[\\ce{H2}]}{\\Delta t} = \\dfrac{\\Delta[\\ce{I2}]}{\\Delta t}$.",
      ],
    },
    {
      type: "trap",
      messages: ["For $\\ce{N2 + 3H2 -> 2NH3}$, a student says: \"the rate of the reaction is the rate at which H₂ disappears\"."],
      question: {
        kind: "mcq",
        id: "reaction-rate.coeffs",
        question: "What's the correct rate expression?",
        options: [
          {
            text: "Rate = −Δ[N₂]/Δt = −⅓ Δ[H₂]/Δt = ½ Δ[NH₃]/Δt",
            correct: true,
            feedback: "Yes. Dividing by the coefficients gives the same number whichever species you follow.",
          },
          { text: "Rate = −Δ[H₂]/Δt", feedback: "That's three times the rate of the reaction as defined." },
          { text: "Rate = Δ[NH₃]/Δt only", feedback: "That's twice the reaction rate; divide by 2." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For $\\ce{2N2O5(g) -> 4NO2(g) + O2(g)}$, [N₂O₅] falls from 1.80 to 1.50 mol L⁻¹ in 120 s. Find the rate of the reaction and the rate of formation of NO₂ over this interval.",
      steps: [
        "Rate of disappearance of N₂O₅ $= -\\dfrac{\\Delta[\\ce{N2O5}]}{\\Delta t} = \\dfrac{0.30}{120}$ $= 2.5 \\times 10^{-3}$ mol L⁻¹ s⁻¹.",
        "Rate of reaction $= \\dfrac{1}{2} \\times 2.5 \\times 10^{-3}$ $= 1.25 \\times 10^{-3}$ mol L⁻¹ s⁻¹.",
        "Rate of formation of NO₂ $= 4 \\times$ rate of reaction $= 5.0 \\times 10^{-3}$ mol L⁻¹ s⁻¹.",
      ],
      answer: "Rate of reaction 1.25 × 10⁻³ mol L⁻¹ s⁻¹; NO₂ forms at 5.0 × 10⁻³ mol L⁻¹ s⁻¹.",
    },
    {
      type: "explain-it",
      id: "reaction-rate.explain",
      prompt: "Distinguish between the average rate and the instantaneous rate of a reaction. How is each found from a concentration–time graph?",
      modelAnswer:
        "The average rate is the change in concentration of a reactant or product divided by the time interval over which it occurs, r = −Δ[R]/Δt. It is found from the slope of the straight line joining two points on the concentration–time graph. The instantaneous rate is the rate at one particular moment: the limit of the average rate as the interval approaches zero, −d[R]/dt. It is found from the slope of the tangent drawn to the curve at that instant. Since the rate usually changes with time, the two generally differ.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "reaction-rate.exam-units",
          question: "Write the units of the rate of a reaction in the gas phase when concentration is expressed in atmospheres and time in seconds.",
          modelAnswer: "atm s⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "reaction-rate.exam-ar-minus",
          question:
            "**Assertion (A):** A minus sign is used in the expression for the rate of disappearance of a reactant.\n**Reason (R):** The concentration of a reactant decreases with time, so Δ[R] is negative.",
          options: ar(0, [
            "Correct. The minus sign makes the rate a positive quantity.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "reaction-rate.exam-relate",
          question: "For $\\ce{4NH3 + 5O2 -> 4NO + 6H2O}$, NO forms at 3.6 × 10⁻³ mol L⁻¹ s⁻¹. At what rates are O₂ consumed and H₂O formed?",
          modelAnswer: "Rate of reaction = ¼ × 3.6 × 10⁻³ = 9.0 × 10⁻⁴ mol L⁻¹ s⁻¹.\nO₂ is consumed at 5 × 9.0 × 10⁻⁴ = 4.5 × 10⁻³, and H₂O forms at 6 × 9.0 × 10⁻⁴ = 5.4 × 10⁻³ mol L⁻¹ s⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "reaction-rate.exam-tangent",
          question: "On a graph of [R] against time, the instantaneous rate at time t is",
          options: [
            { text: "minus the slope of the tangent at t", correct: true, feedback: "Yes. The slope is negative for a reactant, so the rate is its negative." },
            { text: "the value of [R] at t", feedback: "That's a concentration, not a rate." },
            { text: "the area under the curve up to t", feedback: "Rate is a slope, not an area." },
            { text: "[R] at t divided by t", feedback: "That's not a rate of change at an instant." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rate of reaction", meaning: "The change in concentration of a reactant or product per unit time." },
        { term: "Average rate", meaning: "Change in concentration ÷ time interval, −Δ[R]/Δt or Δ[P]/Δt." },
        { term: "Instantaneous rate", meaning: "The rate at a particular instant: the slope of the tangent to the concentration–time curve, −d[R]/dt." },
      ],
      formulas: [
        { tex: "r = -\\dfrac{\\Delta[\\ce{R}]}{\\Delta t} = \\dfrac{\\Delta[\\ce{P}]}{\\Delta t}", note: "Units mol L⁻¹ s⁻¹ (gases: atm s⁻¹)." },
        { tex: "\\text{for } a\\ce{A} \\to b\\ce{B}:\\ r = -\\dfrac{1}{a}\\dfrac{d[\\ce{A}]}{dt} = \\dfrac{1}{b}\\dfrac{d[\\ce{B}]}{dt}", note: "Divide by coefficients." },
      ],
      points: [
        "Kinetics answers how fast; thermodynamics answers whether.",
        "Rates usually fall with time as reactants are used up.",
      ],
      mistakes: ["Don't forget to divide by stoichiometric coefficients.", "The rate of a reaction is always positive."],
      examTips: ["Find the rate of reaction first, then multiply by each coefficient."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reaction-rate.p-ar-falls",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The rate of a reaction usually decreases as the reaction proceeds.\n**Reason (R):** The rate of a reaction is expressed in mol L⁻¹ s⁻¹.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: the rate falls because reactant concentrations fall."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, but the unit doesn't explain the fall."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "reaction-rate.p-avg-inst",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Distinguish between the average rate and the instantaneous rate of a reaction.",
      "modelAnswer": "The average rate is the change in concentration over a finite time interval divided by that interval, −Δ[R]/Δt.\nThe instantaneous rate is the rate at a particular moment, −d[R]/dt, the slope of the tangent to the concentration–time curve at that time."
    },
    {
      "id": "reaction-rate.p-case-n2o5",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "N₂O₅ in CCl₄ decomposes: $\\ce{2N2O5 -> 4NO2 + O2}$. Its concentration was measured: 0 s, 2.00 M; 200 s, 1.60 M; 400 s, 1.28 M.",
      "parts": [
        {
          "kind": "mcq",
          "id": "reaction-rate.p-case-n2o5-1",
          "question": "The average rate of disappearance of N₂O₅ in the first 200 s is",
          "options": [
            {
              "text": "1.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "feedback": "That's the rate of reaction (÷ 2)."
            },
            {
              "text": "0.40 mol L⁻¹ s⁻¹",
              "feedback": "Divide by 200 s."
            },
            {
              "text": "2.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "correct": true,
              "feedback": "0.40 ÷ 200."
            },
            {
              "text": "8.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "feedback": "1.60 ÷ 200 uses the wrong change."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "reaction-rate.p-case-n2o5-2",
          "question": "The rate of reaction over that interval is",
          "options": [
            {
              "text": "2.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "feedback": "Divide by the coefficient 2."
            },
            {
              "text": "1.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "correct": true,
              "feedback": "Divide N₂O₅'s rate by its coefficient, 2."
            },
            {
              "text": "0.5 × 10⁻³ mol L⁻¹ s⁻¹",
              "feedback": "Divide by 2, not by 4."
            },
            {
              "text": "4.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "feedback": "That's the rate of NO₂ formation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "reaction-rate.p-case-n2o5-3",
          "question": "NO₂ forms at",
          "options": [
            {
              "text": "8.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "feedback": "Multiply the reaction rate by 4."
            },
            {
              "text": "4.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "correct": true,
              "feedback": "4 × the rate of reaction."
            },
            {
              "text": "1.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "feedback": "That's the rate of O₂ formation."
            },
            {
              "text": "2.0 × 10⁻³ mol L⁻¹ s⁻¹",
              "feedback": "NO₂ has coefficient 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "reaction-rate.p-case-n2o5-4",
          "question": "The rate in the second 200 s is lower because",
          "options": [
            {
              "text": "the reaction reversed",
              "feedback": "It still goes forward."
            },
            {
              "text": "less N₂O₅ remains",
              "correct": true,
              "feedback": "Rate depends on concentration."
            },
            {
              "text": "NO₂ is a catalyst poison",
              "feedback": "No catalyst is involved."
            },
            {
              "text": "the temperature fell",
              "feedback": "Temperature was constant."
            }
          ]
        }
      ]
    },
    {
      "id": "reaction-rate.p-2a-3b",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For $\\ce{2A -> 3B}$, A disappears at 0.040 mol L⁻¹ s⁻¹. B forms at",
      "options": [
        {
          "text": "0.120 mol L⁻¹ s⁻¹",
          "feedback": "Multiply by 3/2, not 3."
        },
        {
          "text": "0.027 mol L⁻¹ s⁻¹",
          "feedback": "Multiply by 3/2, not 2/3."
        },
        {
          "text": "0.060 mol L⁻¹ s⁻¹",
          "correct": true,
          "feedback": "(3/2) × 0.040."
        },
        {
          "text": "0.040 mol L⁻¹ s⁻¹",
          "feedback": "B's coefficient is larger."
        }
      ]
    },
  ],
  // practice-bank:end
};
