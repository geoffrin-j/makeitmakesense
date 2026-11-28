/**
 * The full catalogue: every chapter, in order, with its topics.
 *
 * NCERT Class 12 Chemistry, rationalised syllabus order: Part I (Chapters 1–5) and Part II
 * (Chapters 6–10), following the 2026-27 reprint. All ten chapters are written.
 *
 * Only build tools import this file (scripts/manifest.mjs). The app itself imports
 * src/content/index.ts, which downloads each topic on demand. To add a topic: create a file
 * in chapters/<chapter>/, import it here, add it to `topics`, and remove its title from
 * `upcoming`. Plan and weightage: docs/class-12.md.
 */
import type { Chapter } from "./schema";
import { carbohydrateClassification } from "./chapters/biomolecules/carbohydrate-classification";
import { glucose } from "./chapters/biomolecules/glucose";
import { fructose } from "./chapters/biomolecules/fructose";
import { disaccharides } from "./chapters/biomolecules/disaccharides";
import { polysaccharides } from "./chapters/biomolecules/polysaccharides";
import { aminoAcids } from "./chapters/biomolecules/amino-acids";
import { proteinStructure } from "./chapters/biomolecules/protein-structure";
import { proteinDenaturation } from "./chapters/biomolecules/protein-denaturation";
import { enzymes } from "./chapters/biomolecules/enzymes";
import { vitamins } from "./chapters/biomolecules/vitamins";
import { nucleicAcids } from "./chapters/biomolecules/nucleic-acids";
import { hormones } from "./chapters/biomolecules/hormones";
import { amineStructure } from "./chapters/amines/amine-structure";
import { amineNaming } from "./chapters/amines/amine-naming";
import { aminePreparation } from "./chapters/amines/amine-preparation";
import { aminePhysical } from "./chapters/amines/amine-physical";
import { amineBasicity } from "./chapters/amines/amine-basicity";
import { amineReactions } from "./chapters/amines/amine-reactions";
import { diazoniumSalts } from "./chapters/amines/diazonium-salts";
import { diazoniumReactions } from "./chapters/amines/diazonium-reactions";
import { carbonylNaming } from "./chapters/aldehydes-ketones-acids/carbonyl-naming";
import { carbonylPreparation } from "./chapters/aldehydes-ketones-acids/carbonyl-preparation";
import { carbonylPhysical } from "./chapters/aldehydes-ketones-acids/carbonyl-physical";
import { nucleophilicAddition } from "./chapters/aldehydes-ketones-acids/nucleophilic-addition";
import { carbonylRedox } from "./chapters/aldehydes-ketones-acids/carbonyl-redox";
import { alphaHydrogen } from "./chapters/aldehydes-ketones-acids/alpha-hydrogen";
import { acidNaming } from "./chapters/aldehydes-ketones-acids/acid-naming";
import { acidPreparation } from "./chapters/aldehydes-ketones-acids/acid-preparation";
import { acidAcidity } from "./chapters/aldehydes-ketones-acids/acid-acidity";
import { acidReactions } from "./chapters/aldehydes-ketones-acids/acid-reactions";
import { carbonylUses } from "./chapters/aldehydes-ketones-acids/carbonyl-uses";
import { alcoholClassification } from "./chapters/alcohols-phenols-ethers/alcohol-classification";
import { ohStructures } from "./chapters/alcohols-phenols-ethers/oh-structures";
import { alcoholPreparation } from "./chapters/alcohols-phenols-ethers/alcohol-preparation";
import { phenolPreparation } from "./chapters/alcohols-phenols-ethers/phenol-preparation";
import { alcPhenolPhysical } from "./chapters/alcohols-phenols-ethers/alc-phenol-physical";
import { alcPhenolAcidity } from "./chapters/alcohols-phenols-ethers/alc-phenol-acidity";
import { alcoholReactions } from "./chapters/alcohols-phenols-ethers/alcohol-reactions";
import { phenolReactions } from "./chapters/alcohols-phenols-ethers/phenol-reactions";
import { commercialAlcohols } from "./chapters/alcohols-phenols-ethers/commercial-alcohols";
import { etherPreparation } from "./chapters/alcohols-phenols-ethers/ether-preparation";
import { etherReactions } from "./chapters/alcohols-phenols-ethers/ether-reactions";
import { haloClassification } from "./chapters/haloalkanes-and-haloarenes/halo-classification";
import { cxBond } from "./chapters/haloalkanes-and-haloarenes/c-x-bond";
import { haloalkanePreparation } from "./chapters/haloalkanes-and-haloarenes/haloalkane-preparation";
import { haloarenePreparation } from "./chapters/haloalkanes-and-haloarenes/haloarene-preparation";
import { haloPhysical } from "./chapters/haloalkanes-and-haloarenes/halo-physical";
import { sn2 } from "./chapters/haloalkanes-and-haloarenes/sn2";
import { sn1 } from "./chapters/haloalkanes-and-haloarenes/sn1";
import { haloStereochemistry } from "./chapters/haloalkanes-and-haloarenes/halo-stereochemistry";
import { eliminationMetals } from "./chapters/haloalkanes-and-haloarenes/elimination-metals";
import { haloareneReactions } from "./chapters/haloalkanes-and-haloarenes/haloarene-reactions";
import { polyhalogenCompounds } from "./chapters/haloalkanes-and-haloarenes/polyhalogen-compounds";
import { dBlockConfiguration } from "./chapters/d-and-f-block/d-block-configuration";
import { transitionPhysical } from "./chapters/d-and-f-block/transition-physical";
import { transitionIonisation } from "./chapters/d-and-f-block/transition-ionisation";
import { transitionOxidationStates } from "./chapters/d-and-f-block/transition-oxidation-states";
import { transitionElectrodePotentials } from "./chapters/d-and-f-block/transition-electrode-potentials";
import { transitionMagnetism } from "./chapters/d-and-f-block/transition-magnetism";
import { transitionColour } from "./chapters/d-and-f-block/transition-colour";
import { transitionCatalysts } from "./chapters/d-and-f-block/transition-catalysts";
import { dichromatePermanganate } from "./chapters/d-and-f-block/dichromate-permanganate";
import { lanthanoids } from "./chapters/d-and-f-block/lanthanoids";
import { actinoids } from "./chapters/d-and-f-block/actinoids";
import { dfApplications } from "./chapters/d-and-f-block/df-applications";
import { reactionRate } from "./chapters/chemical-kinetics/reaction-rate";
import { rateLaw } from "./chapters/chemical-kinetics/rate-law";
import { reactionOrder } from "./chapters/chemical-kinetics/reaction-order";
import { molecularity } from "./chapters/chemical-kinetics/molecularity";
import { zeroOrder } from "./chapters/chemical-kinetics/zero-order";
import { firstOrder } from "./chapters/chemical-kinetics/first-order";
import { halfLife } from "./chapters/chemical-kinetics/half-life";
import { pseudoFirstOrder } from "./chapters/chemical-kinetics/pseudo-first-order";
import { arrhenius } from "./chapters/chemical-kinetics/arrhenius";
import { catalystEffect } from "./chapters/chemical-kinetics/catalyst-effect";
import { collisionTheory } from "./chapters/chemical-kinetics/collision-theory";
import { galvanicCells } from "./chapters/electrochemistry/galvanic-cells";
import { electrodePotential } from "./chapters/electrochemistry/electrode-potential";
import { nernstEquation } from "./chapters/electrochemistry/nernst-equation";
import { cellEquilibriumGibbs } from "./chapters/electrochemistry/cell-equilibrium-gibbs";
import { conductance } from "./chapters/electrochemistry/conductance";
import { measuringConductivity } from "./chapters/electrochemistry/measuring-conductivity";
import { kohlrauschLaw } from "./chapters/electrochemistry/kohlrausch-law";
import { faradaysLaws } from "./chapters/electrochemistry/faradays-laws";
import { electrolysisProducts } from "./chapters/electrochemistry/electrolysis-products";
import { batteries } from "./chapters/electrochemistry/batteries";
import { fuelCells } from "./chapters/electrochemistry/fuel-cells";
import { corrosion } from "./chapters/electrochemistry/corrosion";
import { typesOfSolutions } from "./chapters/solutions/types-of-solutions";
import { concentration } from "./chapters/solutions/concentration";
import { solidSolubility } from "./chapters/solutions/solid-solubility";
import { henrysLaw } from "./chapters/solutions/henrys-law";
import { raoultsLaw } from "./chapters/solutions/raoults-law";
import { idealNonIdeal } from "./chapters/solutions/ideal-non-ideal";
import { relativeLowering } from "./chapters/solutions/relative-lowering";
import { boilingPointElevation } from "./chapters/solutions/boiling-point-elevation";
import { freezingPointDepression } from "./chapters/solutions/freezing-point-depression";
import { osmoticPressure } from "./chapters/solutions/osmotic-pressure";
import { vantHoffFactor } from "./chapters/solutions/vant-hoff-factor";
import { wernerTheory } from "./chapters/coordination-compounds/werner-theory";
import { ligands } from "./chapters/coordination-compounds/ligands";
import { coordinationTerms } from "./chapters/coordination-compounds/coordination-terms";
import { complexFormulas } from "./chapters/coordination-compounds/complex-formulas";
import { namingComplexes } from "./chapters/coordination-compounds/naming-complexes";
import { geometricalIsomerism } from "./chapters/coordination-compounds/geometrical-isomerism";
import { opticalIsomerism } from "./chapters/coordination-compounds/optical-isomerism";
import { structuralIsomerism } from "./chapters/coordination-compounds/structural-isomerism";
import { valenceBondTheory } from "./chapters/coordination-compounds/valence-bond-theory";
import { complexMagnetism } from "./chapters/coordination-compounds/complex-magnetism";
import { crystalFieldTheory } from "./chapters/coordination-compounds/crystal-field-theory";
import { complexColour } from "./chapters/coordination-compounds/complex-colour";
import { metalCarbonyls } from "./chapters/coordination-compounds/metal-carbonyls";
import { complexApplications } from "./chapters/coordination-compounds/complex-applications";


