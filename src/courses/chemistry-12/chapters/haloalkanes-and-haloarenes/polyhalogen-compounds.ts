import type { Topic } from "../../schema";
import { ar } from "../shared";

export const polyhalogenCompounds: Topic = {
  id: "polyhalogen-compounds",
  title: "Polyhalogen compounds",
  summary: "Paint strippers, anaesthetics, refrigerants and insecticides: useful compounds with several halogen atoms, and the environmental damage some of them cause.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Chloroform was once used as a surgical anaesthetic. It's now stored in dark brown bottles, filled right to the top."],
      question: {
        kind: "mcq",
        id: "polyhalogen-compounds.brown",
        question: "Why?",
        options: [
          {
            text: "Light and air slowly oxidise it to phosgene, an extremely poisonous gas",
            correct: true,
            feedback: "Yes. $\\ce{2CHCl3 + O2 ->[light] 2COCl2 + 2HCl}$. Dark bottles and no air space prevent this.",
          },
          { text: "Chloroform evaporates in light", feedback: "It's volatile, but the danger is oxidation to phosgene." },
          { text: "Brown glass is cheaper", feedback: "The colour is to block light." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Dichloromethane** (methylene chloride), $\\ce{CH2Cl2}$: a solvent for paint removal, a propellant in aerosols, a process solvent in drug manufacture, and a metal cleaning and finishing solvent. It harms the central nervous system: low exposure dulls hearing and vision; higher exposure causes dizziness, nausea and numbness. On skin it burns; in the eyes it can burn the cornea.",
        "**Trichloromethane** (chloroform), $\\ce{CHCl3}$: a solvent for fats, alkaloids and iodine; mainly used to make the refrigerant freon R-22. It was an anaesthetic but was replaced by safer ones. Breathing it depresses the central nervous system (5000 ppm causes dizziness and headache); long exposure damages the liver and kidneys.",
      ],
    },
    {
      type: "predict",
      messages: ["Iodoform (CHI₃) was once used on wounds. Its antiseptic action doesn't come from iodoform itself."],
      question: {
        kind: "mcq",
        id: "polyhalogen-compounds.iodoform",
        question: "Where does it come from?",
        options: [
          { text: "The free iodine it releases", correct: true, feedback: "Yes. It has been replaced because of its unpleasant smell." },
          { text: "Its high density", feedback: "Antiseptic action is chemical, from iodine." },
          { text: "Its yellow colour", feedback: "The colour doesn't kill germs." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Tetrachloromethane** (carbon tetrachloride), $\\ce{CCl4}$: made in large amounts for refrigerants and aerosol propellants, and used to make chlorofluorocarbons; once used in fire extinguishers and as a cleaning fluid. It can cause liver cancer, damage the nervous system, and cause vomiting, dizziness, coma or death. Released into air, it rises and **depletes the ozone layer**.",
        "**Freons** are chlorofluorocarbons (CFCs) of methane and ethane, such as **freon-12**, $\\ce{CCl2F2}$, made from CCl₄ by the Swarts reaction. They're stable, unreactive, non-toxic, non-corrosive and easily liquefied: ideal for refrigerators, air conditioners and aerosol propellants.",
      ],
    },
    {
      type: "name-it",
      term: "Freons and the ozone layer",
      statement:
        "Freons released into the air diffuse unchanged into the **stratosphere**. There UV radiation breaks C–Cl bonds, releasing **chlorine radicals** (Cl•), which start chain reactions that destroy ozone: Cl• + O₃ → ClO• + O₂. Because one radical destroys many ozone molecules, small amounts of CFCs thin the ozone layer that shields the Earth from UV rays.",
    },
    {
      type: "chat",
      messages: [
        "**DDT** (p,p′-dichlorodiphenyltrichloroethane) was the first chlorinated organic insecticide, very effective against the mosquitoes that spread malaria and the lice that carry typhus. Paul Müller won the 1948 Nobel Prize for discovering its insecticidal properties.",
        "But insects became resistant, and DDT is **not metabolised quickly** by animals. It is **stored in fatty tissue** and builds up along food chains (biomagnification), which harmed fish and birds. It was banned in the USA in 1973, though it's still used in some parts of the world.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Freons are harmless because they are non-toxic and unreactive.\""],
      question: {
        kind: "mcq",
        id: "polyhalogen-compounds.freon",
        question: "What's the problem with that reasoning?",
        options: [
          {
            text: "Their stability lets them reach the stratosphere unchanged, where UV releases Cl radicals that destroy ozone",
            correct: true,
            feedback: "Yes. The very property that made them safe at ground level makes them harmful high up.",
          },
          { text: "Nothing: freons are harmless", feedback: "They deplete the ozone layer." },
          { text: "Freons are highly toxic to breathe", feedback: "At ground level they're non-toxic; the harm is to ozone." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Match each compound to a use and a hazard: CH₂Cl₂, CHCl₃, CHI₃, CCl₂F₂, DDT.",
      steps: [
        "CH₂Cl₂: paint remover and aerosol propellant; harms the nervous system, burns skin and eyes.",
        "CHCl₃: solvent, making freon R-22; depresses the nervous system, forms phosgene in light and air.",
        "CHI₃: former antiseptic (releases iodine); replaced because of its smell.",
        "CCl₂F₂ (freon-12): refrigerant, propellant; depletes the ozone layer.",
        "DDT: insecticide against malaria mosquitoes; persists and accumulates in fatty tissue along food chains.",
      ],
      answer: "Each compound's usefulness and hazard come from the same stable C–halogen bonds.",
    },
    {
      type: "explain-it",
      id: "polyhalogen-compounds.explain",
      prompt: "Give the uses of freon-12, DDT, carbon tetrachloride and iodoform, and one environmental or health problem linked to two of them.",
      modelAnswer:
        "Freon-12 (CCl₂F₂) is used as a refrigerant in refrigerators and air conditioners and as an aerosol propellant. DDT is an insecticide used against mosquitoes that spread malaria and lice that carry typhus. Carbon tetrachloride is used in making refrigerants, propellants and chlorofluorocarbons, and was used as a cleaning fluid and in fire extinguishers. Iodoform was used as an antiseptic because it releases free iodine. Freons reach the stratosphere, where UV light releases chlorine radicals that destroy the ozone layer. DDT is not metabolised quickly, so it is stored in fatty tissue and accumulates along food chains, harming fish and birds.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "polyhalogen-compounds.exam-phosgene",
          question: "Write the equation for the oxidation of chloroform in air and light.",
          modelAnswer: "2CHCl₃ + O₂ → 2COCl₂ (phosgene) + 2HCl.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "polyhalogen-compounds.exam-ar",
          question:
            "**Assertion (A):** DDT accumulates in the fatty tissues of animals.\n**Reason (R):** DDT is not metabolised rapidly by animals.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "polyhalogen-compounds.exam-freons",
          question: "What are freons? Give two uses.",
          modelAnswer: "Freons are chlorofluorocarbons of methane and ethane, such as CCl₂F₂ (freon-12); they are stable, non-toxic and easily liquefied.\nThey are used as refrigerants in refrigerators and air conditioners, and as aerosol propellants.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "polyhalogen-compounds.exam-store",
          question: "To prevent phosgene forming, chloroform is stored in",
          options: [
            { text: "dark coloured bottles filled to the brim", correct: true, feedback: "No light, no air." },
            { text: "clear bottles half full", feedback: "Light and air would oxidise it." },
            { text: "open beakers", feedback: "That gives maximum air exposure." },
            { text: "bottles with added water", feedback: "Water doesn't stop oxidation." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "CH₂Cl₂: paint remover, propellant, pharma solvent; nervous system damage, skin and eye burns.",
        "CHCl₃: solvent; makes freon R-22; former anaesthetic; 2CHCl₃ + O₂ → 2COCl₂ + 2HCl in light; store in dark bottles filled to the brim.",
        "CHI₃: former antiseptic (free iodine); disagreeable smell.",
        "CCl₄: refrigerants, propellants, CFC manufacture; liver cancer, nervous system damage; depletes ozone.",
        "Freons (CCl₂F₂): stable, non-toxic, easily liquefied; refrigerants and propellants; UV releases Cl• in the stratosphere, destroying ozone.",
        "DDT: insecticide (malaria, typhus); Müller, Nobel 1948; persistent, stored in fat, biomagnified; banned in the USA 1973.",
      ],
      mistakes: ["Phosgene is COCl₂, not CCl₄."],
      examTips: ["Give one use and one hazard for each compound."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "polyhalogen-compounds.p-freon12",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The formula of freon-12 is",
      "options": [
        {
          "text": "$\\ce{CCl4}$",
          "feedback": "That's carbon tetrachloride."
        },
        {
          "text": "$\\ce{COCl2}$",
          "feedback": "That's phosgene."
        },
        {
          "text": "$\\ce{CCl2F2}$",
          "correct": true,
          "feedback": "Dichlorodifluoromethane."
        },
        {
          "text": "$\\ce{CHCl3}$",
          "feedback": "That's chloroform."
        }
      ]
    },
    {
      "id": "polyhalogen-compounds.p-chloroform-store",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is chloroform stored in dark coloured bottles filled to the brim?",
      "modelAnswer": "In the presence of light and air, chloroform is slowly oxidised to the poisonous gas phosgene: 2CHCl₃ + O₂ → 2COCl₂ + 2HCl.\nDark bottles keep out light and filling to the brim keeps out air."
    },
    {
      "id": "polyhalogen-compounds.p-case-ozone",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In the 1980s scientists found the ozone layer over Antarctica thinning each spring. The cause was traced to chlorofluorocarbons (freons) used in refrigerators and spray cans, which had drifted up into the stratosphere.",
      "parts": [
        {
          "kind": "mcq",
          "id": "polyhalogen-compounds.p-case-ozone-1",
          "question": "Freons were widely used because they are",
          "options": [
            {
              "text": "highly reactive",
              "feedback": "They're very unreactive."
            },
            {
              "text": "stable, non-toxic and easily liquefied",
              "correct": true,
              "feedback": "Ideal refrigerants."
            },
            {
              "text": "very toxic to insects",
              "feedback": "That's DDT."
            },
            {
              "text": "explosive",
              "feedback": "They're inert."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polyhalogen-compounds.p-case-ozone-2",
          "question": "In the stratosphere, freons break down under",
          "options": [
            {
              "text": "visible light only",
              "feedback": "It's high-energy UV."
            },
            {
              "text": "rain",
              "feedback": "They're insoluble and inert."
            },
            {
              "text": "ultraviolet radiation",
              "correct": true,
              "feedback": "UV breaks the C–Cl bond."
            },
            {
              "text": "bacteria",
              "feedback": "No bacteria up there."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polyhalogen-compounds.p-case-ozone-3",
          "question": "The species that destroys ozone is",
          "options": [
            {
              "text": "phosgene",
              "feedback": "That's from chloroform oxidation."
            },
            {
              "text": "carbon dioxide",
              "feedback": "Not involved."
            },
            {
              "text": "fluoride ion",
              "feedback": "Chlorine radicals do it."
            },
            {
              "text": "the chlorine radical, Cl•",
              "correct": true,
              "feedback": "Cl• + O₃ → ClO• + O₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polyhalogen-compounds.p-case-ozone-4",
          "question": "A small amount of freon does a lot of damage because",
          "options": [
            {
              "text": "freons absorb all sunlight",
              "feedback": "No."
            },
            {
              "text": "each chlorine radical starts a chain reaction destroying many O₃ molecules",
              "correct": true,
              "feedback": "It's regenerated."
            },
            {
              "text": "freons are very heavy",
              "feedback": "Mass isn't the issue."
            },
            {
              "text": "ozone is unstable anyway",
              "feedback": "The chain reaction is the reason."
            }
          ]
        }
      ]
    },
    {
      "id": "polyhalogen-compounds.p-uses-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Give one use and one harmful effect of each: dichloromethane, chloroform, carbon tetrachloride, freons and DDT.",
      "modelAnswer": "Dichloromethane is a paint remover and aerosol propellant, but it harms the central nervous system and burns skin and eyes.\nChloroform is a solvent and is used to make freon R-22, but it depresses the nervous system and forms phosgene in light and air.\nCarbon tetrachloride is used to make refrigerants and CFCs, but it damages the liver and nervous system and depletes ozone.\nFreons are refrigerants and aerosol propellants, but they release chlorine radicals in the stratosphere that destroy the ozone layer.\nDDT is an insecticide against malaria-carrying mosquitoes, but it is not readily metabolised and accumulates in fatty tissue along food chains."
    },
    {
      "id": "polyhalogen-compounds.p-ar-ddt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The use of DDT has been banned in many countries.\n**Reason (R):** DDT is an effective insecticide against mosquitoes.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: it was banned because it persists and accumulates in food chains."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, but R isn't the reason for the ban."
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
      "id": "polyhalogen-compounds.p-ar-chcl3",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Chloroform is stored in dark coloured bottles.\n**Reason (R):** Chloroform is non-volatile.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: chloroform is volatile."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (light would oxidise it to phosgene); R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "polyhalogen-compounds.p-ozone-mech",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how chlorofluorocarbons deplete the ozone layer, and why their stability makes the problem worse.",
      "modelAnswer": "CFCs are so stable and unreactive that they are not broken down in the lower atmosphere, and they slowly diffuse unchanged into the stratosphere.\nThere, ultraviolet radiation breaks their C–Cl bonds, releasing chlorine radicals, which react with ozone: Cl• + O₃ → ClO• + O₂.\nThe chlorine radical is regenerated in later steps, so one radical starts a chain reaction that destroys many ozone molecules."
    },
    {
      "id": "polyhalogen-compounds.p-case-ddt",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "DDT was sprayed widely after 1945 to control malaria. Within decades, concentrations in fish-eating birds were many times higher than in the water, eggshells thinned, and many insects had become resistant.",
      "parts": [
        {
          "kind": "mcq",
          "id": "polyhalogen-compounds.p-case-ddt-1",
          "question": "DDT concentrations rose along food chains because DDT",
          "options": [
            {
              "text": "evaporates easily",
              "feedback": "It persists."
            },
            {
              "text": "decomposes in sunlight",
              "feedback": "It persists."
            },
            {
              "text": "is very soluble in water",
              "feedback": "It's fat-soluble."
            },
            {
              "text": "is not metabolised quickly and is stored in fatty tissue",
              "correct": true,
              "feedback": "Biomagnification."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polyhalogen-compounds.p-case-ddt-2",
          "question": "DDT stands for",
          "options": [
            {
              "text": "diiododiphenyltrichloroethane",
              "feedback": "Chlorine, not iodine."
            },
            {
              "text": "p,p′-dichlorodiphenyltrichloroethane",
              "correct": true,
              "feedback": "Its full name."
            },
            {
              "text": "dichlorodifluorotrichloroethane",
              "feedback": "No fluorine."
            },
            {
              "text": "dimethyldiphenyltriethane",
              "feedback": "It contains chlorine."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polyhalogen-compounds.p-case-ddt-3",
          "question": "Who received the Nobel Prize for discovering its insecticidal properties?",
          "options": [
            {
              "text": "Alexander Zaitsev",
              "feedback": "Elimination rule."
            },
            {
              "text": "Victor Grignard",
              "feedback": "Grignard reagents."
            },
            {
              "text": "Paul Müller",
              "correct": true,
              "feedback": "1948."
            },
            {
              "text": "Frédéric Swarts",
              "feedback": "Fluoride exchange."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polyhalogen-compounds.p-case-ddt-4",
          "question": "Insects becoming resistant means",
          "options": [
            {
              "text": "DDT became safer",
              "feedback": "Resistance doesn't change toxicity to birds."
            },
            {
              "text": "birds became resistant too",
              "feedback": "Birds were harmed."
            },
            {
              "text": "DDT became less effective over time",
              "correct": true,
              "feedback": "A major reason for its decline."
            },
            {
              "text": "malaria disappeared",
              "feedback": "Malaria persists."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
