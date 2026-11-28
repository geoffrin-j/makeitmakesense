/**
 * The full catalogue: every chapter (syllabus section), in syllabus order, with its topics.
 * Follows the Cambridge IGCSE Chemistry 0620 syllabus for 2026–2028: Topics 1–2 written, Topics 3–12 listed as
 * coming soon (a chapter with no `topics` and its lesson titles in `upcoming`).
 *
 * Only build tools import this file (scripts/manifest.mjs). The app itself imports
 * src/content/index.ts, which downloads each topic on demand. To add a topic, import it here
 * and add it to its chapter's `topics` list.
 */
import type { Chapter } from "./schema";
import { statesOfMatter } from "./chapters/solids-liquids-gases/states-of-matter";
import { changesOfState } from "./chapters/solids-liquids-gases/changes-of-state";
import { heatingCoolingCurves } from "./chapters/solids-liquids-gases/heating-cooling-curves";
import { gasVolume } from "./chapters/solids-liquids-gases/gas-volume";
import { diffusion } from "./chapters/diffusion/diffusion";
import { diffusionAndMass } from "./chapters/diffusion/diffusion-and-mass";
import { elementsCompoundsMixtures } from "./chapters/elements-compounds-mixtures/elements-compounds-mixtures";
import { atomicStructure } from "./chapters/atomic-structure/atomic-structure";
import { electronConfiguration } from "./chapters/atomic-structure/electron-configuration";
import { isotopes } from "./chapters/isotopes/isotopes";
import { ionicBonding } from "./chapters/ions-ionic-bonds/ionic-bonding";
import { ionicCompounds } from "./chapters/ions-ionic-bonds/ionic-compounds";
import { covalentBonding } from "./chapters/covalent-bonds/covalent-bonding";
import { molecularSubstances } from "./chapters/covalent-bonds/molecular-substances";
import { giantCovalent } from "./chapters/giant-covalent/giant-covalent";
import { metallicBonding } from "./chapters/metallic-bonding/metallic-bonding";

const UNIT1 = "Unit 1 · States of matter";
const UNIT2 = "Unit 2 · Atoms, elements and compounds";

/** Topics 3–12 in syllabus order: each section a chapter, shown as "Coming soon" until its lessons are written. */
function later(): Chapter[] {
  const u = (n: number, name: string) => `Unit ${n} · ${name}`;
  const ch = (id: string, number: string, unit: string, title: string, lessons: string[] = [title]): Chapter => ({ id, number, unit, title, topics: [], upcoming: lessons });
  const U3 = u(3, "Stoichiometry"), U4 = u(4, "Electrochemistry"), U5 = u(5, "Chemical energetics"), U6 = u(6, "Chemical reactions");
  const U7 = u(7, "Acids, bases and salts"), U8 = u(8, "The Periodic Table"), U9 = u(9, "Metals"), U10 = u(10, "Chemistry of the environment");
  const U11 = u(11, "Organic chemistry"), U12 = u(12, "Experimental techniques and chemical analysis");
  return [
    ch("formulae", "3.1", U3, "Formulae"),
    ch("relative-masses", "3.2", U3, "Relative masses of atoms and molecules"),
    ch("the-mole", "3.3", U3, "The mole and the Avogadro constant"),
    ch("electrolysis", "4.1", U4, "Electrolysis"),
    ch("fuel-cells", "4.2", U4, "Hydrogen–oxygen fuel cells"),
    ch("exo-endo", "5.1", U5, "Exothermic and endothermic reactions"),
    ch("physical-chemical-changes", "6.1", U6, "Physical and chemical changes"),
    ch("rate-of-reaction", "6.2", U6, "Rate of reaction"),
    ch("reversible-reactions", "6.3", U6, "Reversible reactions and equilibrium"),
    ch("redox", "6.4", U6, "Redox"),
    ch("acids-bases", "7.1", U7, "The characteristic properties of acids and bases"),
    ch("oxides", "7.2", U7, "Oxides"),
    ch("preparation-of-salts", "7.3", U7, "Preparation of salts"),
    ch("arrangement-of-elements", "8.1", U8, "Arrangement of elements"),
    ch("group-1", "8.2", U8, "Group I properties"),
    ch("group-7", "8.3", U8, "Group VII properties"),
    ch("transition-elements", "8.4", U8, "Transition elements"),
    ch("noble-gases", "8.5", U8, "Noble gases"),
    ch("properties-of-metals", "9.1", U9, "Properties of metals"),
    ch("uses-of-metals", "9.2", U9, "Uses of metals"),
    ch("alloys", "9.3", U9, "Alloys and their properties"),
    ch("reactivity-series", "9.4", U9, "Reactivity series"),
    ch("corrosion", "9.5", U9, "Corrosion of metals"),
    ch("extraction-of-metals", "9.6", U9, "Extraction of metals"),
    ch("water", "10.1", U10, "Water"),
    ch("fertilisers", "10.2", U10, "Fertilisers"),
    ch("air-quality", "10.3", U10, "Air quality and climate"),
    ch("organic-formulae", "11.1", U11, "Formulae, functional groups and terminology"),
    ch("naming-organic", "11.2", U11, "Naming organic compounds"),
    ch("fuels", "11.3", U11, "Fuels"),
    ch("alkanes", "11.4", U11, "Alkanes"),
    ch("alkenes", "11.5", U11, "Alkenes"),
    ch("alcohols", "11.6", U11, "Alcohols"),
    ch("carboxylic-acids", "11.7", U11, "Carboxylic acids"),
    ch("polymers", "11.8", U11, "Polymers"),
    ch("experimental-design", "12.1", U12, "Experimental design"),
    ch("titrations", "12.2", U12, "Acid–base titrations"),
    ch("chromatography", "12.3", U12, "Chromatography"),
    ch("separation-purification", "12.4", U12, "Separation and purification"),
    ch("identification", "12.5", U12, "Identification of ions and gases"),
  ];
}

export const chapters: Chapter[] = [
  {
    id: "solids-liquids-gases",
    number: "1.1",
    unit: UNIT1,
    title: "Solids, liquids and gases",
    topics: [statesOfMatter, changesOfState, heatingCoolingCurves, gasVolume],
  },
  {
    id: "diffusion",
    number: "1.2",
    unit: UNIT1,
    title: "Diffusion",
    topics: [diffusion, diffusionAndMass],
  },
  { id: "elements-compounds-mixtures", number: "2.1", unit: UNIT2, title: "Elements, compounds and mixtures", topics: [elementsCompoundsMixtures] },
  { id: "atomic-structure", number: "2.2", unit: UNIT2, title: "Atomic structure and the Periodic Table", topics: [atomicStructure, electronConfiguration] },
  { id: "isotopes", number: "2.3", unit: UNIT2, title: "Isotopes", topics: [isotopes] },
  { id: "ions-ionic-bonds", number: "2.4", unit: UNIT2, title: "Ions and ionic bonds", topics: [ionicBonding, ionicCompounds] },
  { id: "covalent-bonds", number: "2.5", unit: UNIT2, title: "Simple molecules and covalent bonds", topics: [covalentBonding, molecularSubstances] },
  { id: "giant-covalent", number: "2.6", unit: UNIT2, title: "Giant covalent structures", topics: [giantCovalent] },
  { id: "metallic-bonding", number: "2.7", unit: UNIT2, title: "Metallic bonding", topics: [metallicBonding] },
  ...later(),
];