export const chapters: Chapter[] = [
  // Part I
  {
    id: "solutions",
    number: 1,
    title: "Solutions",
    topics: [typesOfSolutions, concentration, solidSolubility, henrysLaw, raoultsLaw, idealNonIdeal, relativeLowering, boilingPointElevation, freezingPointDepression, osmoticPressure, vantHoffFactor],
  },
  {
    id: "electrochemistry",
    number: 2,
    title: "Electrochemistry",
    topics: [galvanicCells, electrodePotential, nernstEquation, cellEquilibriumGibbs, conductance, measuringConductivity, kohlrauschLaw, faradaysLaws, electrolysisProducts, batteries, fuelCells, corrosion],
  },
  {
    id: "chemical-kinetics",
    number: 3,
    title: "Chemical Kinetics",
    topics: [reactionRate, rateLaw, reactionOrder, molecularity, zeroOrder, firstOrder, halfLife, pseudoFirstOrder, arrhenius, catalystEffect, collisionTheory],
  },
  {
    id: "d-and-f-block",
    number: 4,
    title: "The d- and f-Block Elements",
    topics: [dBlockConfiguration, transitionPhysical, transitionIonisation, transitionOxidationStates, transitionElectrodePotentials, transitionMagnetism, transitionColour, transitionCatalysts, dichromatePermanganate, lanthanoids, actinoids, dfApplications],
  },
  {
    id: "coordination-compounds",
    number: 5,
    title: "Coordination Compounds",
    topics: [
      wernerTheory,
      ligands,
      coordinationTerms,
      complexFormulas,
      namingComplexes,
      geometricalIsomerism,
      opticalIsomerism,
      structuralIsomerism,
      valenceBondTheory,
      complexMagnetism,
      crystalFieldTheory,
      complexColour,
      metalCarbonyls,
      complexApplications,
    ],
  },
  // Part II (checked against the 2026-27 reprint, ../ChemistryResource/lech2dd)
  {
    id: "haloalkanes-and-haloarenes",
    number: 6,
    title: "Haloalkanes and Haloarenes",
    topics: [haloClassification, cxBond, haloalkanePreparation, haloarenePreparation, haloPhysical, sn2, sn1, haloStereochemistry, eliminationMetals, haloareneReactions, polyhalogenCompounds],
  },
  {
    id: "alcohols-phenols-ethers",
    number: 7,
    title: "Alcohols, Phenols and Ethers",
    topics: [alcoholClassification, ohStructures, alcoholPreparation, phenolPreparation, alcPhenolPhysical, alcPhenolAcidity, alcoholReactions, phenolReactions, commercialAlcohols, etherPreparation, etherReactions],
  },
  {
    id: "aldehydes-ketones-acids",
    number: 8,
    title: "Aldehydes, Ketones and Carboxylic Acids",
    topics: [carbonylNaming, carbonylPreparation, carbonylPhysical, nucleophilicAddition, carbonylRedox, alphaHydrogen, acidNaming, acidPreparation, acidAcidity, acidReactions, carbonylUses],
  },
  {
    id: "amines",
    number: 9,
    title: "Amines",
    topics: [amineStructure, amineNaming, aminePreparation, aminePhysical, amineBasicity, amineReactions, diazoniumSalts, diazoniumReactions],
  },
  {
    id: "biomolecules",
    number: 10,
    title: "Biomolecules",
    topics: [carbohydrateClassification, glucose, fructose, disaccharides, polysaccharides, aminoAcids, proteinStructure, proteinDenaturation, enzymes, vitamins, nucleicAcids, hormones],
  },
];
