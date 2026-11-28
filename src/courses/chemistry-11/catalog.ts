/**
 * The full catalogue: every chapter, in order, with its topics.
 *
 * Only build tools import this file (scripts/manifest.mjs). The app itself
 * imports ./index.ts, which downloads each topic on demand. To add a topic,
 * import it here and add it to its chapter's `topics` list.
 */
import type { Chapter } from "./schema";
import { matter } from "./chapters/basic-concepts/matter";
import { siUnits } from "./chapters/basic-concepts/si-units";
import { significantFigures } from "./chapters/basic-concepts/significant-figures";
import { lawsOfCombination } from "./chapters/basic-concepts/laws-of-combination";
import { atomicMass } from "./chapters/basic-concepts/atomic-mass";
import { moleConcept } from "./chapters/basic-concepts/mole-concept";
import { percentageComposition } from "./chapters/basic-concepts/percentage-composition";
import { stoichiometry } from "./chapters/basic-concepts/stoichiometry";
import { limitingReagent } from "./chapters/basic-concepts/limiting-reagent";
import { concentration } from "./chapters/basic-concepts/concentration";
import { subatomicParticles } from "./chapters/structure-of-atom/subatomic-particles";
import { atomicModels } from "./chapters/structure-of-atom/atomic-models";
import { isotopes } from "./chapters/structure-of-atom/isotopes";
import { emRadiation } from "./chapters/structure-of-atom/em-radiation";
import { quantumTheory } from "./chapters/structure-of-atom/quantum-theory";
import { atomicSpectra } from "./chapters/structure-of-atom/atomic-spectra";
import { bohrModel } from "./chapters/structure-of-atom/bohr-model";
import { dualBehaviour } from "./chapters/structure-of-atom/dual-behaviour";
import { quantumNumbers } from "./chapters/structure-of-atom/quantum-numbers";
import { orbitalShapes } from "./chapters/structure-of-atom/orbital-shapes";
import { electronicConfiguration } from "./chapters/structure-of-atom/electronic-configuration";
import { physicalEquilibrium } from "./chapters/equilibrium/physical-equilibrium";
import { chemicalEquilibrium } from "./chapters/equilibrium/chemical-equilibrium";
import { equilibriumConstant } from "./chapters/equilibrium/equilibrium-constant";
import { kpHeterogeneous } from "./chapters/equilibrium/kp-heterogeneous";
import { usingK } from "./chapters/equilibrium/using-k";
import { leChatelier } from "./chapters/equilibrium/le-chatelier";
import { acidBaseConcepts } from "./chapters/equilibrium/acid-base-concepts";
import { phScale } from "./chapters/equilibrium/ph-scale";
import { weakAcidsBases } from "./chapters/equilibrium/weak-acids-bases";
import { acidStrength } from "./chapters/equilibrium/acid-strength";
import { saltHydrolysis } from "./chapters/equilibrium/salt-hydrolysis";
import { buffers } from "./chapters/equilibrium/buffers";
import { solubilityProduct } from "./chapters/equilibrium/solubility-product";
import { electronTransfer } from "./chapters/redox/electron-transfer";
import { oxidationNumber } from "./chapters/redox/oxidation-number";
import { redoxTypes } from "./chapters/redox/redox-types";
import { balancingRedox } from "./chapters/redox/balancing-redox";
import { redoxTitrations } from "./chapters/redox/redox-titrations";
import { electrodeProcesses } from "./chapters/redox/electrode-processes";
import { tetravalence } from "./chapters/organic-basics/tetravalence";
import { structuralFormulas } from "./chapters/organic-basics/structural-formulas";
import { functionalGroups } from "./chapters/organic-basics/functional-groups";
import { iupacNomenclature } from "./chapters/organic-basics/iupac-nomenclature";
import { isomerism } from "./chapters/organic-basics/isomerism";
import { bondFission } from "./chapters/organic-basics/bond-fission";
import { inductiveEffect } from "./chapters/organic-basics/inductive-effect";
import { resonanceHyperconjugation } from "./chapters/organic-basics/resonance-hyperconjugation";
import { purification } from "./chapters/organic-basics/purification";
import { chromatography } from "./chapters/organic-basics/chromatography";
import { qualitativeAnalysis } from "./chapters/organic-basics/qualitative-analysis";
import { quantitativeAnalysis } from "./chapters/organic-basics/quantitative-analysis";
import { hydrocarbonClassification } from "./chapters/hydrocarbons/hydrocarbon-classification";
import { alkanePreparation } from "./chapters/hydrocarbons/alkane-preparation";
import { alkaneProperties } from "./chapters/hydrocarbons/alkane-properties";
import { conformations } from "./chapters/hydrocarbons/conformations";
import { alkeneStructure } from "./chapters/hydrocarbons/alkene-structure";
import { alkenePreparation } from "./chapters/hydrocarbons/alkene-preparation";
import { alkeneReactions } from "./chapters/hydrocarbons/alkene-reactions";
import { alkynes } from "./chapters/hydrocarbons/alkynes";
import { benzeneAromaticity } from "./chapters/hydrocarbons/benzene-aromaticity";
import { aromaticReactions } from "./chapters/hydrocarbons/aromatic-reactions";
import { earlyClassification } from "./chapters/periodicity/early-classification";
import { modernPeriodicLaw } from "./chapters/periodicity/modern-periodic-law";
import { iupacNames } from "./chapters/periodicity/iupac-names";
import { configurationPosition } from "./chapters/periodicity/configuration-position";
import { blocks } from "./chapters/periodicity/blocks";
import { atomicRadius } from "./chapters/periodicity/atomic-radius";
import { ionisationEnthalpy } from "./chapters/periodicity/ionisation-enthalpy";
import { electronGain } from "./chapters/periodicity/electron-gain";
import { electronegativity } from "./chapters/periodicity/electronegativity";
import { chemicalPeriodicity } from "./chapters/periodicity/chemical-periodicity";
import { kosselLewis } from "./chapters/chemical-bonding/kossel-lewis";
import { lewisStructures } from "./chapters/chemical-bonding/lewis-structures";
import { octetLimits } from "./chapters/chemical-bonding/octet-limits";
import { ionicBond } from "./chapters/chemical-bonding/ionic-bond";
import { bondParameters } from "./chapters/chemical-bonding/bond-parameters";
import { resonance } from "./chapters/chemical-bonding/resonance";
import { bondPolarity } from "./chapters/chemical-bonding/bond-polarity";
import { vsepr } from "./chapters/chemical-bonding/vsepr";
import { valenceBond } from "./chapters/chemical-bonding/valence-bond";
import { hybridisation } from "./chapters/chemical-bonding/hybridisation";
import { molecularOrbitals } from "./chapters/chemical-bonding/molecular-orbitals";
import { moDiagrams } from "./chapters/chemical-bonding/mo-diagrams";
import { hydrogenBonding } from "./chapters/chemical-bonding/hydrogen-bonding";
import { systemAndState } from "./chapters/thermodynamics/system-and-state";
import { firstLaw } from "./chapters/thermodynamics/first-law";
import { expansionWork } from "./chapters/thermodynamics/expansion-work";
import { enthalpy } from "./chapters/thermodynamics/enthalpy";
import { heatCapacity } from "./chapters/thermodynamics/heat-capacity";
import { standardEnthalpies } from "./chapters/thermodynamics/standard-enthalpies";
import { hessLaw } from "./chapters/thermodynamics/hess-law";
import { bondEnthalpy } from "./chapters/thermodynamics/bond-enthalpy";
import { latticeEnthalpy } from "./chapters/thermodynamics/lattice-enthalpy";
import { entropy } from "./chapters/thermodynamics/entropy";
import { gibbsEnergy } from "./chapters/thermodynamics/gibbs-energy";

