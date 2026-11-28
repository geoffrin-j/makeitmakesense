import { useState } from "react";
import { Choice } from "./visuals";

/**
 * Visuals for the organic chapters (Haloalkanes to Biomolecules).
 * Class names start with "og-" and are scoped under .subject-chemistry in styles.css.
 */

/* ---------- SN1 and SN2: reactivity by substrate, and stereochemistry ---------- */

type Sub = "me" | "p" | "s" | "t";
const SUBS: Record<Sub, { name: string; formula: string; sn2: number; sn1: number }> = {
  me: { name: "methyl", formula: "CH₃Br", sn2: 100, sn1: 3 },
  p: { name: "primary", formula: "CH₃CH₂Br", sn2: 65, sn1: 6 },
  s: { name: "secondary", formula: "(CH₃)₂CHBr", sn2: 18, sn1: 30 },
  t: { name: "tertiary", formula: "(CH₃)₃CBr", sn2: 2, sn1: 100 },
};
const WORD = (v: number) => (v >= 80 ? "very fast" : v >= 40 ? "fast" : v >= 12 ? "slow" : "very slow");

function Groups({ cx, cy, dir, flat }: { cx: number; cy: number; dir: 1 | -1; flat?: boolean }) {
  // Three groups a, b, c either swept to one side (umbrella) or in a plane (carbocation).
  const pts: [number, number][] = flat ? [[0, -62], [-54, 32], [54, 32]] : [[-40 * dir, -56], [-58 * dir, 24], [-22 * dir, 50]];
  const labels = ["a", "b", "c"];
  return (
    <>
      {pts.map(([dx, dy], i) => (
        <g key={i}>
          <line x1={cx} y1={cy} x2={cx + dx} y2={cy + dy} className="og-bond" />
          <circle cx={cx + dx} cy={cy + dy} r={17} className="og-group" />
          <text x={cx + dx} y={cy + dy + 8} textAnchor="middle" className="og-small">{labels[i]}</text>
        </g>
      ))}
      <circle cx={cx} cy={cy} r={20} className="og-carbon" />
      <text x={cx} y={cy + 9} textAnchor="middle" className="og-small og-on-dark">C</text>
    </>
  );
}

