/**
 * The full catalogue: every chapter (syllabus topic), in syllabus order, with its topics (lessons).
 * Follows the Cambridge IGCSE Computer Science 0478 syllabus for 2026–2028. Unit 1 is Section 1,
 * Computer systems (Topics 1–6, Paper 1); Unit 2 is Section 2, Algorithms, programming and logic
 * (Topics 7–10, Paper 2).
 *
 * Only build tools import this file (scripts/manifest.mjs). The app itself imports
 * src/content/index.ts, which downloads each topic on demand. To add a topic, import it here
 * and add it to its chapter's `topics` list.
 */
import type { Chapter } from "./schema";
import { binaryDenary } from "./chapters/data-representation/binary-denary";
import { hexadecimal } from "./chapters/data-representation/hexadecimal";
import { binaryAddition } from "./chapters/data-representation/binary-addition";
import { binaryShifts } from "./chapters/data-representation/binary-shifts";
import { twosComplement } from "./chapters/data-representation/twos-complement";
import { textSound } from "./chapters/data-representation/text-sound";
import { images } from "./chapters/data-representation/images";
import { storageUnits } from "./chapters/data-representation/storage-units";
import { compression } from "./chapters/data-representation/compression";
import { packets } from "./chapters/data-transmission/packets";
import { transmissionMethods } from "./chapters/data-transmission/transmission-methods";
import { errorDetection } from "./chapters/data-transmission/error-detection";
import { checkDigitsArq } from "./chapters/data-transmission/check-digits-arq";
import { encryption } from "./chapters/data-transmission/encryption";
import { cpuFde } from "./chapters/hardware/cpu-fde";
import { cpuPerformance } from "./chapters/hardware/cpu-performance";
import { inputOutput } from "./chapters/hardware/input-output";
import { sensors } from "./chapters/hardware/sensors";
import { storageDevices } from "./chapters/hardware/storage-devices";
import { virtualCloud } from "./chapters/hardware/virtual-cloud";
import { networkHardware } from "./chapters/hardware/network-hardware";
import { systemSoftware } from "./chapters/software/system-software";
import { interrupts } from "./chapters/software/interrupts";
import { languagesTranslators } from "./chapters/software/languages-translators";
import { internetWeb } from "./chapters/internet/internet-web";
import { cookies } from "./chapters/internet/cookies";
import { digitalCurrency } from "./chapters/internet/digital-currency";
import { cyberThreats } from "./chapters/internet/cyber-threats";
import { cyberSolutions } from "./chapters/internet/cyber-solutions";
import { automatedSystems } from "./chapters/emerging-tech/automated-systems";
import { robotics } from "./chapters/emerging-tech/robotics";
import { artificialIntelligence } from "./chapters/emerging-tech/artificial-intelligence";

import { developmentLifeCycle } from "./chapters/algorithm-design/development-life-cycle";
import { flowchartsPseudocode } from "./chapters/algorithm-design/flowcharts-pseudocode";
import { standardMethods } from "./chapters/algorithm-design/standard-methods";
import { validationVerification } from "./chapters/algorithm-design/validation-verification";
import { testData } from "./chapters/algorithm-design/test-data";
import { traceTables } from "./chapters/algorithm-design/trace-tables";
import { variablesDataTypes } from "./chapters/programming/variables-data-types";
import { selection } from "./chapters/programming/selection";
import { iteration } from "./chapters/programming/iteration";
import { stringHandling } from "./chapters/programming/string-handling";
import { proceduresFunctions } from "./chapters/programming/procedures-functions";
import { arrays } from "./chapters/programming/arrays";
import { fileHandling } from "./chapters/programming/file-handling";
import { databases } from "./chapters/databases/databases";
import { sql } from "./chapters/databases/sql";
import { logicGates } from "./chapters/boolean-logic/logic-gates";
import { logicCircuits } from "./chapters/boolean-logic/logic-circuits";

const UNIT1 = "Unit 1 · Computer systems";
const UNIT2 = "Unit 2 · Algorithms, programming and logic";

export const chapters: Chapter[] = [
  {
    id: "data-representation",
    number: "1",
    unit: UNIT1,
    title: "Data representation",
    topics: [binaryDenary, hexadecimal, binaryAddition, binaryShifts, twosComplement, textSound, images, storageUnits, compression],
  },
  {
    id: "data-transmission",
    number: "2",
    unit: UNIT1,
    title: "Data transmission",
    topics: [packets, transmissionMethods, errorDetection, checkDigitsArq, encryption],
  },
  {
    id: "hardware",
    number: "3",
    unit: UNIT1,
    title: "Hardware",
    topics: [cpuFde, cpuPerformance, inputOutput, sensors, storageDevices, virtualCloud, networkHardware],
  },
  {
    id: "software",
    number: "4",
    unit: UNIT1,
    title: "Software",
    topics: [systemSoftware, interrupts, languagesTranslators],
  },
  {
    id: "internet",
    number: "5",
    unit: UNIT1,
    title: "The internet and its uses",
    topics: [internetWeb, cookies, digitalCurrency, cyberThreats, cyberSolutions],
  },
  {
    id: "emerging-tech",
    number: "6",
    unit: UNIT1,
    title: "Automated and emerging technologies",
    topics: [automatedSystems, robotics, artificialIntelligence],
  },
  {
    id: "algorithm-design",
    number: "7",
    unit: UNIT2,
    title: "Algorithm design and problem-solving",
    topics: [developmentLifeCycle, flowchartsPseudocode, standardMethods, validationVerification, testData, traceTables],
  },
  {
    id: "programming",
    number: "8",
    unit: UNIT2,
    title: "Programming",
    topics: [variablesDataTypes, selection, iteration, stringHandling, proceduresFunctions, arrays, fileHandling],
  },
  {
    id: "databases",
    number: "9",
    unit: UNIT2,
    title: "Databases",
    topics: [databases, sql],
  },
  {
    id: "boolean-logic",
    number: "10",
    unit: UNIT2,
    title: "Boolean logic",
    topics: [logicGates, logicCircuits],
  },
];
