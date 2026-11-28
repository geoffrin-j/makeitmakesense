import { useState, type ComponentType } from "react";
import { SubstitutionMechanism, AcidityLadder, CarbonylTests, BasicityLadder, ProteinLevels, DnaPairing } from "./visuals-organic";
import { VapourPressure, Osmosis, GalvanicCellBuilder, MolarConductivity, ConcTime, MaxwellBoltzmann, TransitionTrends, IonMagnetism } from "./visuals-physical";

/**
 * Visuals referenced by name from content files ({ type: "visual", visual: "cf-splitting" }).
 * To add one: build a component here and register it in `visuals`.
 * Class names start with "cc-" (coordination compounds) so they don't clash with other courses.
 */

export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="sf-samples" role="group" aria-label={label}>
      {options.map(([k, text]) => (
        <button key={k} type="button" className={`sf-sample ${k === value ? "is-on" : ""}`} aria-pressed={k === value} onClick={() => onChange(k)}>
          {text}
        </button>
      ))}
    </div>
  );
}

/* ---------- Crystal field splitting: fill the d orbitals ---------- */

const ION: Record<number, string> = {
  1: "Ti³⁺", 2: "V³⁺", 3: "Cr³⁺", 4: "Mn³⁺", 5: "Fe³⁺ or Mn²⁺", 6: "Co³⁺ or Fe²⁺", 7: "Co²⁺", 8: "Ni²⁺", 9: "Cu²⁺", 10: "Zn²⁺",
};

/** Electrons in each of 5 orbitals: indices 0–2 lower set, 3–4 upper (octahedral); tetrahedral: 0–1 lower, 2–4 upper. */
function fill(n: number, lowerCount: number, lowSpin: boolean): number[] {
  const occ = [0, 0, 0, 0, 0];
  const lower = Array.from({ length: lowerCount }, (_, i) => i);
  const upper = Array.from({ length: 5 - lowerCount }, (_, i) => i + lowerCount);
  const order = lowSpin
    ? [...lower, ...lower, ...upper, ...upper] // fill and pair the lower set first
    : [...lower, ...upper, ...lower, ...upper]; // one in each orbital first (Hund), then pair
  for (let i = 0; i < n; i++) occ[order[i]]++;
  return occ;
}

