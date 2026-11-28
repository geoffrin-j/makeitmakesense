import type { Topic } from "../../schema";
import { ar } from "../shared";

export const leChatelier: Topic = {
  id: "le-chatelier",
  title: "Le Chatelier's principle",
  summary: "Disturb an equilibrium and it pushes back. That one rule is how factories squeeze more ammonia out of the Haber process.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Fertiliser plants make ammonia: $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$. The mixture reaches equilibrium with plenty of $\\ce{N2}$ and $\\ce{H2}$ left over.",
        "Engineers continuously cool the gas and remove the ammonia as a liquid.",
      ],
      question: {
        kind: "mcq",
        id: "le-chatelier.remove",
        question: "What happens to the equilibrium when ammonia is removed?",
        options: [
          {
            text: "It shifts forward, making more ammonia",
            correct: true,
            feedback: "Yes. The system responds to the loss of NH₃ by making more of it.",
          },
          { text: "It shifts backward", feedback: "Removing a product makes Q smaller than K, so the reaction runs forward." },
          { text: "Nothing changes", feedback: "Removing NH₃ disturbs the balance, and the system responds." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Le Chatelier's principle",
      statement:
        "If a system at equilibrium is subjected to a change in concentration, pressure or temperature, the equilibrium shifts in the direction that tends to undo (counteract) the effect of the change.",
    },
    {
      type: "visual",
      visual: "le-chatelier",
      caption: "Pick a change. Light bars show amounts just after the change; dark bars show the new equilibrium.",
    },
    {
      type: "chat",
      messages: [
        "**Concentration:** adding a reactant or removing a product shifts it forward. You can see this with $\\ce{Fe^3+ + SCN- <=> [Fe(SCN)]^2+}$ (blood red): adding oxalic acid removes $\\ce{Fe^3+}$, and the colour fades.",
        "**Pressure:** increasing pressure shifts the equilibrium towards fewer moles of gas. If Δn(gas) = 0 (like $\\ce{H2 + I2 <=> 2HI}$), pressure has no effect.",
        "**Inert gas at constant volume:** no effect (partial pressures don't change).",
      ],
    },
    {
      type: "predict",
      messages: ["Ammonia synthesis is exothermic (ΔH = −92.4 kJ mol⁻¹)."],
      question: {
        kind: "mcq",
        id: "le-chatelier.temp",
        question: "Raising the temperature will:",
        options: [
          { text: "Shift it backward and decrease K", correct: true, feedback: "Yes. Heat favours the endothermic (backward) direction. Temperature is the only factor that changes K." },
          { text: "Shift it forward", feedback: "For an exothermic reaction, think of heat as a product. Adding it pushes the equilibrium back." },
          { text: "Change only the rate, not the position", feedback: "That's what a catalyst does. Temperature changes the position and K itself." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Iron catalyst is used in the Haber process."],
      question: {
        kind: "mcq",
        id: "le-chatelier.catalyst",
        question: "What does the catalyst do to the equilibrium?",
        options: [
          { text: "Shifts it towards ammonia", feedback: "A catalyst speeds up the forward and backward reactions equally. The position doesn't change." },
          {
            text: "Equilibrium is reached faster, but its position and K stay the same",
            correct: true,
            feedback: "Yes. It lowers the activation energy for both directions.",
          },
          { text: "Increases K", feedback: "Only temperature changes K." },
        ],
      },
      after: ["Real plants use about 200 atm and 700 K: high pressure favours ammonia, and the moderate temperature with a catalyst keeps the rate practical."],
    },
    {
      type: "chat",
      messages: [
        "One thing to keep straight: changing concentration or pressure shifts the position of equilibrium, but $K$ stays the same. **Only temperature changes $K$**. For an exothermic reaction, K falls as temperature rises.",
        "That's the Haber process dilemma. Low temperature gives more ammonia but a painfully slow reaction. So plants compromise: about 500 °C, about 200 atm, and an iron catalyst to make it fast.",
      ],
    },
    {
      type: "worked",
      problem: "$\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, $\\Delta H$ = −198 kJ mol⁻¹. Predict the effect on the amount of $\\ce{SO3}$ of: (a) adding $\\ce{O2}$, (b) raising the pressure, (c) raising the temperature, (d) adding a catalyst, (e) adding argon at constant volume.",
      steps: [
        "(a) Adding a reactant: the equilibrium shifts forward to use some of it up. **More** $\\ce{SO3}$.",
        "(b) 3 mol of gas → 2 mol. Higher pressure favours fewer moles. **More** $\\ce{SO3}$.",
        "(c) The forward reaction is exothermic. Adding heat favours the endothermic (backward) direction. **Less** $\\ce{SO3}$, and $K$ falls.",
        "(d) A catalyst speeds both directions equally. **No change** in amount; equilibrium is just reached sooner.",
        "(e) Argon at constant volume doesn't change any partial pressure. **No change**.",
      ],
      answer: "More SO₃: (a), (b). Less: (c). No change: (d), (e). This is why the contact process uses excess air and a V₂O₅ catalyst at a moderate temperature.",
    },
    {
      type: "explain-it",
      id: "le-chatelier.explain-pressure",
      prompt: "Use Le Chatelier's principle to explain why high pressure increases the yield of ammonia.",
      modelAnswer:
        "In N₂ + 3H₂ ⇌ 2NH₃, 4 moles of gas on the left form 2 moles on the right. Increasing pressure is a disturbance; the system counteracts it by shifting towards the side with fewer moles of gas, which reduces the pressure. So the equilibrium shifts forward and more ammonia forms.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "le-chatelier.exam-state",
          question: "State Le Chatelier's principle.",
          modelAnswer:
            "A change in any of the factors that determine the equilibrium conditions of a system causes the system to change so as to reduce or counteract the effect of the change.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "le-chatelier.exam-ar-temp",
          question:
            "**Assertion (A):** For an exothermic reaction, increasing the temperature decreases the equilibrium constant.\n**Reason (R):** Increasing the temperature favours the endothermic (backward) direction.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "le-chatelier.exam-pressure",
          question: "What is the effect of increasing pressure on: (a) $\\ce{N2O4(g) <=> 2NO2(g)}$ (b) $\\ce{H2(g) + I2(g) <=> 2HI(g)}$?",
          modelAnswer: "(a) Shifts backward (towards N₂O₄, fewer moles of gas: 1 vs 2).\n(b) No effect, since Δn(gas) = 0.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "le-chatelier.exam-k",
          question: "Which change alters the value of $K_c$ for $\\ce{N2 + 3H2 <=> 2NH3}$?",
          options: [
            { text: "Adding more N₂", feedback: "This shifts the position, but K stays the same." },
            { text: "Increasing pressure", feedback: "Position shifts; K is unchanged." },
            { text: "Raising temperature", correct: true, feedback: "Yes. Temperature is the only factor that changes K." },
            { text: "Adding a catalyst", feedback: "A catalyst changes neither position nor K." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Le Chatelier's principle", meaning: "When an equilibrium is disturbed, it shifts in the direction that counteracts the disturbance." },
      ],
      points: [
        "Add reactant / remove product → shifts forward.",
        "Increase pressure → shifts towards fewer moles of gas; no effect if Δn(g) = 0.",
        "Inert gas at constant volume → no effect.",
        "Raise temperature → favours endothermic direction; K changes (only T changes K).",
        "Catalyst → no shift, no change in K; equilibrium reached faster.",
        "Haber: N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ mol⁻¹; ~200 atm, ~700 K, Fe catalyst.",
      ],
      mistakes: [
        "Don't say a catalyst shifts equilibrium.",
        "Don't say adding inert gas at constant volume shifts it.",
        "Don't say pressure changes $K$.",
      ],
      examTips: [
        "Say which direction it shifts AND why (fewer moles, exothermic, etc.).",
        "Distinguish 'position changes' from 'K changes'.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "le-chatelier.p-ar-catalyst",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A catalyst does not change the value of the equilibrium constant.\n**Reason (R):** A catalyst lowers the activation energy of a reaction.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but A follows because the catalyst speeds up both directions equally."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "le-chatelier.p-pressure",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Le Chatelier's principle. Predict the effect of increasing the pressure on (i) $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ and (ii) $\\ce{H2(g) + I2(g) <=> 2HI(g)}$.",
      "modelAnswer": "Le Chatelier's principle: if a system at equilibrium is disturbed by a change in concentration, pressure or temperature, it shifts in the direction that undoes the change.\n(i) Four moles of gas give two, so higher pressure shifts the equilibrium forward, giving more ammonia.\n(ii) There are two moles of gas on each side, so changing the pressure has no effect on this equilibrium."
    },
    {
      "id": "le-chatelier.p-haber-effects",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $\\Delta H = -92$ kJ mol⁻¹, explain the effect on the amount of ammonia at equilibrium of: (a) adding nitrogen, (b) removing ammonia, (c) increasing the pressure, (d) raising the temperature, (e) adding a catalyst.",
      "modelAnswer": "(a) Adding nitrogen shifts the equilibrium forward to use up the extra nitrogen, so more ammonia forms.\n(b) Removing ammonia also shifts the equilibrium forward to replace it, so more ammonia is made.\n(c) Higher pressure favours the side with fewer gas moles (2 instead of 4), so the yield of ammonia increases.\n(d) The forward reaction is exothermic, so raising the temperature shifts the equilibrium backward and the amount of ammonia falls.\n(e) A catalyst speeds up both reactions equally, so equilibrium is reached faster but the amount of ammonia at equilibrium is unchanged."
    },
    {
      "id": "le-chatelier.p-ar-inert",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Adding an inert gas at constant volume does not shift an equilibrium.\n**Reason (R):** Adding an inert gas at constant volume increases the partial pressures of the reacting gases.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: their partial pressures stay the same, which is why nothing shifts."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "le-chatelier.p-case-n2o4",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Dinitrogen tetroxide is colourless, but nitrogen dioxide is brown: $\\ce{N2O4(g) <=> 2NO2(g)}$, $\\Delta H = +58$ kJ mol⁻¹. A sealed tube of the mixture is pale brown at room temperature.",
      "parts": [
        {
          "kind": "mcq",
          "id": "le-chatelier.p-case-n2o4-1",
          "question": "When the tube is put in hot water, the colour",
          "options": [
            {
              "text": "stays the same",
              "feedback": "The equilibrium shifts."
            },
            {
              "text": "turns blue",
              "feedback": "It gets browner."
            },
            {
              "text": "fades",
              "feedback": "Heating favours the endothermic direction."
            },
            {
              "text": "darkens",
              "correct": true,
              "feedback": "The endothermic forward reaction is favoured, making more NO₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "le-chatelier.p-case-n2o4-2",
          "question": "When the tube is put in ice, the colour",
          "options": [
            {
              "text": "stays the same",
              "feedback": "It shifts."
            },
            {
              "text": "fades",
              "correct": true,
              "feedback": "The equilibrium shifts towards N₂O₄."
            },
            {
              "text": "darkens",
              "feedback": "Cooling favours the exothermic direction."
            },
            {
              "text": "turns green",
              "feedback": "It fades."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "le-chatelier.p-case-n2o4-3",
          "question": "Compressing the gas mixture shifts the equilibrium",
          "options": [
            {
              "text": "in neither direction",
              "feedback": "Gas moles change: 1 → 2."
            },
            {
              "text": "towards NO₂",
              "feedback": "That's the side with more gas moles."
            },
            {
              "text": "to completion",
              "feedback": "It shifts towards N₂O₄."
            },
            {
              "text": "towards N₂O₄",
              "correct": true,
              "feedback": "Fewer gas moles."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "le-chatelier.p-case-n2o4-4",
          "question": "Raising the temperature makes $K_c$ for this reaction",
          "options": [
            {
              "text": "smaller",
              "feedback": "That's for an exothermic reaction."
            },
            {
              "text": "unchanged",
              "feedback": "K depends on temperature."
            },
            {
              "text": "larger",
              "correct": true,
              "feedback": "K rises with T for an endothermic reaction."
            },
            {
              "text": "zero",
              "feedback": "It increases."
            }
          ]
        }
      ]
    },
    {
      "id": "le-chatelier.p-exo-t",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For an exothermic reaction at equilibrium, raising the temperature",
      "options": [
        {
          "text": "doesn't change K",
          "feedback": "K depends on temperature."
        },
        {
          "text": "increases K",
          "feedback": "That's for an endothermic reaction."
        },
        {
          "text": "makes K zero",
          "feedback": "K falls but stays positive."
        },
        {
          "text": "decreases K",
          "correct": true,
          "feedback": "The backward (endothermic) reaction is favoured."
        }
      ]
    },
    {
      "id": "le-chatelier.p-haber-compromise",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Low temperature favours a high yield of ammonia in $\\ce{N2 + 3H2 <=> 2NH3}$ ($\\Delta H < 0$). Why is the Haber process run at about 700 K and not at room temperature?",
      "modelAnswer": "At low temperatures the equilibrium yield is high, but the reaction is far too slow to be useful.\nAbout 700 K, with an iron catalyst and high pressure, is a compromise that gives a reasonable yield at a fast enough rate."
    },
    {
      "id": "le-chatelier.p-contact",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "In the contact process, $\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, $\\Delta H = -197$ kJ mol⁻¹. Explain the effect on the yield of $\\ce{SO3}$ of: (a) adding more oxygen, (b) increasing the pressure, (c) raising the temperature, (d) adding $\\ce{V2O5}$, (e) adding argon at constant pressure.",
      "modelAnswer": "(a) Adding oxygen shifts the equilibrium forward to use it up, so the yield of sulfur trioxide increases.\n(b) Three moles of gas give two, so higher pressure shifts the equilibrium forward and increases the yield.\n(c) The forward reaction is exothermic, so raising the temperature shifts the equilibrium backward, lowers K and reduces the yield.\n(d) Vanadium(V) oxide is a catalyst: it makes equilibrium come faster but doesn't change the yield at equilibrium.\n(e) Adding argon at constant pressure makes the volume larger and lowers the partial pressures, so the equilibrium shifts backward to the side with more gas moles."
    },
  ],
  // practice-bank:end
};