export function SubstitutionMechanism() {
  const [sub, setSub] = useState<Sub>("p");
  const [mech, setMech] = useState<"sn2" | "sn1">("sn2");
  const s = SUBS[sub];
  const keys: Sub[] = ["me", "p", "s", "t"];
  const x0 = 40, bw = 130, y0 = 200, h = 150;
  return (
    <div className="visual">
      <Choice label="Alkyl bromide" options={[["me", "CH₃Br"], ["p", "1°"], ["s", "2°"], ["t", "3°"]]} value={sub} onChange={setSub} />
      <Choice label="Mechanism" options={[["sn2", "SN2"], ["sn1", "SN1"]]} value={mech} onChange={setMech} />
      <svg viewBox="0 0 560 250" role="img" aria-label={`Relative ${mech === "sn2" ? "SN2" : "SN1"} rates: ${keys.map((k) => `${SUBS[k].name} ${WORD(SUBS[k][mech])}`).join(", ")}.`}>
        <line x1={20} y1={y0} x2={545} y2={y0} className="og-axis" />
        {keys.map((k, i) => {
          const v = SUBS[k][mech];
          return (
            <g key={k}>
              <rect x={x0 + i * bw} y={y0 - (h * v) / 100} width={bw - 30} height={(h * v) / 100} className={k === sub ? "og-bar og-bar-on" : "og-bar"} />
              <text x={x0 + i * bw + (bw - 30) / 2} y={y0 + 34} textAnchor="middle" className="og-label">{["CH₃", "1°", "2°", "3°"][i]}</text>
            </g>
          );
        })}
        <text x={20} y={26} className="og-small">{mech === "sn2" ? "SN2 rate" : "SN1 rate"} (relative)</text>
      </svg>
      <svg viewBox="0 0 560 190" role="img" aria-label={mech === "sn2" ? "SN2: the nucleophile attacks from the back and the three groups flip over: inversion." : "SN1: a flat carbocation forms; the nucleophile attacks from either side, giving both configurations: racemisation."}>
        {mech === "sn2" ? (
          <>
            <text x={4} y={100} className="og-label og-nu">Nu⁻</text>
            <line x1={58} y1={92} x2={84} y2={92} className="og-arrow" />
            <Groups cx={160} cy={95} dir={1} />
            <line x1={180} y1={95} x2={230} y2={95} className="og-bond" />
            <text x={240} y={104} className="og-label">Br</text>
            <text x={300} y={104} className="og-label">→</text>
            <text x={340} y={104} className="og-label og-nu">Nu</text>
            <line x1={385} y1={95} x2={430} y2={95} className="og-bond" />
            <Groups cx={450} cy={95} dir={-1} />
          </>
        ) : (
          <>
            <Groups cx={110} cy={100} dir={1} flat />
            <text x={145} y={70} className="og-label">+</text>
            <text x={30} y={185} className="og-small">flat carbocation</text>
            <text x={240} y={80} className="og-label">→</text>
            <text x={290} y={70} className="og-small">Nu from the front: 50%</text>
            <text x={290} y={130} className="og-small">Nu from the back: 50%</text>
          </>
        )}
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>{s.formula}</strong> ({s.name}) reacts <strong>{WORD(s[mech])}</strong> by {mech === "sn2" ? "SN2" : "SN1"}.{" "}
        {mech === "sn2"
          ? "One step: the nucleophile attacks from the side opposite Br, so bulky groups slow it (CH₃ > 1° > 2° > 3°). Rate = k[RX][Nu⁻]. The groups a, b, c flip over: inversion of configuration."
          : "Two steps: Br⁻ leaves first, giving a flat carbocation, so the more stable the cation the faster (3° > 2° > 1° > CH₃). Rate = k[RX]. Attack from either face gives a racemic mixture."}
      </p>
    </div>
  );
}

/* ---------- Acidity ladder: pKa of alcohols, water, phenols and an acid ---------- */

// pKa values (298 K). REVIEW: picric acid's pKa is quoted between about 0.3 and 0.4 in different sources.
const ACIDS: { name: string; pka: number; note: string }[] = [
  { name: "Ethanol", pka: 15.9, note: "The ethyl group releases electrons (+I), destabilising ethoxide: weaker than water." },
  { name: "Water", pka: 15.7, note: "The reference point: alcohols are slightly weaker acids than water." },
  { name: "p-Cresol", pka: 10.2, note: "–CH₃ releases electrons, so phenoxide is a little less stable than in phenol." },
  { name: "Phenol", pka: 10.0, note: "Phenoxide's charge is spread over the ring by resonance: far stronger than ethanol." },
  { name: "m-Nitrophenol", pka: 8.3, note: "–NO₂ at meta withdraws electrons only by induction." },
  { name: "o-Nitrophenol", pka: 7.2, note: "–NO₂ at ortho withdraws by resonance and induction." },
  { name: "p-Nitrophenol", pka: 7.1, note: "–NO₂ at para delocalises the negative charge onto its oxygens." },
  { name: "Ethanoic acid", pka: 4.76, note: "For comparison: carboxylate ions are stabilised over two equal oxygen atoms." },
  { name: "Picric acid", pka: 0.4, note: "Three o/p –NO₂ groups: 2,4,6-trinitrophenol is a strong acid." },
];

const SORTED = [...ACIDS].sort((x, y) => x.pka - y.pka); // slider runs the same way as the scale

