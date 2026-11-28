// Checks that every written practice answer has at least as many key points as marks.
// BANK_COURSE picks the course (physics-11 by default); an optional argument limits it to one chapter.
import { keyPoints } from "../../src/lib/keyPoints";
import { chapters as phy } from "../../src/courses/physics-11/catalog";
import { chapters as chem } from "../../src/courses/chemistry-11/catalog";
import { chapters as phy12 } from "../../src/courses/physics-12/catalog";
import { chapters as chem12 } from "../../src/courses/chemistry-12/catalog";
import { chapters as igcsePhy } from "../../src/courses/igcse-physics/catalog";
import { chapters as igcseChem } from "../../src/courses/igcse-chemistry/catalog";
import { chapters as igcseCs } from "../../src/courses/igcse-cs/catalog";
import { chapters as enFound } from "../../src/courses/english-foundation/catalog";
import { chapters as enLower } from "../../src/courses/english-lower-secondary/catalog";
import { chapters as enIgcse } from "../../src/courses/igcse-english/catalog";
import { chapters as reasoning } from "../../src/courses/reasoning-lab/catalog";
const catalogs = { "physics-11": phy, "chemistry-11": chem, "physics-12": phy12, "chemistry-12": chem12, "igcse-physics": igcsePhy, "igcse-chemistry": igcseChem, "igcse-cs": igcseCs, "english-foundation": enFound, "english-lower-secondary": enLower, "igcse-english": enIgcse, "reasoning-lab": reasoning } as const;
const chapters = catalogs[(process.env.BANK_COURSE ?? "physics-11") as keyof typeof catalogs];
const only = process.argv[2];
let bad = 0, total = 0;
const check = (id: string, marks: number, answer: string) => {
  const n = keyPoints(answer).length;
  if (n < marks) { bad++; console.log(`${id} marks ${marks} points ${n}`); }
};
for (const c of chapters) {
  if (only && c.id !== only) continue;
  const by: Record<string, number> = {};
  for (const t of c.topics)
    for (const q of t.practice ?? []) {
      total++;
      const k = `${"form" in q && q.form ? q.form : q.marks}/${q.level}`;
      by[k] = (by[k] ?? 0) + 1;
      if (q.kind === "written" && q.marks >= 2) check(q.id, q.marks, q.modelAnswer);
      if (q.kind === "case") for (const p of q.parts) if (p.kind === "written" && (p.marks ?? 1) >= 2) check(p.id, p.marks ?? 1, p.modelAnswer);
    }
  if (Object.keys(by).length) console.log(c.id, JSON.stringify(by));
}
console.log("practice", total, "short answers", bad);