/**
 * NCERT Class 11 Chemistry, rationalised syllabus order (Part 1: units 1–6, Part 2: units 7–9).
 * To add a topic: create a file in chapters/<chapter>/, import it here,
 * add it to `topics`, and remove its title from `upcoming`.
 */
export const chapters: Chapter[] = [
  {
    id: "some-basic-concepts",
    number: 1,
    title: "Some Basic Concepts of Chemistry",
    topics: [
      matter,
      siUnits,
      significantFigures,
      lawsOfCombination,
      atomicMass,
      moleConcept,
      percentageComposition,
      stoichiometry,
      limitingReagent,
      concentration,
    ],
  },
  {
    id: "structure-of-atom",
    number: 2,
    title: "Structure of Atom",
    topics: [
      subatomicParticles,
      atomicModels,
      isotopes,
      emRadiation,
      quantumTheory,
      atomicSpectra,
      bohrModel,
      dualBehaviour,
      quantumNumbers,
      orbitalShapes,
      electronicConfiguration,
    ],
  },
  {
    id: "periodicity",
    number: 3,
    title: "Classification of Elements and Periodicity in Properties",
    topics: [
      earlyClassification,
      modernPeriodicLaw,
      iupacNames,
      configurationPosition,
      blocks,
      atomicRadius,
      ionisationEnthalpy,
      electronGain,
      electronegativity,
      chemicalPeriodicity,
    ],
  },
  {
    id: "chemical-bonding",
    number: 4,
    title: "Chemical Bonding and Molecular Structure",
    topics: [
      kosselLewis,
      lewisStructures,
      octetLimits,
      ionicBond,
      bondParameters,
      resonance,
      bondPolarity,
      vsepr,
      valenceBond,
      hybridisation,
      molecularOrbitals,
      moDiagrams,
      hydrogenBonding,
    ],
  },
  {
    id: "thermodynamics",
    number: 5,
    title: "Thermodynamics",
    topics: [
      systemAndState,
      firstLaw,
      expansionWork,
      enthalpy,
      heatCapacity,
      standardEnthalpies,
      hessLaw,
      bondEnthalpy,
      latticeEnthalpy,
      entropy,
      gibbsEnergy,
    ],
  },
  {
    id: "equilibrium",
    number: 6,
    title: "Equilibrium",
    topics: [
      physicalEquilibrium,
      chemicalEquilibrium,
      equilibriumConstant,
      kpHeterogeneous,
      usingK,
      leChatelier,
      acidBaseConcepts,
      phScale,
      weakAcidsBases,
      acidStrength,
      saltHydrolysis,
      buffers,
      solubilityProduct,
    ],
  },
  {
    id: "redox-reactions",
    number: 7,
    title: "Redox Reactions",
    topics: [
      electronTransfer,
      oxidationNumber,
      redoxTypes,
      balancingRedox,
      redoxTitrations,
      electrodeProcesses,
    ],
  },
  {
    id: "organic-basics",
    number: 8,
    title: "Organic Chemistry: Some Basic Principles and Techniques",
    topics: [
      tetravalence,
      structuralFormulas,
      functionalGroups,
      iupacNomenclature,
      isomerism,
      bondFission,
      inductiveEffect,
      resonanceHyperconjugation,
      purification,
      chromatography,
      qualitativeAnalysis,
      quantitativeAnalysis,
    ],
  },
  {
    id: "hydrocarbons",
    number: 9,
    title: "Hydrocarbons",
    topics: [
      hydrocarbonClassification,
      alkanePreparation,
      alkaneProperties,
      conformations,
      alkeneStructure,
      alkenePreparation,
      alkeneReactions,
      alkynes,
      benzeneAromaticity,
      aromaticReactions,
    ],
  },
];