export function AcidityLadder() {
  const [i, setI] = useState(5);
  const a = SORTED[i];
  const x0 = 40, x1 = 540, pmax = 16;
  const X = (p: number) => x0 + ((x1 - x0) * p) / pmax;
  return (
    <div className="visual">
      <div className="v-control">
        <label htmlFor="al-c">Compound: {a.name} (pKa {a.pka})</label>
        <input id="al-c" type="range" min={0} max={SORTED.length - 1} step={1} value={i} onChange={(ev) => setI(Number(ev.target.value))} />
      </div>
      <svg viewBox="0 0 580 170" role="img" aria-label={`pKa scale from 0 to 16. ${a.name} has pKa ${a.pka}.`}>
        <defs>
          <linearGradient id="og-acid" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c62828" />
            <stop offset="1" stopColor="#1565c0" />
          </linearGradient>
        </defs>
        <rect x={x0} y={70} width={x1 - x0} height={22} rx={11} fill="url(#og-acid)" />
        {[0, 4, 8, 12, 16].map((p) => <text key={p} x={X(p)} y={124} textAnchor="middle" className="og-small">{p}</text>)}
        {ACIDS.map((c, k) => <line key={k} x1={X(c.pka)} y1={66} x2={X(c.pka)} y2={96} className="og-tickmark" />)}
        <polygon points={`${X(a.pka) - 14},30 ${X(a.pka) + 14},30 ${X(a.pka)},62`} className="og-pointer" />
        <text x={x0} y={158} className="og-small">stronger acid</text>
        <text x={x1} y={158} textAnchor="end" className="og-small">weaker acid</text>
        <text x={x1 / 2 + 20} y={22} textAnchor="middle" className="og-label">pKa</text>
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>{a.name}</strong>, pKa <strong>{a.pka}</strong>. {a.note} Lower pKa means a stronger acid.
      </p>
    </div>
  );
}

/* ---------- Test-tube tests for carbonyl compounds and acids ---------- */

type Test = "dnp" | "tollens" | "fehling" | "iodoform" | "bicarb";
const COMPOUNDS: { name: string; kind: string; pos: Test[] }[] = [
  { name: "Methanal, HCHO", kind: "aliphatic aldehyde", pos: ["dnp", "tollens", "fehling"] },
  { name: "Ethanal, CH₃CHO", kind: "aliphatic aldehyde with CH₃CO–", pos: ["dnp", "tollens", "fehling", "iodoform"] },
  { name: "Propanal, CH₃CH₂CHO", kind: "aliphatic aldehyde", pos: ["dnp", "tollens", "fehling"] },
  { name: "Benzaldehyde, C₆H₅CHO", kind: "aromatic aldehyde", pos: ["dnp", "tollens"] },
  { name: "Propanone, CH₃COCH₃", kind: "methyl ketone", pos: ["dnp", "iodoform"] },
  { name: "Pentan-3-one, C₂H₅COC₂H₅", kind: "ketone without CH₃CO–", pos: ["dnp"] },
  { name: "Acetophenone, C₆H₅COCH₃", kind: "methyl ketone", pos: ["dnp", "iodoform"] },
  { name: "Ethanol, C₂H₅OH", kind: "alcohol with CH₃CH(OH)–", pos: ["iodoform"] },
  { name: "Propan-2-ol, CH₃CH(OH)CH₃", kind: "alcohol with CH₃CH(OH)–", pos: ["iodoform"] },
  { name: "Ethanoic acid, CH₃COOH", kind: "carboxylic acid", pos: ["bicarb"] },
];
const TESTS: Record<Test, { label: string; liquid: string; yes: string; no: string; why: string }> = {
  dnp: { label: "2,4-DNP", liquid: "#f5b041", yes: "An orange-red precipitate forms.", no: "No precipitate.", why: "2,4-DNP condenses with C=O of aldehydes and ketones." },
  tollens: { label: "Tollens'", liquid: "#e8edf2", yes: "A silver mirror forms on the glass.", no: "No silver mirror.", why: "Aldehydes reduce [Ag(NH₃)₂]⁺ to silver; ketones can't be oxidised this mildly." },
  fehling: { label: "Fehling's", liquid: "#2e86de", yes: "A reddish-brown precipitate of Cu₂O forms.", no: "The solution stays deep blue.", why: "Aliphatic aldehydes reduce Cu²⁺; aromatic aldehydes and ketones don't." },
  iodoform: { label: "I₂ + NaOH", liquid: "#d4ac6e", yes: "A yellow precipitate of iodoform (CHI₃) forms.", no: "No yellow precipitate.", why: "Needs CH₃CO– (or CH₃CH(OH)–, which is oxidised to it first)." },
  bicarb: { label: "NaHCO₃", liquid: "#eef3f7", yes: "Brisk effervescence: CO₂ is released.", no: "No effervescence.", why: "Only acids stronger than carbonic acid (carboxylic acids) react." },
};