function CfSplitting() {
  const [shape, setShape] = useState<"oct" | "tet">("oct");
  const [field, setField] = useState<"weak" | "strong">("weak");
  const [n, setN] = useState(4);
  const oct = shape === "oct";
  const lowSpin = oct && field === "strong";
  const lowerCount = oct ? 3 : 2;
  const occ = fill(n, lowerCount, lowSpin);
  const unpaired = occ.filter((x) => x === 1).length;
  const mu = Math.sqrt(unpaired * (unpaired + 2));
  const lowerE = occ.slice(0, lowerCount).reduce((a, b) => a + b, 0);
  const upperE = n - lowerE;
  const lowerName = oct ? "t₂g" : "e";
  const upperName = oct ? "e_g" : "t₂";
  const sup = (k: number) => String(k).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
  const config = oct ? `t₂g${sup(lowerE)} e${"g"}${sup(upperE)}` : `e${sup(lowerE)} t₂${sup(upperE)}`;
  // Layout: the gap shows Δ; tetrahedral splitting is smaller (4/9 Δo).
  const W = 440, boxW = 56, boxH = 46, gap = 12;
  const gapPx = oct ? (field === "strong" ? 150 : 80) : 52;
  const upY = boxH + 14, lowY = upY + gapPx, H = lowY + 12;
  const row = (count: number, startIdx: number, y: number) => {
    const total = count * boxW + (count - 1) * gap;
    const x0 = 160 + (W - 160 - total) / 2;
    return Array.from({ length: count }, (_, i) => {
      const k = startIdx + i, x = x0 + i * (boxW + gap), e = occ[k];
      return (
        <g key={k}>
          <rect x={x} y={y - boxH} width={boxW} height={boxH} rx={6} className="cc-box" />
          {e >= 1 && <text x={x + (e === 2 ? 18 : 28)} y={y - 10} className="cc-arrow" textAnchor="middle">↑</text>}
          {e === 2 && <text x={x + 38} y={y - 10} className="cc-arrow" textAnchor="middle">↓</text>}
        </g>
      );
    });
  };
  return (
    <div className="visual">
      <Choice label="Shape of the complex" options={[["oct", "Octahedral"], ["tet", "Tetrahedral"]]} value={shape} onChange={setShape} />
      {oct && <Choice label="Ligand field" options={[["weak", "Weak field (Δo < P)"], ["strong", "Strong field (Δo > P)"]]} value={field} onChange={setField} />}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${oct ? "Octahedral" : "Tetrahedral"} splitting of the d orbitals for a d${n} ion (${ION[n]}). Configuration ${config}, ${unpaired} unpaired electrons.`}>
        <line x1={120} y1={upY - boxH / 2} x2={120} y2={lowY - boxH / 2} className="cc-gap" />
        <text x={110} y={(upY + lowY) / 2 - boxH / 2 + 10} className="v-label cc-big" textAnchor="end">{oct ? "Δo" : "Δt"}</text>
        <text x={8} y={upY - boxH / 2 + 10} className="v-label cc-big">{upperName.replace("_g", "g")}</text>
        <text x={8} y={lowY - boxH / 2 + 10} className="v-label cc-big">{lowerName}</text>
        {oct ? (
          <>
            {row(2, 3, upY)}
            {row(3, 0, lowY)}
          </>
        ) : (
          <>
            {row(3, 2, upY)}
            {row(2, 0, lowY)}
          </>
        )}
      </svg>
      <div className="v-control">
        <label htmlFor="cc-dn">Number of d electrons: d{n} (for example {ION[n]})</label>
        <input id="cc-dn" type="range" min={1} max={10} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Configuration <strong>{config}</strong> · <strong>{unpaired}</strong> unpaired · spin-only μ ≈ <strong>{mu.toFixed(2)} BM</strong>
        {oct
          ? lowSpin
            ? ". Strong field: pairing up in t₂g costs less than jumping the large gap (low spin)."
            : ". Weak field: the gap is small, so electrons spread out before pairing (high spin)."
          : ". Tetrahedral splitting is only about 4/9 of Δo, too small to force pairing, so these complexes are high spin."}
        {oct && (n <= 3 || n >= 8) && " For this d count, weak and strong fields give the same arrangement."}
      </p>
    </div>
  );
}

/* ---------- Geometrical isomers: cis/trans and fac/mer ---------- */

type Pos = [number, number];
// Square planar positions (centre 200,150).
const SQ: Pos[] = [[200, 45], [310, 150], [200, 255], [90, 150]];
// Octahedron: top, bottom, then the equatorial ring in order (left, front, right, back).
const OC: Pos[] = [[200, 35], [200, 265], [85, 150], [165, 200], [315, 150], [235, 100]];
const OC_EDGES: [number, number][] = [[2, 3], [3, 4], [4, 5], [5, 2], ...[2, 3, 4, 5].flatMap((i) => [[0, i], [1, i]] as [number, number][])];

const CASES = {
  "sq-cis": { pos: SQ, b: [0, 1], title: "cis-[MA₂B₂] (square planar)", note: "The two B ligands are next to each other, at 90°." },
  "sq-trans": { pos: SQ, b: [0, 2], title: "trans-[MA₂B₂] (square planar)", note: "The two B ligands are opposite each other, at 180°." },
  "oc-cis": { pos: OC, b: [2, 3], title: "cis-[MA₄B₂] (octahedral)", note: "The two B ligands are on neighbouring corners, at 90°." },
  "oc-trans": { pos: OC, b: [0, 1], title: "trans-[MA₄B₂] (octahedral)", note: "The two B ligands are on opposite corners, at 180°." },
  "oc-fac": { pos: OC, b: [0, 2, 3], title: "fac-[MA₃B₃] (octahedral)", note: "The three B ligands sit on the corners of one face of the octahedron." },
  "oc-mer": { pos: OC, b: [0, 1, 2], title: "mer-[MA₃B₃] (octahedral)", note: "The three B ligands run round a meridian: two of them are opposite each other." },
} as const;
type CaseKey = keyof typeof CASES;

function Isomers() {
  const [type, setType] = useState<"sq" | "oc2" | "oc3">("sq");
  const [arr, setArr] = useState<"a" | "b">("a");
  const key: CaseKey = type === "sq" ? (arr === "a" ? "sq-cis" : "sq-trans") : type === "oc2" ? (arr === "a" ? "oc-cis" : "oc-trans") : arr === "a" ? "oc-fac" : "oc-mer";
  const c = CASES[key];
  const isOc = c.pos === OC;
  const names: [string, string] = type === "oc3" ? ["fac", "mer"] : ["cis", "trans"];
  return (
    <div className="visual">
      <Choice label="Kind of complex" options={[["sq", "[MA₂B₂] square planar"], ["oc2", "[MA₄B₂] octahedral"], ["oc3", "[MA₃B₃] octahedral"]]} value={type} onChange={(v) => { setType(v); setArr("a"); }} />
      <Choice label="Arrangement" options={[["a", names[0]], ["b", names[1]]]} value={arr} onChange={setArr} />
      <svg viewBox="0 0 400 300" role="img" aria-label={`${c.title}. ${c.note}`}>
        {isOc && OC_EDGES.map(([i, j]) => <line key={`${i}-${j}`} x1={OC[i][0]} y1={OC[i][1]} x2={OC[j][0]} y2={OC[j][1]} className="cc-edge" />)}
        {c.pos.map(([x, y], i) => <line key={`b${i}`} x1={200} y1={150} x2={x} y2={y} className="cc-bond" />)}
        <circle cx={200} cy={150} r={24} className="cc-metal" />
        <text x={200} y={160} textAnchor="middle" className="cc-letter cc-on-dark">M</text>
        {c.pos.map(([x, y], i) => {
          const isB = (c.b as readonly number[]).includes(i);
          return (
            <g key={`l${i}`}>
              <circle cx={x} cy={y} r={22} className={isB ? "cc-lig-b" : "cc-lig-a"} />
              <text x={x} y={y + 10} textAnchor="middle" className={isB ? "cc-letter cc-on-dark" : "cc-letter"}>{isB ? "B" : "A"}</text>
            </g>
          );
        })}
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>{c.title}</strong>. {c.note}
      </p>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "cf-splitting": CfSplitting,
  isomers: Isomers,
  "vapour-pressure": VapourPressure,
  osmosis: Osmosis,
  "galvanic-cell": GalvanicCellBuilder,
  "molar-conductivity": MolarConductivity,
  "conc-time": ConcTime,
  "maxwell-boltzmann": MaxwellBoltzmann,
  "transition-trends": TransitionTrends,
  "ion-magnetism": IonMagnetism,
  "substitution-mechanism": SubstitutionMechanism,
  "acidity-ladder": AcidityLadder,
  "carbonyl-tests": CarbonylTests,
  "basicity-ladder": BasicityLadder,
  "protein-levels": ProteinLevels,
  "dna-pairing": DnaPairing,
};
