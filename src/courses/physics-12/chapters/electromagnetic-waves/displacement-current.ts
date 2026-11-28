import type { Topic } from "../../schema";
import { ar } from "../shared";

export const displacementCurrent: Topic = {
  id: "displacement-current",
  title: "Displacement current",
  summary: "No charge crosses the gap of a charging capacitor, yet there's a magnetic field around it. Maxwell found the missing current.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "A capacitor is charging. Current flows in the wires on both sides, but the plates are separated by air: no electron ever crosses the gap.",
        "Now hold a compass needle beside the gap, between the plates.",
      ],
      question: {
        kind: "mcq",
        id: "displacement-current.gap",
        question: "While the capacitor charges, is there a magnetic field around the gap?",
        options: [
          {
            text: "Yes, just as there is around the wires",
            correct: true,
            feedback: "Yes. Measurements show the field just beside the gap is the same as just outside it, round the wire. Something in the gap acts like a current.",
          },
          { text: "No: no charge flows across the gap, so there's no current there", feedback: "That's what Ampere's law as you know it would suggest. Experiments say otherwise: the field is there." },
          { text: "Only after the capacitor is fully charged", feedback: "Once it's fully charged, nothing changes any more, and that's exactly when the field vanishes. It's there while charging." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Recall **Ampere's circuital law**: $\\oint \\vec B\\cdot d\\vec l = \\mu_0 i$, where $i$ is the current through **any** surface whose edge is the loop.",
        "Take a circular loop round the wire just before the capacitor. A flat disc on that loop is pierced by the wire, so the current through it is $i$, and the law gives a magnetic field round the loop.",
        "Now keep the same loop but stretch the surface into the shape of a steel tiffin box, so its flat bottom sits **between the plates**. No wire passes through this surface. Current through it: zero. So the same loop now gives $B = 0$.",
        "One loop, two answers. The law is missing something.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "displacement-current.what-crosses",
        question: "What does pass through the bottom of the tiffin-box surface, between the plates?",
        options: [
          {
            text: "An electric field, which grows as the plates charge",
            correct: true,
            feedback: "Yes. Charge is piling up on the plates, so the field between them, and its flux through the surface, keeps increasing.",
          },
          { text: "A few electrons that jump the gap", feedback: "The gap is an insulator: no charge crosses it. Look for something else that is there." },
          { text: "Nothing at all", feedback: "The space between the plates holds a strong electric field, and while charging, it changes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "With charge $Q$ on plates of area $A$, the field between them is $E = \\frac{Q}{\\varepsilon_0 A}$, so the electric flux through the bottom of the box is $\\Phi_E = EA = \\frac{Q}{\\varepsilon_0}$.",
        "As the plates charge, $\\frac{d\\Phi_E}{dt} = \\frac{1}{\\varepsilon_0}\\frac{dQ}{dt} = \\frac{i}{\\varepsilon_0}$.",
        "Multiply by $\\varepsilon_0$: $\\varepsilon_0 \\frac{d\\Phi_E}{dt} = i$. The changing flux gives exactly the current in the wire. That's the missing term.",
      ],
    },
    {
      type: "name-it",
      term: "Displacement current",
      statement:
        "A changing electric field acts as a source of magnetic field, just like a current. Its size, called the **displacement current**, is $\\varepsilon_0$ times the rate of change of electric flux. The ordinary current of moving charges is the **conduction current** $i_c$.",
      formula: "i_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}",
    },
    {
      type: "name-it",
      intro: "Add it to Ampere's law and the contradiction disappears: every surface on the same loop now gives the same total current.",
      term: "Ampere–Maxwell law",
      statement: "The line integral of $\\vec B$ round a closed loop is $\\mu_0$ times the total current through it: conduction current plus displacement current.",
      formula: "\\oint \\vec B\\cdot d\\vec l = \\mu_0\\left(i_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt}\\right)",
    },
    {
      type: "derivation",
      title: "Displacement current between the plates equals the conduction current in the wires",
      steps: [
        "A parallel-plate capacitor has plates of area $A$ carrying charge $+Q$ and $-Q$. The field between them is uniform: $E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A}$.",
        "Electric flux through a surface between the plates, parallel to them: $\\Phi_E = EA = \\frac{Q}{\\varepsilon_0}$. (The field outside the plates is negligible.)",
        "Differentiate with time: $\\frac{d\\Phi_E}{dt} = \\frac{1}{\\varepsilon_0}\\frac{dQ}{dt}$.",
        "The conduction current in the wires is the rate at which charge arrives on the plate: $i_c = \\frac{dQ}{dt}$.",
        "So $i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{dQ}{dt} = i_c$. The current is continuous: conduction current in the wires, displacement current in the gap.",
      ],
      result: "i_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = i_c",
    },
    {
      type: "chat",
      messages: [
        "So outside the plates there is only conduction current; between them, only displacement current. Both make magnetic fields in exactly the same way.",
        "Notice the symmetry this brings. Faraday: a **changing magnetic field** makes an electric field. Maxwell: a **changing electric field** makes a magnetic field. Each can keep the other going, with no charges or wires nearby. That's what an electromagnetic wave is, as you'll see next.",
        "It isn't perfectly symmetric: nobody has found a magnetic charge (a monopole) to match electric charge.",
      ],
    },
    {
      type: "trap",
      messages: ["A capacitor is connected to a steady 12 V battery and left for an hour. The field between its plates is now as strong as it will ever be."],
      question: {
        kind: "mcq",
        id: "displacement-current.steady",
        question: "What is the displacement current between the plates now?",
        options: [
          {
            text: "Zero",
            correct: true,
            feedback: "Yes. Displacement current depends on how fast the flux is **changing**, not how big it is. A steady field, however strong, gives no displacement current.",
          },
          { text: "As large as it can be, because the field is strongest", feedback: "Size doesn't matter, change does: $i_d = \\varepsilon_0\\, d\\Phi_E/dt$. The field has stopped changing, so $i_d = 0$." },
          { text: "Equal to the current from the battery, which is still large", feedback: "Once the capacitor is charged, the battery's current has dropped to zero too, and so has $i_d$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The voltage across a 2.0 nF capacitor is rising at $5.0 \\times 10^6$ V s⁻¹. Find the displacement current between its plates.",
      steps: [
        "Between the plates, $i_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$, which equals the rate at which charge arrives: $i_d = \\frac{dQ}{dt}$.",
        "With $Q = CV$: $\\frac{dQ}{dt} = C\\frac{dV}{dt}$.",
        "$i_d = 2.0 \\times 10^{-9} \\times 5.0 \\times 10^6$ $= 1.0 \\times 10^{-2}$ A.",
      ],
      answer: "$i_d = 1.0 \\times 10^{-2}$ A = 10 mA, the same as the current in the wires.",
    },
    {
      type: "explain-it",
      id: "displacement-current.explain-why",
      prompt: "Why did Maxwell have to add displacement current to Ampere's circuital law?",
      modelAnswer:
        "Apply Ampere's law to a loop round the wire of a charging capacitor. With a flat surface the wire pierces it and the current through it is $i$, but with a surface that passes between the plates no conduction current crosses it, so the law gives two different values of $B$ for the same loop. Between the plates the electric flux is changing, and $\\varepsilon_0\\, d\\Phi_E/dt$ equals $i$. Adding this displacement current to the conduction current makes the total current the same through every surface, so $B$ comes out the same, as experiments confirm.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "displacement-current.exam-define",
          question: "Write the expression for displacement current and state what produces it.",
          modelAnswer: "$i_d = \\varepsilon_0\\, d\\Phi_E/dt$. It is produced by an electric field (electric flux) that changes with time.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "displacement-current.exam-ar-field",
          question:
            "**Assertion (A):** There is a magnetic field in the region between the plates of a capacitor while it is being charged.\n**Reason (R):** While the capacitor charges, the displacement current between its plates equals the conduction current in the connecting wires.",
          options: ar(0, [
            "Correct. The displacement current in the gap is a source of magnetic field, just like the conduction current in the wires.",
            "R is exactly why the field exists, so it does explain A.",
            "R is true: $\\varepsilon_0\\, d\\Phi_E/dt = dQ/dt = i$.",
            "Both are true: the field is measured, and the currents are equal.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "displacement-current.exam-show",
          question: "Show that the displacement current between the plates of a parallel-plate capacitor equals the conduction current in the connecting wires while it is being charged.",
          modelAnswer:
            "The field between plates of area $A$ carrying charge $Q$ is $E = Q/(\\varepsilon_0 A)$, so the electric flux between them is $\\Phi_E = EA = Q/\\varepsilon_0$.\nThe displacement current is $i_d = \\varepsilon_0\\, d\\Phi_E/dt = dQ/dt$.\nThe conduction current in the wires is $i_c = dQ/dt$, so $i_d = i_c$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "displacement-current.exam-rate",
          question:
            "The field between the plates of a capacitor (plate area 0.010 m²) is increasing at $1.0 \\times 10^{12}$ V m⁻¹ s⁻¹. The displacement current is about ($\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻²):",
          options: [
            { text: "88 mA", correct: true, feedback: "Yes. $i_d = \\varepsilon_0 A\\, dE/dt$ $= 8.85\\times10^{-12} \\times 0.010 \\times 10^{12}$ $\\approx 0.088$ A." },
            { text: "8.8 A", feedback: "You've left out the area. Flux is $EA$, so multiply by $A = 0.010$ m²." },
            { text: "Zero, because no charge crosses the gap", feedback: "Displacement current needs no moving charge, only a changing field. The field here changes fast." },
            { text: "0.88 mA", feedback: "Check the powers of ten: $8.85\\times10^{-12} \\times 10^{-2} \\times 10^{12}$ $= 8.85\\times10^{-2}$ A, which is 88 mA." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Conduction current", meaning: "The current due to the flow of charges in a conductor." },
        { term: "Displacement current", meaning: "The current due to an electric field changing with time: $i_d = \\varepsilon_0\\, d\\Phi_E/dt$. It produces a magnetic field just as conduction current does." },
        { term: "Ampere–Maxwell law", meaning: "The line integral of the magnetic field round a closed loop equals $\\mu_0$ times the total (conduction + displacement) current through any surface bounded by the loop." },
      ],
      formulas: [
        { tex: "i_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}", note: "Displacement current.", units: "A" },
        { tex: "\\oint \\vec B\\cdot d\\vec l = \\mu_0\\left(i_c + \\varepsilon_0 \\tfrac{d\\Phi_E}{dt}\\right)", note: "Ampere–Maxwell law." },
        { tex: "i_d = i_c = \\frac{dQ}{dt}", note: "Charging capacitor: displacement current in the gap equals conduction current in the wires." },
      ],
      points: [
        "Ampere's original law gave contradictory values of $B$ for different surfaces on the same loop round a charging capacitor.",
        "Outside the plates there is only conduction current; between them only displacement current.",
        "A steady field, however strong, gives no displacement current.",
        "A changing $B$ makes $E$ (Faraday); a changing $E$ makes $B$ (Maxwell). Together they explain electromagnetic waves.",
      ],
      mistakes: [
        "Don't say charges cross the gap of a capacitor.",
        "Don't link displacement current to the size of $E$: it depends on how fast $\\Phi_E$ changes.",
      ],
      examTips: [
        "For the derivation, write $E = Q/(\\varepsilon_0 A)$, then $\\Phi_E = Q/\\varepsilon_0$, then differentiate.",
        "Name both currents in the Ampere–Maxwell law.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "displacement-current.p-source",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Displacement current is produced by",
      "options": [
        {
          "text": "an electric field that changes with time",
          "correct": true,
          "feedback": "Yes: $i_d = \\varepsilon_0\\, d\\Phi_E/dt$."
        },
        {
          "text": "electrons crossing the gap between capacitor plates",
          "feedback": "No charge crosses the gap. Displacement current needs no moving charge."
        },
        {
          "text": "a steady electric field",
          "feedback": "A steady field has $d\\Phi_E/dt = 0$, so no displacement current."
        },
        {
          "text": "a steady magnetic field",
          "feedback": "Displacement current comes from a changing electric field, not a magnetic one."
        }
      ]
    },
    {
      "id": "displacement-current.p-ar-units",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** While a capacitor is charging, the displacement current between its plates equals the conduction current in the wires.\n**Reason (R):** The SI unit of electric flux is V m.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the unit of flux doesn't explain why the currents are equal."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true ($\\Phi_E$ is in N m² C⁻¹ = V m), but R is unrelated to A, which follows from $\\varepsilon_0\\, d\\Phi_E/dt = dQ/dt$."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: N m² C⁻¹ is the same as V m."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "displacement-current.p-law",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the Ampere–Maxwell law and name the two currents on its right-hand side.",
      "modelAnswer": "The law states $\\oint \\vec B\\cdot d\\vec l = \\mu_0\\left(i_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt}\\right)$ for any closed loop.\n$i_c$ is the conduction current (flow of charges) and $\\varepsilon_0\\, d\\Phi_E/dt$ is the displacement current (changing electric flux)."
    },
    {
      "id": "displacement-current.p-define",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define displacement current. Write its expression and state when it is zero between the plates of a capacitor.",
      "modelAnswer": "Displacement current is the current that arises from an electric field (electric flux) changing with time; it produces a magnetic field just as a conduction current does.\nIts expression is $i_d = \\varepsilon_0\\, d\\Phi_E/dt$.\nIt is zero when the electric field between the plates is not changing, for example once the capacitor is fully charged by a steady source."
    },
    {
      "id": "displacement-current.p-case-capacitor",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Riya connects an uncharged parallel-plate capacitor, with air between its plates, to a battery through a resistor. For a short time a current flows in the wires and the charge on the plates grows. Using a sensitive probe, she finds a magnetic field circling the gap between the plates, even though no charge crosses the gap.",
      "parts": [
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-capacitor-1",
          "question": "What produces the magnetic field in the gap?",
          "options": [
            {
              "text": "Electrons jumping across the gap",
              "feedback": "No charge crosses the air gap."
            },
            {
              "text": "The battery's steady magnetic field",
              "feedback": "A battery has no magnetic field of its own here."
            },
            {
              "text": "Static charge on the plates",
              "feedback": "Static charge gives a steady electric field, not a magnetic one."
            },
            {
              "text": "The changing electric field between the plates",
              "correct": true,
              "feedback": "That is the displacement current."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-capacitor-2",
          "question": "While the capacitor charges, the displacement current between the plates is",
          "options": [
            {
              "text": "smaller than the current in the wires",
              "feedback": "It equals the conduction current."
            },
            {
              "text": "equal to the current in the wires",
              "correct": true,
              "feedback": "$i_d = dQ/dt = i_c$."
            },
            {
              "text": "zero",
              "feedback": "The field is changing while the capacitor charges, so $i_d \\ne 0$."
            },
            {
              "text": "larger than the current in the wires",
              "feedback": "It equals the conduction current."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-capacitor-3",
          "question": "After a long time the capacitor is fully charged. The magnetic field in the gap is then",
          "options": [
            {
              "text": "at its largest",
              "feedback": "The field is largest, but it has stopped changing."
            },
            {
              "text": "unchanged",
              "feedback": "It disappears once the flux stops changing."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "The field between the plates no longer changes, so there is no displacement current."
            },
            {
              "text": "reversed",
              "feedback": "It does not reverse; it falls to zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-capacitor-4",
          "question": "The expression for the displacement current is",
          "options": [
            {
              "text": "$d\\Phi_B/dt$",
              "feedback": "That is the rate of change of magnetic flux (Faraday's law)."
            },
            {
              "text": "$\\varepsilon_0 \\Phi_E$",
              "feedback": "It depends on the rate of change of flux, not the flux."
            },
            {
              "text": "$\\varepsilon_0\\, d\\Phi_E/dt$",
              "correct": true,
              "feedback": "Permittivity of free space times the rate of change of electric flux."
            },
            {
              "text": "$\\mu_0\\, d\\Phi_E/dt$",
              "feedback": "$\\mu_0$ appears in the Ampere–Maxwell law, not in $i_d$ itself."
            }
          ]
        }
      ]
    },
    {
      "id": "displacement-current.p-full-ampere",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Explain the inconsistency Maxwell found when Ampere's circuital law is applied to a capacitor being charged. (b) How did he remove it? (c) Write the Ampere–Maxwell law. (d) Show that the displacement current between the plates equals the current in the connecting wires.",
      "modelAnswer": "(a) For a loop round the wire, a flat surface pierced by the wire carries current $i$, but a surface with the same edge passing between the plates carries no conduction current, so Ampere's law gives two different values of $B$ for the same loop.\n(b) Maxwell added a displacement current, $i_d = \\varepsilon_0\\, d\\Phi_E/dt$, due to the changing electric field between the plates, so the total current is the same through every surface.\n(c) The corrected (Ampere–Maxwell) law is $\\oint \\vec B\\cdot d\\vec l = \\mu_0\\left(i_c + \\varepsilon_0\\, d\\Phi_E/dt\\right)$, with the total current on the right.\n(d) Between plates of area $A$ with charge $Q$, $E = Q/(\\varepsilon_0 A)$, so $\\Phi_E = EA = Q/\\varepsilon_0$.\nThen $i_d = \\varepsilon_0\\, d\\Phi_E/dt = dQ/dt$, which is the conduction current $i_c$ in the wires."
    },
    {
      "id": "displacement-current.p-equal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A capacitor is being charged by a current of 0.5 A in the connecting wires. The displacement current between its plates is",
      "options": [
        {
          "text": "zero, since no charge crosses the gap",
          "feedback": "Displacement current needs no moving charge, only a changing field."
        },
        {
          "text": "more than 0.5 A, because the gap is narrow",
          "feedback": "It equals the conduction current, whatever the gap."
        },
        {
          "text": "0.5 A",
          "correct": true,
          "feedback": "While charging, $i_d = dQ/dt = i_c$."
        },
        {
          "text": "$0.5/\\varepsilon_0$ A",
          "feedback": "$\\varepsilon_0$ is already inside $i_d = \\varepsilon_0 d\\Phi_E/dt$; the result is just $dQ/dt$."
        }
      ]
    },
    {
      "id": "displacement-current.p-ar-ampere",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Ampere's circuital law in its original form gives contradictory results for the magnetic field near a capacitor being charged.\n**Reason (R):** The original law includes only the conduction current through the surface.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. A surface between the plates carries no conduction current, so the original law gives a different answer for it."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R pinpoints exactly why the contradiction arises."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: the displacement-current term was Maxwell's addition."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "displacement-current.p-rate",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The voltage across a 4.0 µF capacitor is increasing at 250 V s⁻¹. Find the displacement current between its plates.",
      "modelAnswer": "Between the plates $i_d = dQ/dt$ and $Q = CV$, so $i_d = C\\, dV/dt$.\nSubstituting the values gives $i_d = 4.0 \\times 10^{-6} \\times 250 = 1.0 \\times 10^{-3}$ A, that is 1.0 mA."
    },
    {
      "id": "displacement-current.p-symmetry",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how the idea of displacement current makes the laws of electricity and magnetism more symmetrical, and why this leads to electromagnetic waves.",
      "modelAnswer": "Faraday's law says a magnetic field changing with time produces an electric field.\nDisplacement current means an electric field changing with time produces a magnetic field, the symmetrical counterpart.\nSo changing electric and magnetic fields can produce each other and keep each other going through space with no charges or currents nearby, which is an electromagnetic wave."
    },
    {
      "id": "displacement-current.p-case-numbers",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A parallel-plate capacitor has plates of area 0.020 m² with air between them. It is charged by a steady current of 0.20 A until a switch is opened. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-numbers-1",
          "question": "While charging, the rate of change of charge on the plates is",
          "options": [
            {
              "text": "zero",
              "feedback": "Charge is arriving at 0.20 C every second."
            },
            {
              "text": "0.010 C s⁻¹",
              "feedback": "That divides by the area; $dQ/dt = i$."
            },
            {
              "text": "$0.20 \\varepsilon_0$ C s⁻¹",
              "feedback": "$dQ/dt$ is just the current."
            },
            {
              "text": "0.20 C s⁻¹",
              "correct": true,
              "feedback": "$dQ/dt$ is the current."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-numbers-2",
          "question": "The displacement current between the plates is",
          "options": [
            {
              "text": "0",
              "feedback": "The field is changing, so $i_d \\ne 0$."
            },
            {
              "text": "0.40 A",
              "feedback": "It equals the conduction current, not twice it."
            },
            {
              "text": "$2.3 \\times 10^{10}$ A",
              "feedback": "That divides by $\\varepsilon_0$; $i_d = dQ/dt$."
            },
            {
              "text": "0.20 A",
              "correct": true,
              "feedback": "It equals the conduction current."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-numbers-3",
          "question": "The rate at which the field between the plates increases is about",
          "options": [
            {
              "text": "$4.4 \\times 10^{11}$ V m⁻¹ s⁻¹",
              "feedback": "Check: $8.85 \\times 10^{-12} \\times 0.020 = 1.77 \\times 10^{-13}$."
            },
            {
              "text": "$2.3 \\times 10^{10}$ V m⁻¹ s⁻¹",
              "feedback": "You've left out the area."
            },
            {
              "text": "$1.1 \\times 10^{12}$ V m⁻¹ s⁻¹",
              "correct": true,
              "feedback": "$dE/dt = i/(\\varepsilon_0 A) = 0.20/(8.85 \\times 10^{-12} \\times 0.020)$."
            },
            {
              "text": "$3.5 \\times 10^{-14}$ V m⁻¹ s⁻¹",
              "feedback": "That multiplies by $\\varepsilon_0$ instead of dividing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-numbers-4",
          "question": "After the switch is opened and the charge stays constant, the displacement current is",
          "options": [
            {
              "text": "at its maximum",
              "feedback": "A steady field gives no displacement current."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "The field no longer changes."
            },
            {
              "text": "0.20 A",
              "feedback": "No current flows and the field is steady."
            },
            {
              "text": "negative",
              "feedback": "It is simply zero."
            }
          ]
        }
      ]
    },
    {
      "id": "displacement-current.p-full-numeric",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Derive the expression for the displacement current between the plates of a parallel-plate capacitor and show that it equals the conduction current. (b) A 2.0 µF capacitor's voltage rises at $3.0 \\times 10^5$ V s⁻¹. Find the displacement current. (c) What is the displacement current once the voltage stops changing?",
      "modelAnswer": "(a) With charge $Q$ on plates of area $A$, the field between them is $E = Q/(\\varepsilon_0 A)$, so the electric flux is $\\Phi_E = EA = Q/\\varepsilon_0$.\nDifferentiating, $i_d = \\varepsilon_0\\, d\\Phi_E/dt = dQ/dt$.\nThe conduction current in the wires is also $dQ/dt$, so $i_d = i_c$.\n(b) Using $i_d = C\\, dV/dt$, the displacement current is $2.0 \\times 10^{-6} \\times 3.0 \\times 10^5 = 0.60$ A.\n(c) Zero, because the electric field (and its flux) no longer changes."
    },
    {
      "id": "displacement-current.p-sine",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An alternating voltage $V = V_0 \\sin \\omega t$ is applied across a parallel-plate capacitor with plate area $A$ and separation $d$ in vacuum. The amplitude of the displacement current is",
      "options": [
        {
          "text": "$\\varepsilon_0 A V_0 \\omega d$",
          "feedback": "Capacitance is $\\varepsilon_0 A/d$: divide by $d$."
        },
        {
          "text": "$\\varepsilon_0 A V_0 / d$",
          "feedback": "That's the amplitude of the charge, $CV_0$. Differentiating brings in $\\omega$."
        },
        {
          "text": "$\\varepsilon_0 A V_0 \\omega / d$",
          "correct": true,
          "feedback": "$i_d = C\\, dV/dt$ with $C = \\varepsilon_0 A/d$, so the amplitude is $CV_0\\omega$."
        },
        {
          "text": "zero, because the dielectric is vacuum",
          "feedback": "A changing field in vacuum still gives a displacement current."
        }
      ]
    },
    {
      "id": "displacement-current.p-ar-flow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Displacement current is due to the flow of charges across the gap between capacitor plates.\n**Reason (R):** The air between the plates of a capacitor conducts the charging current.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: no charge crosses the gap."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: displacement current comes from the changing field, not moving charge."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: air is an insulator, and displacement current is due to the changing electric field, not flowing charge."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "displacement-current.p-no-charge",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Can there be a displacement current in a region of space where there are no charges or conductors? Explain.",
      "modelAnswer": "Yes: displacement current needs only an electric field that changes with time, not moving charges.\nFor example, in an electromagnetic wave travelling through vacuum the changing electric field is a displacement current that produces the magnetic field."
    },
    {
      "id": "displacement-current.p-flux-rate",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The displacement current between the plates of a parallel-plate capacitor is 2.0 mA. The plate area is 0.010 m². Find (a) the rate of change of electric flux, (b) the rate of change of the field between the plates, (c) the current in the connecting wires. ($\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻²)",
      "modelAnswer": "(a) Since $i_d = \\varepsilon_0\\, d\\Phi_E/dt$, the flux changes at $d\\Phi_E/dt = i_d/\\varepsilon_0 = 2.0 \\times 10^{-3}/8.85 \\times 10^{-12} \\approx 2.3 \\times 10^8$ V m s⁻¹.\n(b) The flux is $\\Phi_E = EA$, so the field changes at $dE/dt = (d\\Phi_E/dt)/A \\approx 2.3 \\times 10^{10}$ V m⁻¹ s⁻¹.\n(c) The conduction current in the wires equals the displacement current: 2.0 mA."
    },
    {
      "id": "displacement-current.p-case-ac",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A capacitor with plates of area 0.050 m² in vacuum is connected to an AC source. At one instant the field between the plates is increasing at $1.5 \\times 10^{11}$ V m⁻¹ s⁻¹. Half a cycle later it is decreasing at the same rate. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-ac-1",
          "question": "At the first instant, the displacement current is about",
          "options": [
            {
              "text": "1.3 A",
              "feedback": "You've left out the area."
            },
            {
              "text": "zero",
              "feedback": "The field is changing, so $i_d \\ne 0$."
            },
            {
              "text": "66 mA",
              "correct": true,
              "feedback": "$i_d = \\varepsilon_0 A\\, dE/dt = 8.85 \\times 10^{-12} \\times 0.050 \\times 1.5 \\times 10^{11} \\approx 0.066$ A."
            },
            {
              "text": "6.6 mA",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-ac-2",
          "question": "Half a cycle later, the displacement current",
          "options": [
            {
              "text": "is zero",
              "feedback": "The field is still changing, just the other way."
            },
            {
              "text": "is the same in size and direction",
              "feedback": "The rate of change has reversed."
            },
            {
              "text": "is twice as large",
              "feedback": "The rate has the same size."
            },
            {
              "text": "has the same size but the opposite direction",
              "correct": true,
              "feedback": "$dE/dt$ has reversed its sign."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-ac-3",
          "question": "When the field is at its maximum value, the displacement current is",
          "options": [
            {
              "text": "zero",
              "correct": true,
              "feedback": "At a maximum, $E$ is momentarily not changing."
            },
            {
              "text": "at its maximum",
              "feedback": "That's when $E$ changes fastest, as it passes through zero."
            },
            {
              "text": "equal to the peak current",
              "feedback": "The peak current occurs when $dE/dt$ is largest."
            },
            {
              "text": "undefined",
              "feedback": "It is simply zero at that instant."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-current.p-case-ac-4",
          "question": "The magnetic field around the gap exists because",
          "options": [
            {
              "text": "charges leak across the vacuum",
              "feedback": "No charges cross the vacuum."
            },
            {
              "text": "the plates are magnetised",
              "feedback": "The plates aren't magnets."
            },
            {
              "text": "the displacement current acts as a source of magnetic field",
              "correct": true,
              "feedback": "Ampere–Maxwell law."
            },
            {
              "text": "of the Earth's magnetic field",
              "feedback": "That doesn't circle the gap or vary with the AC."
            }
          ]
        }
      ]
    },
    {
      "id": "displacement-current.p-full-tiffin",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) A loop surrounds the wire leading to a capacitor being charged. Explain, using two different surfaces with this loop as their edge, why Ampere's circuital law needed correcting. (b) Write the corrected law. (c) An AC voltage across a capacitor of plate area 0.050 m² makes the field between the plates change at a maximum rate of $1.5 \\times 10^{11}$ V m⁻¹ s⁻¹. Find the maximum displacement current. (d) Can a magnetic field exist in a region with no conduction current? Explain.",
      "modelAnswer": "(a) A flat surface on the loop is pierced by the wire and carries current $i$, so Ampere's law gives $B = \\mu_0 i/2\\pi r$ on the loop.\nA tiffin-box-shaped surface on the same loop passing between the plates carries no conduction current, which would give $B = 0$, a contradiction.\n(b) $\\oint \\vec B\\cdot d\\vec l = \\mu_0\\left(i_c + \\varepsilon_0\\, d\\Phi_E/dt\\right)$: the changing flux between the plates supplies the missing current.\n(c) $i_d = \\varepsilon_0 A\\, dE/dt = 8.85 \\times 10^{-12} \\times 0.050 \\times 1.5 \\times 10^{11} \\approx 6.6 \\times 10^{-2}$ A (about 66 mA).\n(d) Yes: a changing electric field (displacement current) alone produces a magnetic field, as between capacitor plates or in an electromagnetic wave in vacuum."
    },
  ],
  // practice-bank:end
};