export function CarbonylTests() {
  const [c, setC] = useState(1);
  const [t, setT] = useState<Test>("tollens");
  const comp = COMPOUNDS[c], test = TESTS[t];
  const yes = comp.pos.includes(t);
  return (
    <div className="visual">
      <div className="v-control">
        <label htmlFor="ct-comp">Compound</label>
        <select id="ct-comp" value={c} onChange={(ev) => setC(Number(ev.target.value))}>
          {COMPOUNDS.map((x, i) => <option key={i} value={i}>{x.name}</option>)}
        </select>
      </div>
      <Choice label="Test" options={[["dnp", "2,4-DNP"], ["tollens", "Tollens'"], ["fehling", "Fehling's"], ["iodoform", "Iodoform"], ["bicarb", "NaHCO₃"]]} value={t} onChange={setT} />
      <svg viewBox="0 0 300 260" role="img" aria-label={`${comp.name} with ${test.label}: ${yes ? test.yes : test.no}`}>
        <path d="M110,20 L110,210 A40,40 0 0 0 190,210 L190,20" className="og-tube" />
        <path d="M112,90 L112,210 A38,38 0 0 0 188,210 L188,90 Z" fill={t === "fehling" && yes ? "#7fb3d5" : test.liquid} opacity={0.85} />
        {yes && t === "tollens" && <path d="M112,60 L112,210 A38,38 0 0 0 188,210 L188,60" className="og-mirror" />}
        {yes && (t === "dnp" || t === "fehling" || t === "iodoform") && (
          <ellipse cx={150} cy={236} rx={34} ry={12} fill={t === "dnp" ? "#d35400" : t === "fehling" ? "#a04000" : "#f4d03f"} stroke="#333" strokeWidth={1.5} />
        )}
        {yes && t === "bicarb" && [0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={125 + (k * 37) % 50} cy={200 - k * 20} r={7} className="og-bubble" />)}
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>{comp.name}</strong> ({comp.kind}) with <strong>{test.label}</strong>: <strong>{yes ? test.yes : test.no}</strong> {test.why}
      </p>
    </div>
  );
}

/* ---------- Basicity ladder: pKb of amines in water ---------- */

const BASES: { name: string; pkb: number; note: string }[] = [
  { name: "N-Ethylethanamine", pkb: 3.0, note: "Secondary: two ethyl groups push electrons onto N, and the ion is still well solvated." },
  { name: "N,N-Diethylethanamine", pkb: 3.25, note: "Tertiary: strongest +I effect, but the ion is poorly solvated and crowded." },
  { name: "N-Methylmethanamine", pkb: 3.27, note: "The strongest methylamine in water: +I effect balanced with good solvation." },
  { name: "Ethanamine", pkb: 3.29, note: "Primary: one ethyl group releases electrons; the ion is well solvated." },
  { name: "Methanamine", pkb: 3.38, note: "Stronger than ammonia: the methyl group releases electrons (+I)." },
  { name: "N,N-Dimethylmethanamine", pkb: 4.22, note: "Weakest methylamine in water: its ion has only one N–H to hydrogen bond with water." },
  { name: "Phenylmethanamine", pkb: 4.7, note: "Benzylamine: CH₂ insulates N from the ring, so it behaves like an aliphatic amine." },
  { name: "Ammonia", pkb: 4.75, note: "The reference point." },
  { name: "N,N-Dimethylaniline", pkb: 8.92, note: "Aryl amine: the lone pair is delocalised into the ring." },
  { name: "N-Methylaniline", pkb: 9.3, note: "Aryl amine: much weaker than ammonia." },
  { name: "Aniline", pkb: 9.38, note: "The lone pair is delocalised into the ring, so it is far less available for a proton." },
];

export function BasicityLadder() {
  const [i, setI] = useState(3);
  const b = BASES[i];
  const x0 = 40, x1 = 540, p0 = 2, p1 = 10;
  const X = (p: number) => x0 + ((x1 - x0) * (p - p0)) / (p1 - p0);
  return (
    <div className="visual">
      <div className="v-control">
        <label htmlFor="bl-c">Amine: {b.name} (pKb {b.pkb})</label>
        <input id="bl-c" type="range" min={0} max={BASES.length - 1} step={1} value={i} onChange={(ev) => setI(Number(ev.target.value))} />
      </div>
      <svg viewBox="0 0 580 170" role="img" aria-label={`pKb scale from 2 to 10. ${b.name} has pKb ${b.pkb}.`}>
        <defs>
          <linearGradient id="og-base" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#1565c0" />
            <stop offset="1" stopColor="#9e9e9e" />
          </linearGradient>
        </defs>
        <rect x={x0} y={70} width={x1 - x0} height={22} rx={11} fill="url(#og-base)" />
        {[2, 4, 6, 8, 10].map((p) => <text key={p} x={X(p)} y={124} textAnchor="middle" className="og-small">{p}</text>)}
        {BASES.map((c, k) => <line key={k} x1={X(c.pkb)} y1={66} x2={X(c.pkb)} y2={96} className="og-tickmark" />)}
        <polygon points={`${X(b.pkb) - 14},30 ${X(b.pkb) + 14},30 ${X(b.pkb)},62`} className="og-pointer" />
        <text x={x0} y={158} className="og-small">stronger base</text>
        <text x={x1} y={158} textAnchor="end" className="og-small">weaker base</text>
        <text x={x1 / 2 + 20} y={22} textAnchor="middle" className="og-label">pKb</text>
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>{b.name}</strong>, pKb <strong>{b.pkb}</strong>. {b.note} Lower pKb means a stronger base.
      </p>
    </div>
  );
}

/* ---------- Protein structure: four levels, and denaturation ---------- */

type Level = "primary" | "secondary" | "tertiary" | "quaternary" | "denatured";
const SEQ = ["Gly", "Ala", "Ser", "Leu", "Cys", "Val", "Lys", "Glu"];
const LEVEL_TEXT: Record<Level, string> = {
  primary: "Primary: the sequence of amino acids joined by peptide bonds (–CO–NH–).",
  secondary: "Secondary: the backbone coils into an α-helix (or lies in a β-pleated sheet), held by hydrogen bonds between C=O and N–H groups.",
  tertiary: "Tertiary: the coiled chain folds into a compact 3-D shape, held by hydrogen bonds, disulphide links, van der Waals and electrostatic forces.",
  quaternary: "Quaternary: two or more folded chains (subunits) pack together, as in haemoglobin.",
  denatured: "Denatured: heat or a pH change breaks the hydrogen bonds; the helix uncoils and the fold is lost, but the sequence (primary structure) stays the same.",
};

export function ProteinLevels() {
  const [lv, setLv] = useState<Level>("primary");
  const beads = (pts: [number, number][], tone = "") => (
    <>
      {pts.slice(1).map(([x, y], i) => <line key={`l${i}`} x1={pts[i][0]} y1={pts[i][1]} x2={x} y2={y} className="og-bond" />)}
      {pts.map(([x, y], i) => <circle key={`c${i}`} cx={x} cy={y} r={16} className={`og-bead ${tone}`} />)}
    </>
  );
  const straight: [number, number][] = SEQ.map((_, i) => [50 + i * 66, 120]);
  const helix: [number, number][] = SEQ.map((_, i) => [70 + i * 58, 120 + 40 * Math.sin(i * 1.6)]);
  const fold: [number, number][] = [[200, 70], [250, 60], [290, 95], [270, 140], [225, 160], [180, 140], [170, 100], [215, 110]];
  const fold2: [number, number][] = fold.map(([x, y]) => [x + 170, y + 10]);
  const loose: [number, number][] = SEQ.map((_, i) => [50 + i * 66, 120 + (i % 2 ? 34 : -20) + (i % 3) * 8]);
  return (
    <div className="visual">
      <Choice label="Level" options={[["primary", "Primary"], ["secondary", "Secondary"], ["tertiary", "Tertiary"], ["quaternary", "Quaternary"], ["denatured", "Denature"]]} value={lv} onChange={setLv} />
      <svg viewBox="0 0 560 230" role="img" aria-label={LEVEL_TEXT[lv]}>
        {lv === "primary" && (
          <>
            {beads(straight)}
            {SEQ.map((s, i) => <text key={s + i} x={straight[i][0]} y={170} textAnchor="middle" className="og-small">{s}</text>)}
          </>
        )}
        {lv === "secondary" && (
          <>
            {beads(helix)}
            {[0, 2, 4].map((i) => <line key={i} x1={helix[i][0]} y1={helix[i][1]} x2={helix[i + 3][0]} y2={helix[i + 3][1]} className="og-hbond" />)}
          </>
        )}
        {lv === "tertiary" && beads(fold)}
        {lv === "quaternary" && (
          <>
            {beads(fold.map(([x, y]) => [x - 60, y + 10] as [number, number]))}
            {beads(fold2, "og-bead-b")}
          </>
        )}
        {lv === "denatured" && beads(loose)}
      </svg>
      <p className="v-readout" aria-live="polite">{LEVEL_TEXT[lv]}</p>
    </div>
  );
}

/* ---------- DNA base pairing ---------- */

const PAIR: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };

export function DnaPairing() {
  const [strand, setStrand] = useState("ATGCCGTA");
  const [kind, setKind] = useState<"dna" | "rna">("dna");
  const add = (b: string) => setStrand((s) => (s.length >= 10 ? s : s + b));
  const comp = strand.split("").map((b) => (kind === "rna" && PAIR[b] === "T" ? "U" : PAIR[b]));
  const at = strand.split("").filter((b) => b === "A" || b === "T").length;
  const gc = strand.length - at;
  const w = 48;
  return (
    <div className="visual">
      <Choice label="Partner strand" options={[["dna", "DNA partner"], ["rna", "RNA copy"]]} value={kind} onChange={setKind} />
      <div className="sf-samples" role="group" aria-label="Add a base">
        {["A", "T", "G", "C"].map((b) => (
          <button key={b} type="button" className="sf-sample" onClick={() => add(b)}>+ {b}</button>
        ))}
        <button type="button" className="sf-sample" onClick={() => setStrand((s) => s.slice(0, -1))}>Undo</button>
      </div>
      <svg viewBox={`0 0 ${Math.max(strand.length, 1) * w + 40} 190`} role="img" aria-label={`Strand ${strand}; ${kind === "rna" ? "RNA" : "DNA"} partner ${comp.join("")}.`}>
        <line x1={20} y1={30} x2={strand.length * w + 20} y2={30} className="og-backbone" />
        <line x1={20} y1={160} x2={strand.length * w + 20} y2={160} className="og-backbone" />
        {strand.split("").map((b, i) => (
          <g key={i}>
            <line x1={20 + i * w + w / 2} y1={66} x2={20 + i * w + w / 2} y2={124} className="og-hbond" />
            <text x={20 + i * w + w / 2} y={62} textAnchor="middle" className={`og-label og-base-${b}`}>{b}</text>
            <text x={20 + i * w + w / 2} y={150} textAnchor="middle" className={`og-label og-base-${comp[i]}`}>{comp[i]}</text>
          </g>
        ))}
      </svg>
      <p className="v-readout" aria-live="polite">
        Strand <strong>{strand || "(empty)"}</strong> pairs with <strong>{comp.join("") || "(empty)"}</strong>. {at} A–T and {gc} G–C pair{gc === 1 ? "" : "s"}.{" "}
        {kind === "rna" ? "In RNA, uracil (U) takes the place of thymine, so A pairs with U." : "In DNA, A always pairs with T and G with C, so the strands are complementary."}
      </p>
    </div>
  );
}
