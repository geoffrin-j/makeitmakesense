import { useId, useMemo, useState, type ComponentType, type ReactNode } from "react";

/**
 * Visuals referenced by name from content files ({ type: "visual", visual: "pv-work" }).
 * To add one: build a component here and register it in `visuals`.
 * Colours come from CSS classes in styles.css so both themes work.
 */

/* ---------- Open, closed and isolated systems ---------- */

function SystemTypes() {
  const panel = (x: number, label: string, sub: string, kind: "open" | "closed" | "isolated") => (
    <g transform={`translate(${x} 0)`}>
      {kind === "isolated" ? (
        <>
          <rect x="45" y="70" width="110" height="140" rx="22" className="v-vessel" />
          <rect x="57" y="82" width="86" height="116" rx="14" className="v-vessel-inner" />
          <rect x="70" y="56" width="60" height="18" rx="6" className="v-lid" />
          <rect x="62" y="140" width="76" height="52" rx="8" className="v-liquid" />
        </>
      ) : (
        <>
          <path d="M60 70 V200 a10 10 0 0 0 10 10 H130 a10 10 0 0 0 10 -10 V70" className="v-vessel" />
          {kind === "closed" && <rect x="54" y="60" width="92" height="14" rx="5" className="v-lid" />}
          <rect x="62" y="140" width="76" height="68" rx="8" className="v-liquid" />
        </>
      )}
      {kind !== "isolated" && (
        <>
          <path d="M20 150 h24 M36 143 l8 7 -8 7" className="v-arrow-heat" />
          <path d="M180 150 h-24 M164 143 l-8 7 8 7" className="v-arrow-heat" />
        </>
      )}
      {kind === "open" && (
        <>
          <path d="M85 112 q-8 -18 0 -36 M85 76 l-6 8 M85 76 l6 8" className="v-arrow-matter" />
          <path d="M115 112 q8 -18 0 -36 M115 76 l-6 8 M115 76 l6 8" className="v-arrow-matter" />
        </>
      )}
      <text x="100" y="245" textAnchor="middle" className="v-title">{label}</text>
      <text x="100" y="270" textAnchor="middle" className="v-label">{sub}</text>
    </g>
  );
  return (
    <div className="visual">
      <svg
        viewBox="0 0 600 290"
        role="img"
        aria-label="Three containers. Open beaker: matter and energy both cross the boundary. Stoppered flask: only energy crosses. Insulated flask: neither crosses."
      >
        {panel(0, "Open", "matter + energy", "open")}
        {panel(200, "Closed", "energy only", "closed")}
        {panel(400, "Isolated", "neither", "isolated")}
      </svg>
      <p className="v-legend">
        <span className="v-legend-item">
          <span className="v-key v-key-heat" /> energy (heat)
        </span>
        <span className="v-legend-item">
          <span className="v-key v-key-matter" /> matter (vapour escaping)
        </span>
      </p>
    </div>
  );
}

/* ---------- p–V work: reversible vs one-step expansion ---------- */

// 1 mol of ideal gas at 300 K expanding isothermally from 10 L. p in bar, V in L.
const NRT = 0.083145 * 300; // L bar
const V1 = 10;

function PvWork() {
  const id = useId();
  const [v2, setV2] = useState(25);
  const x0 = 90, y0 = 250, sx = 11, sy = 80; // px per L, px per bar
  const X = (v: number) => x0 + (v - 5) * sx;
  const Y = (p: number) => y0 - p * sy;

  const { curve, area, rect, wRev, wIrr } = useMemo(() => {
    const pts: string[] = [];
    for (let v = 6; v <= 45; v += 0.5) pts.push(`${X(v).toFixed(1)},${Y(NRT / v).toFixed(1)}`);
    const under: string[] = [`${X(V1)},${Y(0)}`];
    for (let v = V1; v <= v2 + 1e-9; v += 0.25) under.push(`${X(v).toFixed(1)},${Y(NRT / v).toFixed(1)}`);
    under.push(`${X(v2)},${Y(0)}`);
    const p2 = NRT / v2;
    return {
      curve: pts.join(" "),
      area: under.join(" "),
      rect: { x: X(V1), y: Y(p2), w: X(v2) - X(V1), h: Y(0) - Y(p2) },
      // 1 L bar = 100 J
      wRev: -NRT * Math.log(v2 / V1) * 100,
      wIrr: -p2 * (v2 - V1) * 100,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v2]);

  return (
    <div className="visual">
      <svg viewBox="0 0 600 320" role="img" aria-label={`Pressure–volume graph for 1 mol of gas at 300 K expanding from 10 L to ${v2} L. Reversible work ${Math.round(wRev)} J; one-step work ${Math.round(wIrr)} J.`}>
        <polygon points={area} className="v-area" />
        <rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} className="v-rect" />
        <polyline points={curve} className="v-curve" />
        <line x1={x0} y1={y0} x2={X(45)} y2={y0} className="v-axis" />
        <line x1={x0} y1={y0} x2={x0} y2={Y(2.7)} className="v-axis" />
        <circle cx={X(V1)} cy={Y(NRT / V1)} r="5" className="v-dot" />
        <circle cx={X(v2)} cy={Y(NRT / v2)} r="5" className="v-dot" />
        {[10, 20, 30, 40].map((v) => (
          <text key={v} x={X(v)} y={y0 + 24} textAnchor="middle" className="v-label">{v}</text>
        ))}
        {[1, 2].map((p) => (
          <text key={p} x={x0 - 10} y={Y(p) + 7} textAnchor="end" className="v-label">{p}</text>
        ))}
        <text x={(x0 + X(45)) / 2} y={y0 + 56} textAnchor="middle" className="v-label">volume, V / L</text>
        <text x={x0 - 10} y={Y(2.7) + 6} textAnchor="end" className="v-label">p / bar</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Final volume: {v2} L</label>
        <input id={id} type="range" min={12} max={40} step={1} value={v2} onChange={(e) => setV2(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Reversible (shaded area): w = {Math.round(wRev)} J. One step against the final pressure (outlined box): w ={" "}
        {Math.round(wIrr)} J.
      </p>
    </div>
  );
}

/* ---------- ΔG = ΔH − TΔS against temperature ---------- */

function GibbsTemperature() {
  const hId = useId();
  const sId = useId();
  // Start with CaCO3 → CaO + CO2: ΔH = +178 kJ, ΔS = +161 J/K.
  const [dH, setDH] = useState(178);
  const [dS, setDS] = useState(161);
  const tMax = 1500;
  const g = (t: number) => dH - (t * dS) / 1000; // kJ
  const lo = Math.min(-50, g(0), g(tMax));
  const hi = Math.max(50, g(0), g(tMax));
  const x0 = 70, x1 = 570, yTop = 20, yBot = 250;
  const X = (t: number) => x0 + (t / tMax) * (x1 - x0);
  const Y = (v: number) => yTop + ((hi - v) / (hi - lo)) * (yBot - yTop);
  const tCross = dS !== 0 ? (dH * 1000) / dS : NaN;

  let verdict: string;
  const tRound = Math.round(tCross / 10) * 10;
  if (dH < 0 && dS >= 0) verdict = "Spontaneous at every temperature.";
  else if (dH > 0 && dS <= 0) verdict = "Never spontaneous, at any temperature.";
  else if (dH <= 0 && dS < 0) verdict = `Spontaneous only below about ${tRound} K.`;
  else verdict = `Spontaneous only above about ${tRound} K.`;

  const showCross = Number.isFinite(tCross) && tCross > 0 && tCross < tMax;

  return (
    <div className="visual">
      <svg viewBox="0 0 600 290" role="img" aria-label={`Graph of ΔG against temperature for ΔH = ${dH} kJ and ΔS = ${dS} J/K. ${verdict}`}>
        <rect x={x0} y={Y(0)} width={x1 - x0} height={yBot - Y(0)} className="v-good-zone" />
        <line x1={x0} y1={Y(0)} x2={x1} y2={Y(0)} className="v-axis" />
        <line x1={x0} y1={yTop} x2={x0} y2={yBot} className="v-axis" />
        <line x1={X(0)} y1={Y(g(0))} x2={X(tMax)} y2={Y(g(tMax))} className="v-curve" />
        {showCross && <circle cx={X(tCross)} cy={Y(0)} r="6" className="v-dot" />}
        <text x={x1 - 6} y={yBot - 10} textAnchor="end" className="v-label">ΔG &lt; 0: spontaneous</text>
        <text x={x1 - 6} y={Y(0) - 10} textAnchor="end" className="v-label">ΔG = 0</text>
        {[0, 500, 1000, 1500].map((t) => (
          <text key={t} x={X(t)} y={yBot + 26} textAnchor="middle" className="v-label">{t}</text>
        ))}
        <text x={x0 - 10} y={yTop + 16} textAnchor="end" className="v-label">ΔG</text>
      </svg>
      <div className="v-control">
        <label htmlFor={hId}>ΔH = {dH > 0 ? "+" : ""}{dH} kJ mol⁻¹</label>
        <input id={hId} type="range" min={-200} max={200} step={2} value={dH} onChange={(e) => setDH(Number(e.target.value))} />
      </div>
      <div className="v-control">
        <label htmlFor={sId}>ΔS = {dS > 0 ? "+" : ""}{dS} J K⁻¹ mol⁻¹</label>
        <input id={sId} type="range" min={-300} max={300} step={1} value={dS} onChange={(e) => setDS(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Temperature runs from 0 to 1500 K along the bottom. {verdict}
      </p>
    </div>
  );
}

/* ---------- Born–Haber cycle for NaCl ---------- */

function BornHaber() {
  const top = 725.4, bottom = -411.2;
  const yTop = 50, yBot = 570;
  const Y = (h: number) => yTop + ((top - h) / (top - bottom)) * (yBot - yTop);
  const arrow = (x: number, from: number, to: number, cls: string) => {
    const y1 = Y(from), y2 = Y(to);
    const dir = y2 > y1 ? 1 : -1;
    return (
      <g className={cls}>
        <line x1={x} y1={y1} x2={x} y2={y2 - dir * 4} />
        <path d={`M${x - 6} ${y2 - dir * 12} L${x} ${y2 - dir * 2} L${x + 6} ${y2 - dir * 12}`} />
      </g>
    );
  };
  const level = (h: number, x1: number, x2: number, label: string, lx: number, extra = "") => (
    <g>
      <line x1={x1} y1={Y(h)} x2={x2} y2={Y(h)} className={`v-level ${extra}`} />
      <text x={lx} y={Y(h) - 8} className="v-label">{label}</text>
    </g>
  );
  const mid = (a: number, b: number) => (Y(a) + Y(b)) / 2 + 6;
  return (
    <div className="visual">
      <svg
        viewBox="0 0 600 600"
        role="img"
        aria-label="Born–Haber cycle for sodium chloride. Steps up: sublimation of sodium plus 108.4, half the Cl–Cl bond plus 121, ionisation of sodium plus 496; then electron gain by chlorine minus 348.6. Forming the lattice releases 788. The overall enthalpy of formation is minus 411.2 kJ per mol."
      >
        {level(725.4, 40, 570, "Na⁺(g) + e⁻ + Cl(g)", 44)}
        {level(376.8, 300, 570, "Na⁺(g) + Cl⁻(g)", 304)}
        {level(229.4, 40, 300, "Na(g) + Cl(g)", 44)}
        {level(108.4, 40, 300, "Na(g) + ½Cl₂(g)", 44)}
        {level(0, 40, 300, "Na(s) + ½Cl₂(g)", 44)}
        {level(-411.2, 40, 570, "NaCl(s)", 304)}

        {arrow(250, 0, 108.4, "v-up")}
        {arrow(250, 108.4, 229.4, "v-up")}
        {arrow(250, 229.4, 725.4, "v-up")}
        <text x={262} y={mid(0, 108.4)} className="v-label v-small">+108.4</text>
        <text x={262} y={mid(108.4, 229.4)} className="v-label v-small">+121</text>
        <text x={262} y={mid(229.4, 725.4)} className="v-label v-small">+496</text>

        {arrow(540, 725.4, 376.8, "v-down")}
        <text x={530} y={mid(725.4, 376.8)} textAnchor="end" className="v-label v-small">−348.6</text>

        {arrow(480, 376.8, -411.2, "v-down v-strong")}
        <text x={470} y={mid(376.8, -411.2) - 10} textAnchor="end" className="v-label v-label-strong">−788</text>
        <text x={470} y={mid(376.8, -411.2) + 16} textAnchor="end" className="v-label v-small">lattice</text>

        {arrow(80, 0, -411.2, "v-down v-dashed")}
        <text x={94} y={mid(0, -411.2)} className="v-label v-small">ΔfH = −411.2</text>
      </svg>
      <p className="v-readout">All values in kJ mol⁻¹. Lattice enthalpy (to break the lattice) = +788 kJ mol⁻¹.</p>
    </div>
  );
}

/* ---------- VSEPR shapes ---------- */

type Vec = [number, number, number];
const T = Math.sqrt(8 / 9);
const DOMAINS: Record<number, Vec[]> = {
  2: [[1, 0, 0], [-1, 0, 0]],
  3: [[0, 1, 0], [-0.866, -0.5, 0], [0.866, -0.5, 0]],
  4: [[0, 1, 0], [T, -1 / 3, 0], [-T / 2, -1 / 3, T * 0.866], [-T / 2, -1 / 3, -T * 0.866]],
  // Trigonal bipyramid: two axial, then three equatorial.
  5: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866]],
  6: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]],
};

interface Shape {
  formula: string;
  bp: number;
  lp: number;
  /** Indices into DOMAINS[bp + lp] taken by lone pairs. */
  lpSlots: number[];
  name: string;
  angle: string;
}

const SHAPES: Shape[] = [
  { formula: "BeCl₂", bp: 2, lp: 0, lpSlots: [], name: "linear", angle: "180°" },
  { formula: "BF₃", bp: 3, lp: 0, lpSlots: [], name: "trigonal planar", angle: "120°" },
  { formula: "SO₂", bp: 2, lp: 1, lpSlots: [0], name: "bent", angle: "less than 120°" },
  { formula: "CH₄", bp: 4, lp: 0, lpSlots: [], name: "tetrahedral", angle: "109.5°" },
  { formula: "NH₃", bp: 3, lp: 1, lpSlots: [0], name: "trigonal pyramidal", angle: "107°" },
  { formula: "H₂O", bp: 2, lp: 2, lpSlots: [0, 1], name: "bent", angle: "104.5°" },
  { formula: "PCl₅", bp: 5, lp: 0, lpSlots: [], name: "trigonal bipyramidal", angle: "120° and 90°" },
  { formula: "SF₄", bp: 4, lp: 1, lpSlots: [2], name: "see-saw", angle: "less than 120° and 90°" },
  { formula: "ClF₃", bp: 3, lp: 2, lpSlots: [3, 4], name: "T-shaped", angle: "less than 90°" },
  { formula: "SF₆", bp: 6, lp: 0, lpSlots: [], name: "octahedral", angle: "90°" },
  { formula: "BrF₅", bp: 5, lp: 1, lpSlots: [0], name: "square pyramidal", angle: "less than 90°" },
  { formula: "XeF₄", bp: 4, lp: 2, lpSlots: [0, 1], name: "square planar", angle: "90°" },
];

function VseprShapes() {
  const rotId = useId();
  const [pick, setPick] = useState(4);
  const [turn, setTurn] = useState(30);
  const shape = SHAPES[pick];
  const cx = 300, cy = 170, R = 128;

  const items = useMemo(() => {
    const a = (turn * Math.PI) / 180, tilt = (18 * Math.PI) / 180;
    return DOMAINS[shape.bp + shape.lp]
      .map((v, i) => {
        // Turn about the vertical axis, then tilt towards the viewer.
        const x1 = v[0] * Math.cos(a) + v[2] * Math.sin(a);
        const z1 = -v[0] * Math.sin(a) + v[2] * Math.cos(a);
        const y2 = v[1] * Math.cos(tilt) - z1 * Math.sin(tilt);
        const z2 = v[1] * Math.sin(tilt) + z1 * Math.cos(tilt);
        return { x: x1, y: y2, z: z2, lone: shape.lpSlots.includes(i) };
      })
      .sort((p, q) => p.z - q.z);
  }, [shape, turn]);

  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Choose a molecule">
        {SHAPES.map((s, i) => (
          <button key={s.formula} type="button" className={i === pick ? "is-on" : ""} aria-pressed={i === pick} onClick={() => setPick(i)}>
            {s.formula}
          </button>
        ))}
      </div>
      <svg viewBox="135 15 330 310" role="img" aria-label={`${shape.formula}: ${shape.bp} bond pairs and ${shape.lp} lone pairs around the central atom. Shape ${shape.name}, bond angle ${shape.angle}.`}>
        {items.map((p, i) => {
          const x = cx + p.x * R, y = cy - p.y * R;
          const depth = 0.55 + 0.45 * ((p.z + 1) / 2);
          if (p.lone) {
            const ang = (Math.atan2(-p.y, p.x) * 180) / Math.PI;
            const lx = cx + p.x * R * 0.62, ly = cy - p.y * R * 0.62;
            return (
              <g key={i} opacity={depth}>
                <ellipse cx={lx} cy={ly} rx={38} ry={20} transform={`rotate(${ang} ${lx} ${ly})`} className="v-lp" />
                <circle cx={lx - 6 * Math.sin((ang * Math.PI) / 180)} cy={ly + 6 * Math.cos((ang * Math.PI) / 180)} r="4" className="v-lp-dot" />
                <circle cx={lx + 6 * Math.sin((ang * Math.PI) / 180)} cy={ly - 6 * Math.cos((ang * Math.PI) / 180)} r="4" className="v-lp-dot" />
              </g>
            );
          }
          return (
            <g key={i} opacity={depth}>
              <line x1={cx} y1={cy} x2={x} y2={y} className="v-bond" />
              <circle cx={x} cy={y} r={15 + 4 * depth} className="v-atom" />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="24" className="v-atom-center" />
      </svg>
      <div className="v-control">
        <label htmlFor={rotId}>Turn the molecule</label>
        <input id={rotId} type="range" min={0} max={360} value={turn} onChange={(e) => setTurn(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        <strong>{shape.formula}</strong>: {shape.bp} bond pairs, {shape.lp} lone pair{shape.lp === 1 ? "" : "s"}. Shape: {shape.name}. Bond angle: {shape.angle}.
      </p>
    </div>
  );
}

/* ---------- H2: energy against internuclear distance ---------- */

const DE = 435.8; // kJ/mol
const RE = 74; // pm
const MORSE_A = 0.0194; // per pm
const morse = (r: number) => DE * ((1 - Math.exp(-MORSE_A * (r - RE))) ** 2 - 1);

function H2Curve() {
  const id = useId();
  const [r, setR] = useState(200);
  const x0 = 70, x1 = 570, yTop = 150, yBot = 330;
  const rMin = 40, rMax = 300, eMin = -520, eMax = 200;
  const X = (v: number) => x0 + ((v - rMin) / (rMax - rMin)) * (x1 - x0);
  const Y = (e: number) => yTop + ((eMax - Math.min(e, eMax)) / (eMax - eMin)) * (yBot - yTop);
  const pts: string[] = [];
  for (let v = 45; v <= rMax; v += 2) pts.push(`${X(v).toFixed(1)},${Y(morse(v)).toFixed(1)}`);
  const e = morse(r);
  const state =
    r > 220 ? "Far apart: almost no interaction." : r > 90 ? "Attraction between each nucleus and the other atom's electron lowers the energy." : r >= 64 ? "Lowest energy: this is the H–H bond, 74 pm long." : "Too close: the nuclei repel and the energy shoots up.";
  // Atoms drawn in the top strip, with 1s clouds that overlap as they approach.
  const scale = 0.9, mid = 300, half = (r * scale) / 2;
  return (
    <div className="visual">
      <svg viewBox="0 10 600 370" role="img" aria-label={`Two hydrogen atoms ${r} pm apart. Potential energy ${Math.round(e)} kJ per mol. ${state}`}>
        <circle cx={mid - half} cy={70} r={48} className="v-cloud" />
        <circle cx={mid + half} cy={70} r={48} className="v-cloud" />
        <circle cx={mid - half} cy={70} r={7} className="v-atom-center" />
        <circle cx={mid + half} cy={70} r={7} className="v-atom-center" />
        <line x1={x0} y1={Y(0)} x2={x1} y2={Y(0)} className="v-axis" />
        <line x1={x0} y1={yTop} x2={x0} y2={yBot} className="v-axis" />
        <polyline points={pts.join(" ")} className="v-curve" />
        <circle cx={X(r)} cy={Y(e)} r="7" className="v-dot" />
        <line x1={X(RE)} y1={Y(-DE)} x2={X(RE)} y2={yBot} className="v-guide" />
        <text x={X(RE)} y={yBot + 22} textAnchor="middle" className="v-label v-small">74 pm</text>
        <text x={x1} y={Y(0) - 8} textAnchor="end" className="v-label v-small">0 (atoms far apart)</text>
        <text x={x0 - 8} y={Y(-DE) + 6} textAnchor="end" className="v-label v-small">−436</text>
        <text x={x0 - 8} y={yTop + 14} textAnchor="end" className="v-label v-small">E</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Distance between the nuclei: {r} pm</label>
        <input id={id} type="range" min={50} max={290} step={2} value={r} onChange={(ev) => setR(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Energy: {e > 0 ? "+" : ""}{Math.round(e)} kJ mol⁻¹. {state}
      </p>
    </div>
  );
}

/* ---------- Molecular orbital diagram ---------- */

type Level = { name: string; anti: boolean; deg: 1 | 2 };
const LOW: Level[] = [
  { name: "σ1s", anti: false, deg: 1 },
  { name: "σ*1s", anti: true, deg: 1 },
  { name: "σ2s", anti: false, deg: 1 },
  { name: "σ*2s", anti: true, deg: 1 },
];
const PI_FIRST: Level[] = [
  { name: "π2p", anti: false, deg: 2 },
  { name: "σ2p", anti: false, deg: 1 },
  { name: "π*2p", anti: true, deg: 2 },
  { name: "σ*2p", anti: true, deg: 1 },
];
const SIGMA_FIRST: Level[] = [PI_FIRST[1], PI_FIRST[0], PI_FIRST[2], PI_FIRST[3]];

const MOLECULES = [
  { label: "H₂", e: 2 },
  { label: "He₂", e: 4 },
  { label: "Li₂", e: 6 },
  { label: "B₂", e: 10 },
  { label: "C₂", e: 12 },
  { label: "N₂", e: 14 },
  { label: "O₂", e: 16 },
  { label: "F₂", e: 18 },
  { label: "Ne₂", e: 20 },
];

function fill(levels: Level[], electrons: number) {
  let left = electrons;
  return levels.map((lv) => {
    const n = Math.min(left, 2 * lv.deg);
    left -= n;
    // Hund's rule: spread over degenerate orbitals before pairing.
    const boxes = Array.from({ length: lv.deg }, (_, k) => (n >= lv.deg + k + 1 ? 2 : n > k ? 1 : 0));
    return { ...lv, n, boxes };
  });
}

function MoDiagram() {
  const [pick, setPick] = useState(6);
  const mol = MOLECULES[pick];
  const order = mol.e > 14 ? SIGMA_FIRST : PI_FIRST;
  const levels = fill([...LOW, ...order], mol.e);
  const nb = levels.filter((l) => !l.anti).reduce((a, l) => a + l.n, 0);
  const na = levels.filter((l) => l.anti).reduce((a, l) => a + l.n, 0);
  const bo = (nb - na) / 2;
  const unpaired = levels.reduce((a, l) => a + l.boxes.filter((b) => b === 1).length, 0);
  const config = levels.filter((l) => l.n > 0).map((l) => `(${l.name})${l.n > 1 ? superscript(l.n) : "¹"}`).join(" ");
  const y = (i: number) => 330 - i * 38;
  const arrow = (x: number, yy: number, up: boolean) =>
    up ? `M${x} ${yy + 12} L${x} ${yy - 12} M${x - 5} ${yy - 6} L${x} ${yy - 12} L${x + 5} ${yy - 6}` : `M${x} ${yy - 12} L${x} ${yy + 12} M${x - 5} ${yy + 6} L${x} ${yy + 12} L${x + 5} ${yy + 6}`;

  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Choose a molecule">
        {MOLECULES.map((m, i) => (
          <button key={m.label} type="button" className={i === pick ? "is-on" : ""} aria-pressed={i === pick} onClick={() => setPick(i)}>
            {m.label}
          </button>
        ))}
      </div>
      <svg viewBox="70 0 490 360" role="img" aria-label={`Molecular orbital diagram for ${mol.label}. Bond order ${bo}. ${unpaired > 0 ? "Paramagnetic" : "Diamagnetic"}.`}>
        {levels.map((lv, i) => {
          const widths = lv.deg === 2 ? [250, 350] : [300];
          return (
            <g key={lv.name}>
              <text x={150} y={y(i) + 7} textAnchor="end" className={`v-label ${lv.anti ? "" : "v-label-strong"}`}>{lv.name}</text>
              {widths.map((cx, k) => (
                <g key={k}>
                  <line x1={cx - 36} y1={y(i)} x2={cx + 36} y2={y(i)} className={lv.anti ? "v-level v-dashed" : "v-level"} />
                  {lv.boxes[k] >= 1 && <path d={arrow(cx - 9, y(i) - 14, true)} className="v-electron" />}
                  {lv.boxes[k] === 2 && <path d={arrow(cx + 9, y(i) - 14, false)} className="v-electron" />}
                </g>
              ))}
              <text x={440} y={y(i) + 7} className="v-label v-small">{lv.anti ? "antibonding" : "bonding"}</text>
            </g>
          );
        })}
      </svg>
      <p className="v-readout" aria-live="polite">
        {mol.label} ({mol.e} electrons): {config}. Bonding {nb}, antibonding {na}. Bond order = ½({nb} − {na}) = {bo}.{" "}
        {bo <= 0 ? "Bond order 0: the molecule does not exist." : unpaired > 0 ? `${unpaired} unpaired electrons: paramagnetic.` : "All electrons paired: diamagnetic."}
      </p>
      <p className="v-note">
        {mol.e > 14
          ? "From O₂ onwards, σ2p lies below π2p."
          : "Up to N₂, π2p lies below σ2p (s–p mixing)."}
      </p>
    </div>
  );
}

/** 2.12e-18 → "2.12 × 10⁻¹⁸" */
function sci(x: number) {
  const exp = Math.floor(Math.log10(Math.abs(x)));
  const mant = (x / 10 ** exp).toFixed(2);
  const sup = String(exp).replace("-", "⁻").split("").map((ch) => (ch === "⁻" ? ch : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(ch)])).join("");
  return `${mant} × 10${sup}`;
}

function superscript(n: number) {
  return String(n)
    .split("")
    .map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)])
    .join("");
}

/* ---------- Periodic trends explorer ---------- */

type Series = { label: string; items: [string, number][]; note?: string };
type Property = { key: string; label: string; unit: string; series: Series[] };

// Values from NCERT Tables 3.6–3.8; first ionisation enthalpies from standard data tables.
const TRENDS: Property[] = [
  {
    key: "radius",
    label: "Atomic radius",
    unit: "pm",
    series: [
      { label: "Period 2", items: [["Li", 152], ["Be", 111], ["B", 88], ["C", 77], ["N", 74], ["O", 66], ["F", 64]], note: "Decreases across a period: effective nuclear charge rises." },
      { label: "Period 3", items: [["Na", 186], ["Mg", 160], ["Al", 143], ["Si", 117], ["P", 110], ["S", 104], ["Cl", 99]], note: "Decreases across a period." },
      { label: "Group 1", items: [["Li", 152], ["Na", 186], ["K", 231], ["Rb", 244], ["Cs", 262]], note: "Increases down a group: a new shell is added each time." },
      { label: "Group 17", items: [["F", 64], ["Cl", 99], ["Br", 114], ["I", 133], ["At", 140]], note: "Increases down a group." },
    ],
  },
  {
    key: "ie",
    label: "Ionisation enthalpy",
    unit: "kJ mol⁻¹",
    series: [
      { label: "Period 2", items: [["Li", 520], ["Be", 899], ["B", 801], ["C", 1086], ["N", 1402], ["O", 1314], ["F", 1681], ["Ne", 2081]], note: "Rises across the period, with dips at B (2p electron) and O (paired 2p electron)." },
      { label: "Period 3", items: [["Na", 496], ["Mg", 738], ["Al", 578], ["Si", 787], ["P", 1012], ["S", 1000], ["Cl", 1251], ["Ar", 1521]], note: "Same pattern: dips at Al and S." },
      { label: "Group 1", items: [["Li", 520], ["Na", 496], ["K", 419], ["Rb", 403], ["Cs", 376]], note: "Falls down a group: the outer electron is farther away and more shielded." },
      { label: "Group 17", items: [["F", 1681], ["Cl", 1251], ["Br", 1140], ["I", 1008]], note: "Falls down a group." },
    ],
  },
  {
    key: "eg",
    label: "Electron gain enthalpy",
    unit: "kJ mol⁻¹",
    series: [
      { label: "Group 17", items: [["F", -328], ["Cl", -349], ["Br", -325], ["I", -295], ["At", -270]], note: "Cl is the most negative, not F: F's small 2p shell is crowded, so the added electron is repelled." },
      { label: "Group 16", items: [["O", -141], ["S", -200], ["Se", -195], ["Te", -190], ["Po", -174]], note: "Same pattern: S more negative than O." },
      { label: "Group 1", items: [["H", -73], ["Li", -60], ["Na", -53], ["K", -48], ["Rb", -47], ["Cs", -46]], note: "Becomes less negative down the group." },
      { label: "Group 18", items: [["He", 48], ["Ne", 116], ["Ar", 96], ["Kr", 96], ["Xe", 77], ["Rn", 68]], note: "Positive: the electron would have to enter a new, higher shell." },
    ],
  },
  {
    key: "en",
    label: "Electronegativity",
    unit: "Pauling",
    series: [
      { label: "Period 2", items: [["Li", 1.0], ["Be", 1.5], ["B", 2.0], ["C", 2.5], ["N", 3.0], ["O", 3.5], ["F", 4.0]], note: "Increases across a period; fluorine is the highest (4.0)." },
      { label: "Period 3", items: [["Na", 0.9], ["Mg", 1.2], ["Al", 1.5], ["Si", 1.8], ["P", 2.1], ["S", 2.5], ["Cl", 3.0]], note: "Increases across a period." },
      { label: "Group 1", items: [["Li", 1.0], ["Na", 0.9], ["K", 0.8], ["Rb", 0.8], ["Cs", 0.7]], note: "Decreases down a group." },
      { label: "Group 17", items: [["F", 4.0], ["Cl", 3.0], ["Br", 2.8], ["I", 2.5], ["At", 2.2]], note: "Decreases down a group." },
    ],
  },
];

const DIPS = new Set(["B", "O", "Al", "S"]);

function TrendsExplorer({ start }: { start: string }) {
  const [prop, setProp] = useState(() => Math.max(0, TRENDS.findIndex((t) => t.key === start)));
  const [ser, setSer] = useState(0);
  const P = TRENDS[prop];
  const S = P.series[Math.min(ser, P.series.length - 1)];
  const vals = S.items.map((i) => i[1]);
  const hasNeg = vals.some((v) => v < 0);
  const maxAbs = Math.max(...vals.map(Math.abs));
  const w = 520 / S.items.length;
  const baseY = hasNeg && !vals.some((v) => v > 0) ? 40 : 250;
  const H = 190;
  const fmt = (v: number) => (P.key === "en" ? v.toFixed(1) : String(v));
  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Property">
        {TRENDS.map((t, i) => (
          <button key={t.key} type="button" className={i === prop ? "is-on" : ""} aria-pressed={i === prop} onClick={() => { setProp(i); setSer(0); }}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="v-picker v-picker-quiet" role="group" aria-label="Series">
        {P.series.map((sr, i) => (
          <button key={sr.label} type="button" className={sr === S ? "is-on" : ""} aria-pressed={sr === S} onClick={() => setSer(i)}>
            {sr.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 300" role="img" aria-label={`${P.label} for ${S.label}: ${S.items.map(([e, v]) => `${e} ${fmt(v)}`).join(", ")} ${P.unit}.`}>
        <line x1={50} y1={baseY} x2={570} y2={baseY} className="v-axis" />
        {S.items.map(([el, v], i) => {
          const h = (Math.abs(v) / maxAbs) * H;
          const x = 50 + i * w + w * 0.18;
          const bw = w * 0.64;
          const up = v >= 0;
          const y = up ? baseY - h : baseY;
          const dip = P.key === "ie" && DIPS.has(el) && (S.label === "Period 2" || S.label === "Period 3");
          return (
            <g key={el}>
              <rect x={x} y={y} width={bw} height={Math.max(h, 1)} rx="4" className={dip ? "v-bar v-bar-dip" : "v-bar"} />
              <text x={x + bw / 2} y={up ? y - 8 : y + h + 20} textAnchor="middle" className="v-label v-small">{fmt(v)}</text>
              <text x={x + bw / 2} y={up ? baseY + 26 : baseY - 10} textAnchor="middle" className="v-label v-label-strong">{el}</text>
            </g>
          );
        })}
      </svg>
      <p className="v-readout" aria-live="polite">
        {P.label} ({P.unit}), {S.label}. {S.note}
      </p>
    </div>
  );
}

/* ---------- Periodic table by block ---------- */

const SYMBOLS =
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");

type Cell = { z: number; sym: string; period: number; group?: number; block: "s" | "p" | "d" | "f"; col: number; row: number };

const CELLS: Cell[] = (() => {
  const out: Cell[] = [];
  const add = (z: number, period: number, group: number | undefined, col: number, row: number) => {
    const block = group === undefined ? "f" : group <= 2 || z === 2 ? "s" : group >= 13 ? "p" : "d";
    out.push({ z, sym: SYMBOLS[z - 1], period, group, block, col, row });
  };
  add(1, 1, 1, 1, 1);
  add(2, 1, 18, 18, 1);
  const starts = [[3, 2], [11, 3]];
  for (const [z0, per] of starts) {
    add(z0, per, 1, 1, per);
    add(z0 + 1, per, 2, 2, per);
    for (let g = 13; g <= 18; g++) add(z0 + 2 + (g - 13), per, g, g, per);
  }
  for (const [z0, per] of [[19, 4], [37, 5]]) for (let g = 1; g <= 18; g++) add(z0 + g - 1, per, g, g, per);
  for (const [z0, per, frow] of [[55, 6, 9], [87, 7, 10]]) {
    add(z0, per, 1, 1, per);
    add(z0 + 1, per, 2, 2, per);
    add(z0 + 2, per, 3, 3, per);
    for (let k = 0; k < 14; k++) add(z0 + 3 + k, per, undefined, 4 + k, frow);
    for (let g = 4; g <= 18; g++) add(z0 + 17 + (g - 4), per, g, g, per);
  }
  return out;
})();

const BLOCK_NAME = { s: "s-block", p: "p-block", d: "d-block", f: "f-block" };

function PeriodicBlocks() {
  const [sel, setSel] = useState<number>(26);
  const [focus, setFocus] = useState<"all" | "s" | "p" | "d" | "f">("all");
  const c = CELLS.find((x) => x.z === sel)!;
  const S = 32;
  return (
    <div className="visual">
      <div className="v-picker v-picker-quiet" role="group" aria-label="Highlight a block">
        {(["all", "s", "p", "d", "f"] as const).map((b) => (
          <button key={b} type="button" className={focus === b ? "is-on" : ""} aria-pressed={focus === b} onClick={() => setFocus(b)}>
            {b === "all" ? "All blocks" : BLOCK_NAME[b]}
          </button>
        ))}
      </div>
      <div className="v-scroll">
        <svg viewBox={`0 0 ${18 * S + 8} ${9 * S + 18}`} className="v-table" role="img" aria-label="Periodic table coloured by s, p, d and f blocks. Select an element to see its period, group and block.">
          {CELLS.map((x) => {
            const dim = focus !== "all" && x.block !== focus;
            const y = x.row >= 9 ? (x.row - 2) * S + 12 : (x.row - 1) * S;
            return (
              <g key={x.z} opacity={dim ? 0.25 : 1} onClick={() => setSel(x.z)} className="v-cell-g">
                <rect x={(x.col - 1) * S + 4} y={y + 4} width={S - 3} height={S - 3} rx="4" className={`v-cell v-cell-${x.block} ${x.z === sel ? "is-sel" : ""}`} />
                <text x={(x.col - 1) * S + 4 + (S - 3) / 2} y={y + 4 + S / 2 + 4} textAnchor="middle" className="v-cell-text">{x.sym}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <label className="v-control">
        <span>Or pick by atomic number</span>
        <input type="range" min={1} max={118} value={sel} onChange={(e) => setSel(Number(e.target.value))} />
      </label>
      <p className="v-readout" aria-live="polite">
        <strong>{c.sym}</strong>, Z = {c.z}: period {c.period}, {c.group ? `group ${c.group}` : c.z <= 71 ? "lanthanoid (f-block)" : "actinoid (f-block)"}, {BLOCK_NAME[c.block]}.
      </p>
    </div>
  );
}

/* ---------- Limiting reagent: 2H2 + O2 -> 2H2O ---------- */

function LimitingReagent() {
  const hId = useId();
  const oId = useId();
  const [h2, setH2] = useState(8);
  const [o2, setO2] = useState(5);
  const water = Math.min(h2, 2 * o2);
  const leftH = h2 - water;
  const leftO = o2 - water / 2;
  const limiting = h2 === 2 * o2 ? "Neither: exact amounts" : water === h2 ? "H₂ is the limiting reagent" : "O₂ is the limiting reagent";

  const slot = (i: number, x0: number) => ({ x: x0 + 34 + (i % 4) * 54, y: 70 + Math.floor(i / 4) * 48 });
  const H2 = (x: number, y: number, k: string) => (
    <g key={k}>
      <circle cx={x - 7} cy={y} r="8" className="v-h" />
      <circle cx={x + 7} cy={y} r="8" className="v-h" />
    </g>
  );
  const O2 = (x: number, y: number, k: string) => (
    <g key={k}>
      <circle cx={x - 9} cy={y} r="11" className="v-o" />
      <circle cx={x + 9} cy={y} r="11" className="v-o" />
    </g>
  );
  const W = (x: number, y: number, k: string) => (
    <g key={k}>
      <circle cx={x} cy={y} r="11" className="v-o" />
      <circle cx={x - 12} cy={y + 9} r="7" className="v-h" />
      <circle cx={x + 12} cy={y + 9} r="7" className="v-h" />
    </g>
  );
  const before = [...Array(h2)].map((_, i) => ({ t: "h", i })).concat([...Array(o2)].map((_, i) => ({ t: "o", i })));
  const after = [...Array(water)].map(() => "w").concat([...Array(leftH)].map(() => "h"), [...Array(leftO)].map(() => "o"));

  return (
    <div className="visual">
      <svg viewBox="0 0 600 330" role="img" aria-label={`Before: ${h2} H₂ and ${o2} O₂ molecules. After: ${water} H₂O, with ${leftH} H₂ and ${leftO} O₂ left over. ${limiting}.`}>
        <rect x="8" y="34" width="276" height="290" rx="14" className="v-box" />
        <rect x="316" y="34" width="276" height="290" rx="14" className="v-box" />
        <text x="146" y="24" textAnchor="middle" className="v-label v-label-strong">Before</text>
        <text x="454" y="24" textAnchor="middle" className="v-label v-label-strong">After</text>
        {before.map((m, k) => {
          const { x, y } = slot(k, 8);
          return m.t === "h" ? H2(x, y, "b" + k) : O2(x, y, "b" + k);
        })}
        {after.map((t, k) => {
          const { x, y } = slot(k, 316);
          return t === "w" ? W(x, y, "a" + k) : t === "h" ? H2(x, y, "a" + k) : O2(x, y, "a" + k);
        })}
      </svg>
      <div className="v-control">
        <label htmlFor={hId}>H₂ molecules: {h2}</label>
        <input id={hId} type="range" min={0} max={12} step={2} value={h2} onChange={(e) => setH2(Number(e.target.value))} />
      </div>
      <div className="v-control">
        <label htmlFor={oId}>O₂ molecules: {o2}</label>
        <input id={oId} type="range" min={0} max={8} step={1} value={o2} onChange={(e) => setO2(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        2H₂ + O₂ → 2H₂O. {water} H₂O formed; {leftH} H₂ and {leftO} O₂ left over. {limiting}.
      </p>
    </div>
  );
}

/* ---------- The mole bridge: mass ⇄ moles ⇄ particles ---------- */

const MOLE_SUBSTANCES = [
  { formula: "H₂O", name: "water", M: 18, per: 3, unit: "molecules", part: "atoms" },
  { formula: "CO₂", name: "carbon dioxide", M: 44, per: 3, unit: "molecules", part: "atoms" },
  { formula: "NaCl", name: "sodium chloride", M: 58.5, per: 2, unit: "formula units", part: "ions" },
  { formula: "C₆H₁₂O₆", name: "glucose", M: 180, per: 24, unit: "molecules", part: "atoms" },
];

/** 3.011e23 → ["3.01", "23"] for "3.01 × 10²³". */
function sciParts(x: number): [string, string] {
  if (x === 0) return ["0", "0"];
  const e = Math.floor(Math.log10(x));
  const m = x / 10 ** e;
  return [m.toFixed(2), String(e)];
}

function MoleBridge() {
  const massId = useId();
  const [pick, setPick] = useState(0);
  const [mass, setMass] = useState(18);
  const sub = MOLE_SUBSTANCES[pick];
  const moles = mass / sub.M;
  const [pm, pe] = sciParts(moles * 6.022e23);
  const [am, ae] = sciParts(moles * 6.022e23 * sub.per);
  const molText = moles >= 0.1 ? moles.toFixed(2) : moles.toPrecision(2);

  const box = (y: number, label: string, value: ReactNode) => (
    <g>
      <rect x="10" y={y} width="340" height="66" rx="12" className="v-box" />
      <text x="26" y={y + 40} className="v-label">{label}</text>
      <text x="334" y={y + 42} textAnchor="end" className="v-title">{value}</text>
    </g>
  );
  const arrow = (y: number, text: string) => (
    <g>
      <path d={`M60 ${y} v34 M52 ${y + 26} l8 8 8 -8`} className="v-arrow-matter" />
      <text x="82" y={y + 23} className="v-label v-small">{text}</text>
    </g>
  );

  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Choose a substance">
        {MOLE_SUBSTANCES.map((m, i) => (
          <button key={m.formula} type="button" className={i === pick ? "is-on" : ""} aria-pressed={i === pick} onClick={() => setPick(i)}>
            {m.formula}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 360 300"
        role="img"
        aria-label={`${mass} g of ${sub.name} is ${molText} mol, which is ${pm} times ten to the ${pe} ${sub.unit} and ${am} times ten to the ${ae} ${sub.part}.`}
      >
        {box(6, "Mass", `${mass} g`)}
        {arrow(76, `÷ molar mass (${sub.M} g mol⁻¹)`)}
        {box(116, "Amount", `${molText} mol`)}
        {arrow(186, "× 6.022 × 10²³ (per mole)")}
        {box(226, sub.unit[0].toUpperCase() + sub.unit.slice(1), (
          <>
            {pm} × 10<tspan baselineShift="super" fontSize="70%">{pe}</tspan>
          </>
        ))}
      </svg>
      <div className="v-control">
        <label htmlFor={massId}>Mass of {sub.name}: {mass} g</label>
        <input id={massId} type="range" min={1} max={200} step={1} value={mass} onChange={(e) => setMass(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Each {sub.unit === "formula units" ? "formula unit" : "molecule"} of {sub.formula} has {sub.per} {sub.part}, so that's {am} × 10
        <sup>{ae}</sup> {sub.part} in all.
      </p>
    </div>
  );
}

/* ---------- Reaching equilibrium: H₂ + I₂ ⇌ 2HI from either side ---------- */

const EQ_K = 57;
const EQ_T = 12;
const EQ_STEPS = 300;

/** Concentrations over time from rate laws: forward k[H₂][I₂], backward (k/K)[HI]². */
function simulateHI(fromHI: boolean): { a: number; h: number }[] {
  let a = fromHI ? 0 : 1; // [H₂] = [I₂]
  let h = fromHI ? 2 : 0; // [HI]
  const dt = EQ_T / EQ_STEPS;
  const out = [{ a, h }];
  for (let i = 0; i < EQ_STEPS; i++) {
    const r = a * a - (h * h) / EQ_K;
    a -= r * dt;
    h += 2 * r * dt;
    out.push({ a, h });
  }
  return out;
}

function ReachingEquilibrium() {
  const tId = useId();
  const [fromHI, setFromHI] = useState(false);
  const [step, setStep] = useState(EQ_STEPS);
  const data = useMemo(() => simulateHI(fromHI), [fromHI]);
  const X = (i: number) => 50 + (i / EQ_STEPS) * 290;
  const Y = (c: number) => 200 - c * 85;
  const path = (key: "a" | "h") => data.map((d, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(d[key]).toFixed(1)}`).join(" ");
  const now = data[step];
  const q = now.a > 1e-6 ? (now.h * now.h) / (now.a * now.a) : Infinity;
  const fwd = now.a * now.a;
  const back = (now.h * now.h) / EQ_K;
  const atEq = Math.abs(fwd - back) < 0.002;
  const qText = q === Infinity ? "∞" : q >= 1000 ? "> 1000" : q.toFixed(q < 10 ? 2 : 0);

  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Starting mixture">
        <button type="button" className={!fromHI ? "is-on" : ""} aria-pressed={!fromHI} onClick={() => setFromHI(false)}>
          Start: H₂ + I₂
        </button>
        <button type="button" className={fromHI ? "is-on" : ""} aria-pressed={fromHI} onClick={() => setFromHI(true)}>
          Start: HI only
        </button>
      </div>
      <svg
        viewBox="0 0 360 240"
        role="img"
        aria-label={`Concentration against time, starting from ${fromHI ? "HI only" : "hydrogen and iodine"}. At the chosen time [HI] is ${now.h.toFixed(2)} M and [H₂] = [I₂] is ${now.a.toFixed(2)} M. ${atEq ? "Equilibrium has been reached." : "Not yet at equilibrium."}`}
      >
        <line x1="50" y1="200" x2="345" y2="200" className="v-axis" />
        <line x1="50" y1="200" x2="50" y2="20" className="v-axis" />
        <text x="44" y={Y(2) + 6} textAnchor="end" className="v-label v-small">2.0</text>
        <text x="44" y={Y(1) + 6} textAnchor="end" className="v-label v-small">1.0</text>
        <text x="44" y={Y(0) + 6} textAnchor="end" className="v-label v-small">0</text>
        <text x="198" y="228" textAnchor="middle" className="v-label v-small">time →</text>
        <path d={path("h")} className="v-curve" />
        <path d={path("a")} className="v-curve v-dashed" />
        <line x1={X(step)} y1="20" x2={X(step)} y2="200" className="v-guide" />
        <circle cx={X(step)} cy={Y(now.h)} r="6" className="v-dot" />
        <circle cx={X(step)} cy={Y(now.a)} r="6" className="v-dot" />
      </svg>
      <p className="v-legend">
        <span className="v-legend-item">
          <span className="v-key v-key-matter" /> [HI]
        </span>
        <span className="v-legend-item">
          <span className="v-key v-key-dashed" /> [H₂] = [I₂]
        </span>
      </p>
      <div className="v-control">
        <label htmlFor={tId}>Time</label>
        <input id={tId} type="range" min={0} max={EQ_STEPS} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        [HI] = {now.h.toFixed(2)} M, [H₂] = [I₂] = {now.a.toFixed(2)} M. Q = {qText}, K = {EQ_K}.{" "}
        {atEq
          ? "Forward and backward rates are equal: equilibrium."
          : fwd > back
            ? "Forward reaction is faster, so HI is still building up."
            : "Backward reaction is faster, so HI is still breaking down."}
      </p>
    </div>
  );
}

/* ---------- Thin layer chromatography ---------- */

const TLC_SPOTS = [
  { name: "A", rf: 0.25 },
  { name: "B", rf: 0.5 },
  { name: "C", rf: 0.8 },
];

function TlcPlate() {
  const runId = useId();
  const [run, setRun] = useState(100);
  const base = 250;
  const top = 30;
  const front = base - (run / 100) * (base - top);
  const solvent = base - front; // distance moved by solvent, in drawing units
  const cm = (d: number) => (d / (base - top)) * 8; // plate is 8 cm from baseline to top
  return (
    <div className="visual">
      <svg
        viewBox="0 0 360 290"
        role="img"
        aria-label={`TLC plate. Solvent front has moved ${cm(solvent).toFixed(1)} cm. Spots A, B and C have Rf 0.25, 0.50 and 0.80.`}
      >
        <rect x="70" y="16" width="180" height="262" rx="6" className="v-box" />
        <rect x="70" y={front} width="180" height={278 - front} className="v-liquid" />
        <line x1="70" y1={base} x2="250" y2={base} className="v-guide" />
        <text x="262" y={base + 6} className="v-label v-small">baseline</text>
        {run > 0 && (
          <>
            <line x1="70" y1={front} x2="250" y2={front} className="v-axis" />
            <text x="262" y={front + 6} className="v-label v-small">front</text>
          </>
        )}
        {TLC_SPOTS.map((sp, i) => {
          const x = 105 + i * 55;
          const y = base - sp.rf * solvent;
          return (
            <g key={sp.name}>
              <circle cx={x} cy={y} r="9" className="v-dot" />
              <text x={x} y={base + 22} textAnchor="middle" className="v-label v-small">{sp.name}</text>
            </g>
          );
        })}
      </svg>
      <div className="v-control">
        <label htmlFor={runId}>Let the solvent run</label>
        <input id={runId} type="range" min={0} max={100} step={1} value={run} onChange={(e) => setRun(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Solvent moved {cm(solvent).toFixed(1)} cm.{" "}
        {run > 0
          ? TLC_SPOTS.map((sp) => `${sp.name}: ${cm(sp.rf * solvent).toFixed(1)}\u00a0cm, Rf\u00a0${sp.rf.toFixed(2)}`).join(" · ")
          : "Nothing has moved yet."}
      </p>
    </div>
  );
}

/* ---------- Shared: wavelength to a display colour ---------- */

function wavelengthColour(nm: number): string {
  if (nm < 380) return "#8a7fb0"; // ultraviolet (invisible): drawn as muted violet
  if (nm > 700) return "#a0646a"; // infrared (invisible): drawn as muted red
  const stops: [number, number, number, number][] = [
    [380, 120, 60, 200], [440, 70, 70, 255], [490, 40, 170, 230], [510, 40, 190, 90],
    [580, 230, 210, 40], [645, 240, 90, 40], [700, 200, 30, 30],
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, r1, g1, b1] = stops[i], [b, r2, g2, b2] = stops[i + 1];
    if (nm >= a && nm <= b) {
      const t = (nm - a) / (b - a);
      return `rgb(${Math.round(r1 + t * (r2 - r1))}, ${Math.round(g1 + t * (g2 - g1))}, ${Math.round(b1 + t * (b2 - b1))})`;
    }
  }
  return "#c03030";
}

const regionOf = (nm: number) => (nm < 380 ? "ultraviolet" : nm > 700 ? "infrared" : "visible");

/* ---------- Photoelectric effect ---------- */

const METALS: [string, number][] = [["Li", 2.42], ["Na", 2.3], ["K", 2.25], ["Mg", 3.7], ["Cu", 4.8], ["Ag", 4.3]]; // NCERT Table 2.2, eV

function Photoelectric() {
  const wId = useId();
  const iId = useId();
  const [metal, setMetal] = useState(1);
  const [nm, setNm] = useState(450);
  const [bright, setBright] = useState(3);
  const [sym, w0] = METALS[metal];
  const E = 1240 / nm; // photon energy in eV (hc = 1240 eV nm)
  const ke = E - w0;
  const ejects = ke > 0;
  const colour = wavelengthColour(nm);
  const thresholdNm = Math.round(1240 / w0);
  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Metal">
        {METALS.map(([m, w], i) => (
          <button key={m} type="button" className={i === metal ? "is-on" : ""} aria-pressed={i === metal} onClick={() => setMetal(i)}>
            {m} ({w} eV)
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 260" role="img" aria-label={`Light of ${nm} nm on ${sym}. Photon energy ${E.toFixed(2)} eV, work function ${w0} eV. ${ejects ? `Electrons ejected with up to ${ke.toFixed(2)} eV.` : "No electrons ejected."}`}>
        <rect x="300" y="60" width="26" height="170" rx="4" className="v-metal" />
        <text x="313" y="250" textAnchor="middle" className="v-label v-small">{sym}</text>
        {[...Array(bright)].map((_, i) => {
          const y = 80 + i * (130 / Math.max(bright - 1, 1));
          const d: string[] = [];
          for (let x = 40; x <= 290; x += 4) d.push(`${x},${(y + 7 * Math.sin((x / (nm / 25)) * Math.PI)).toFixed(1)}`);
          return <polyline key={i} points={d.join(" ")} fill="none" stroke={colour} strokeWidth="3" strokeLinecap="round" />;
        })}
        {ejects &&
          [...Array(bright)].map((_, i) => {
            const y = 80 + i * (130 / Math.max(bright - 1, 1));
            const len = 30 + Math.min(ke, 4) * 50;
            return (
              <g key={i}>
                <line x1={334} y1={y} x2={334 + len} y2={y - 20} className="v-e-path" />
                <circle cx={334 + len} cy={y - 20} r="7" className="v-electron-ball" />
              </g>
            );
          })}
      </svg>
      <div className="v-control">
        <label htmlFor={wId}>Wavelength: {nm} nm ({regionOf(nm)})</label>
        <input id={wId} type="range" min={200} max={700} step={5} value={nm} onChange={(e) => setNm(Number(e.target.value))} />
      </div>
      <div className="v-control">
        <label htmlFor={iId}>Brightness (number of photons)</label>
        <input id={iId} type="range" min={1} max={6} value={bright} onChange={(e) => setBright(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Photon energy hν = {E.toFixed(2)} eV; work function of {sym} = {w0} eV (threshold ≈ {thresholdNm} nm).{" "}
        {ejects
          ? `Electrons are ejected with kinetic energy up to ${ke.toFixed(2)} eV. Brighter light ejects more electrons, not faster ones.`
          : "Below threshold: no electrons, however bright the light."}
      </p>
    </div>
  );
}

/* ---------- Hydrogen energy levels and spectral lines ---------- */

const SERIES = ["", "Lyman", "Balmer", "Paschen", "Brackett", "Pfund"];

function HydrogenLevels() {
  const [hi, setHi] = useState(3);
  const [lo, setLo] = useState(2);
  const upper = Math.max(hi, lo + 1);
  const term = 1 / (lo * lo) - 1 / (upper * upper);
  const wavenumber = 109677 * term; // cm^-1
  const nm = 1e7 / wavenumber;
  const dE = 2.18e-18 * term;
  // Spaced for readability; energies get closer together as n rises, but not to scale.
  const LEVEL_Y: Record<number, number> = { 1: 310, 2: 222, 3: 168, 4: 130, 5: 102, 6: 78 };
  const Y = (n: number) => LEVEL_Y[n];
  const colour = wavelengthColour(nm);
  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Upper level">
        <span className="v-picker-label">From n =</span>
        {[2, 3, 4, 5, 6].map((n) => (
          <button key={n} type="button" className={n === upper ? "is-on" : ""} aria-pressed={n === upper} onClick={() => { setHi(n); if (lo >= n) setLo(n - 1); }}>
            {n}
          </button>
        ))}
      </div>
      <div className="v-picker v-picker-quiet" role="group" aria-label="Lower level">
        <span className="v-picker-label">to n =</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n === lo ? "is-on" : ""} aria-pressed={n === lo} disabled={n >= upper} onClick={() => setLo(n)}>
            {n}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 330" role="img" aria-label={`Electron falls from n = ${upper} to n = ${lo}: ${SERIES[lo]} series, ${nm.toFixed(1)} nm, ${regionOf(nm)}.`}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <g key={n}>
            <line x1={120} y1={Y(n)} x2={420} y2={Y(n)} className="v-level" />
            <text x={110} y={Y(n) + 6} textAnchor="end" className="v-label v-small">n = {n}</text>
            <text x={430} y={Y(n) + 6} className="v-label v-small">{(-13.6 / (n * n)).toFixed(2)} eV</text>
          </g>
        ))}
        <line x1={120} y1={46} x2={420} y2={46} className="v-level v-dashed" />
        <text x={110} y={52} textAnchor="end" className="v-label v-small">n = ∞</text>
        <text x={430} y={52} className="v-label v-small">0 eV</text>
        <text x={270} y={20} textAnchor="middle" className="v-label v-small">(spacing not to scale)</text>
        <line x1={270} y1={Y(upper)} x2={270} y2={Y(lo) - 10} stroke={colour} strokeWidth="5" strokeLinecap="round" />
        <path d={`M262 ${Y(lo) - 16} L270 ${Y(lo) - 2} L278 ${Y(lo) - 16}`} fill="none" stroke={colour} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={270} cy={Y(upper)} r="7" className="v-electron-ball" />
      </svg>
      <div className="v-swatch" style={{ background: colour }} aria-hidden="true" />
      <p className="v-readout" aria-live="polite">
        n = {upper} → {lo}: <strong>{SERIES[lo]} series</strong>. ΔE = {sci(dE)} J; wavenumber = {Math.round(wavenumber).toLocaleString("en-US")} cm⁻¹; λ = {nm.toFixed(1)} nm ({regionOf(nm)}).
      </p>
    </div>
  );
}

/* ---------- Shapes of atomic orbitals ---------- */

const ORBITALS = [
  { key: "1s", n: 1, l: 0 },
  { key: "2s", n: 2, l: 0 },
  { key: "2pz", n: 2, l: 1 },
  { key: "2px", n: 2, l: 1 },
  { key: "3dxy", n: 3, l: 2 },
  { key: "3dx²−y²", n: 3, l: 2 },
  { key: "3dz²", n: 3, l: 2 },
];

function OrbitalShapes() {
  const [pick, setPick] = useState(2);
  const o = ORBITALS[pick];
  const cx = 300, cy = 165;
  const lobe = (angle: number, sign: "+" | "−", len = 95, w = 42) => {
    const rad = (angle * Math.PI) / 180;
    const x = cx + Math.cos(rad) * len * 0.55, y = cy - Math.sin(rad) * len * 0.55;
    return (
      <g key={angle}>
        <ellipse cx={x} cy={y} rx={len * 0.55} ry={w} transform={`rotate(${-angle} ${x} ${y})`} className={sign === "+" ? "v-lobe-pos" : "v-lobe-neg"} />
        <text x={cx + Math.cos(rad) * len * 0.62} y={cy - Math.sin(rad) * len * 0.62 + 7} textAnchor="middle" className="v-label v-label-strong">{sign}</text>
      </g>
    );
  };
  let shape;
  let axes: [string, string] = ["x", "z"];
  if (o.key === "1s") shape = <circle cx={cx} cy={cy} r="80" className="v-lobe-pos" />;
  else if (o.key === "2s")
    shape = (
      <g>
        <circle cx={cx} cy={cy} r="110" className="v-lobe-pos" />
        <circle cx={cx} cy={cy} r="58" className="v-node-ring" />
        <circle cx={cx} cy={cy} r="40" className="v-lobe-pos" />
      </g>
    );
  else if (o.key === "2pz") shape = <g>{lobe(90, "+")}{lobe(270, "−")}<line x1={150} y1={cy} x2={450} y2={cy} className="v-node-line" /></g>;
  else if (o.key === "2px") shape = <g>{lobe(0, "+")}{lobe(180, "−")}<line x1={cx} y1={30} x2={cx} y2={300} className="v-node-line" /></g>;
  else if (o.key === "3dxy") { axes = ["x", "y"]; shape = <g>{lobe(45, "+", 120, 32)}{lobe(135, "−", 120, 32)}{lobe(225, "+", 120, 32)}{lobe(315, "−", 120, 32)}</g>; }
  else if (o.key === "3dx²−y²") { axes = ["x", "y"]; shape = <g>{lobe(0, "+", 120, 32)}{lobe(90, "−", 120, 32)}{lobe(180, "+", 120, 32)}{lobe(270, "−", 120, 32)}</g>; }
  else shape = <g>{lobe(90, "+", 130, 34)}{lobe(270, "+", 130, 34)}<ellipse cx={cx} cy={cy} rx="70" ry="18" className="v-lobe-neg" /></g>;
  const radial = o.n - o.l - 1;
  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Orbital">
        {ORBITALS.map((x, i) => (
          <button key={x.key} type="button" className={i === pick ? "is-on" : ""} aria-pressed={i === pick} onClick={() => setPick(i)}>
            {x.key}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 330" role="img" aria-label={`${o.key} orbital: n = ${o.n}, l = ${o.l}. ${radial} radial nodes, ${o.l} angular nodes.`}>
        <line x1={120} y1={cy} x2={480} y2={cy} className="v-axis-faint" />
        <line x1={cx} y1={20} x2={cx} y2={310} className="v-axis-faint" />
        <text x={488} y={cy + 6} className="v-label">{axes[0]}</text>
        <text x={cx + 8} y={30} className="v-label">{axes[1]}</text>
        {shape}
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>{o.key}</strong>: n = {o.n}, l = {o.l}. Radial nodes (n − l − 1) = {radial}; angular nodes (l) = {o.l}; total nodes (n − 1) = {o.n - 1}. Signs show the phase of the wave function, not charge.
      </p>
    </div>
  );
}

/* ---------- Filling orbitals, Z = 1 to 36 ---------- */

const SUBSHELLS = [
  { name: "1s", orbs: 1 }, { name: "2s", orbs: 1 }, { name: "2p", orbs: 3 }, { name: "3s", orbs: 1 },
  { name: "3p", orbs: 3 }, { name: "4s", orbs: 1 }, { name: "3d", orbs: 5 }, { name: "4p", orbs: 3 },
];
const DISPLAY_ORDER = ["1s", "2s", "2p", "3s", "3p", "3d", "4s", "4p"];

function configFor(z: number): Record<string, number> {
  const out: Record<string, number> = {};
  let left = z;
  for (const s of SUBSHELLS) {
    const n = Math.min(left, s.orbs * 2);
    out[s.name] = n;
    left -= n;
  }
  if (z === 24) { out["4s"] = 1; out["3d"] = 5; }
  if (z === 29) { out["4s"] = 1; out["3d"] = 10; }
  return out;
}

function OrbitalFilling() {
  const id = useId();
  const [z, setZ] = useState(8);
  const cfg = configFor(z);
  const boxes = (name: string, orbs: number) => {
    const n = cfg[name];
    return Array.from({ length: orbs }, (_, k) => (n >= orbs + k + 1 ? 2 : n > k ? 1 : 0));
  };
  const unpaired = SUBSHELLS.reduce((a, s) => a + boxes(s.name, s.orbs).filter((b) => b === 1).length, 0);
  const text = DISPLAY_ORDER.filter((k) => cfg[k] > 0).map((k) => `${k}${superscript(cfg[k])}`).join(" ");
  const shown = SUBSHELLS.filter((s) => cfg[s.name] > 0 || s.name === "1s");
  const special = z === 24 ? "Chromium: 3d⁵ 4s¹, not 3d⁴ 4s². A half-filled d subshell is extra stable." : z === 29 ? "Copper: 3d¹⁰ 4s¹, not 3d⁹ 4s². A completely filled d subshell is extra stable." : "";
  const B = 34;
  return (
    <div className="visual">
      <svg viewBox={`0 0 600 ${shown.length * 44 + 10}`} role="img" aria-label={`${SYMBOLS[z - 1]} (Z = ${z}): ${text}. ${unpaired} unpaired electrons.`}>
        {shown.map((s, row) => {
          const y = row * 44 + 8;
          return (
            <g key={s.name}>
              <text x={60} y={y + 24} textAnchor="end" className="v-label v-label-strong">{s.name}</text>
              {boxes(s.name, s.orbs).map((b, k) => {
                const x = 76 + k * (B + 4);
                return (
                  <g key={k}>
                    <rect x={x} y={y} width={B} height={B} rx="4" className="v-orbox" />
                    {b >= 1 && <path d={`M${x + 11} ${y + 28} L${x + 11} ${y + 6} M${x + 6} ${y + 12} L${x + 11} ${y + 6} L${x + 16} ${y + 12}`} className="v-electron" />}
                    {b === 2 && <path d={`M${x + 23} ${y + 6} L${x + 23} ${y + 28} M${x + 18} ${y + 22} L${x + 23} ${y + 28} L${x + 28} ${y + 22}`} className="v-electron" />}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Atomic number Z = {z} ({SYMBOLS[z - 1]})</label>
        <input id={id} type="range" min={1} max={36} value={z} onChange={(e) => setZ(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        <strong>{SYMBOLS[z - 1]}</strong>: {text}. Unpaired electrons: {unpaired}. {special}
      </p>
    </div>
  );
}

/* ---------- Le Chatelier: N2 + 3H2 <=> 2NH3, ΔH = −92.4 kJ ---------- */

type Shift = { label: string; dir: "forward" | "backward" | "none"; why: string; before: [number, number, number]; after: [number, number, number] };
const BASE: [number, number, number] = [4, 6, 4];
const CHANGES: Shift[] = [
  { label: "Add N₂", dir: "forward", why: "Extra N₂ is used up by making more NH₃, partly undoing the change.", before: [7, 6, 4], after: [6, 3, 6] },
  { label: "Remove NH₃", dir: "forward", why: "The system makes more NH₃ to replace what was removed.", before: [4, 6, 1], after: [3, 3, 3] },
  { label: "Increase pressure", dir: "forward", why: "Forward reaction turns 4 mol of gas into 2 mol, reducing the pressure.", before: BASE, after: [3, 3, 6] },
  { label: "Raise temperature", dir: "backward", why: "The forward reaction is exothermic, so heat favours the backward (endothermic) reaction. K decreases.", before: BASE, after: [5, 9, 2] },
  { label: "Add a catalyst", dir: "none", why: "A catalyst speeds up both directions equally: equilibrium is reached faster, but its position doesn't change.", before: BASE, after: BASE },
  { label: "Add argon (fixed volume)", dir: "none", why: "At constant volume, partial pressures of the reacting gases don't change, so nothing shifts.", before: BASE, after: BASE },
];

function LeChatelier() {
  const [pick, setPick] = useState(0);
  const c = CHANGES[pick];
  const names = ["N₂", "H₂", "NH₃"];
  const bar = (v: number, x: number, k: string, cls: string) => <rect key={k} x={x} y={230 - v * 18} width="34" height={v * 18} rx="4" className={cls} />;
  return (
    <div className="visual">
      <div className="v-picker" role="group" aria-label="Change">
        {CHANGES.map((x, i) => (
          <button key={x.label} type="button" className={i === pick ? "is-on" : ""} aria-pressed={i === pick} onClick={() => setPick(i)}>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 290" role="img" aria-label={`${c.label}: equilibrium shifts ${c.dir === "none" ? "nowhere" : c.dir}. ${c.why}`}>
        <text x="300" y="28" textAnchor="middle" className="v-title">N₂ + 3H₂ ⇌ 2NH₃</text>
        <text x="300" y="56" textAnchor="middle" className="v-label">
          {c.dir === "forward" ? "shifts →  (towards NH₃)" : c.dir === "backward" ? "shifts ←  (towards N₂ + H₂)" : "no shift"}
        </text>
        {names.map((n, i) => {
          const x0 = 70 + i * 180;
          return (
            <g key={n}>
              {bar(c.before[i], x0, "b", "v-bar-before")}
              {bar(c.after[i], x0 + 44, "a", "v-bar")}
              <text x={x0 + 39} y={258} textAnchor="middle" className="v-label v-label-strong">{n}</text>
            </g>
          );
        })}
        <line x1={50} y1={230} x2={560} y2={230} className="v-axis" />
        <text x={300} y={284} textAnchor="middle" className="v-label v-small">light bar: just after the change · dark bar: new equilibrium</text>
      </svg>
      <p className="v-readout" aria-live="polite">
        <strong>{c.label}.</strong> {c.why}
      </p>
    </div>
  );
}

/* ---------- pH scale ---------- */

const PH_EXAMPLES: [number, string][] = [
  [-1, "concentrated HCl"], [0, "1 M HCl"], [1.2, "gastric juice"], [2.2, "lemon juice"], [3, "soft drinks, vinegar"],
  [4.2, "tomato juice"], [5, "black coffee"], [6.4, "saliva"], [6.8, "milk"], [7, "pure water (298 K)"], [7.4, "human blood"],
  [7.8, "egg white, sea water"], [10, "milk of magnesia"], [10.5, "lime water"], [13, "0.1 M NaOH"],
];

function PhScale() {
  const id = useId();
  const [ph, setPh] = useState(7.4);
  const nearest = PH_EXAMPLES.reduce((a, b) => (Math.abs(b[0] - ph) < Math.abs(a[0] - ph) ? b : a));
  const X = (v: number) => 40 + ((v + 1) / 16) * 520;
  const kind = ph < 7 ? "acidic" : ph > 7 ? "basic" : "neutral";
  return (
    <div className="visual">
      <svg viewBox="0 0 600 150" role="img" aria-label={`pH ${ph.toFixed(1)}: ${kind}. Close to ${nearest[1]}.`}>
        <defs>
          <linearGradient id="phg" x1="0" x2="1">
            <stop offset="0" stopColor="#d2384a" /><stop offset="0.25" stopColor="#ef8a3c" /><stop offset="0.45" stopColor="#e9d35b" />
            <stop offset="0.53" stopColor="#5fb26b" /><stop offset="0.7" stopColor="#3f86c9" /><stop offset="1" stopColor="#6b3fa6" />
          </linearGradient>
        </defs>
        <rect x={X(-1)} y={50} width={X(15) - X(-1)} height={30} rx="15" fill="url(#phg)" />
        {[0, 2, 4, 6, 7, 8, 10, 12, 14].map((v) => (
          <text key={v} x={X(v)} y={104} textAnchor="middle" className="v-label v-small">{v}</text>
        ))}
        <path d={`M${X(ph)} 44 L${X(ph) - 9} 28 L${X(ph) + 9} 28 Z`} className="v-dot" />
        <text x={X(ph)} y={20} textAnchor="middle" className="v-label v-label-strong">{ph.toFixed(1)}</text>
        <text x={X(-1)} y={134} className="v-label v-small">more acidic</text>
        <text x={X(15)} y={134} textAnchor="end" className="v-label v-small">more basic</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>pH = {ph.toFixed(1)}</label>
        <input id={id} type="range" min={-1} max={15} step={0.1} value={ph} onChange={(e) => setPh(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        [H₃O⁺] = {sci(10 ** -ph)} M; [OH⁻] = {sci(10 ** (ph - 14))} M; pOH = {(14 - ph).toFixed(1)}. {kind[0].toUpperCase() + kind.slice(1)} at 298 K, close to {nearest[1]} (pH {nearest[0]}).
      </p>
    </div>
  );
}

/* ---------- Electrochemical series: build a cell ---------- */

// NCERT Table 7.1 (V, 298 K)
const COUPLES: { m: string; ion: string; e: number }[] = [
  { m: "Li", ion: "Li⁺", e: -3.05 },
  { m: "Mg", ion: "Mg²⁺", e: -2.36 },
  { m: "Al", ion: "Al³⁺", e: -1.66 },
  { m: "Zn", ion: "Zn²⁺", e: -0.76 },
  { m: "Fe", ion: "Fe²⁺", e: -0.44 },
  { m: "Ni", ion: "Ni²⁺", e: -0.25 },
  { m: "Pb", ion: "Pb²⁺", e: -0.13 },
  { m: "H₂", ion: "H⁺", e: 0.0 },
  { m: "Cu", ion: "Cu²⁺", e: 0.34 },
  { m: "Ag", ion: "Ag⁺", e: 0.8 },
  { m: "Au", ion: "Au³⁺", e: 1.4 },
];

function ElectrodeSeries() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(8);
  const A = COUPLES[a], B = COUPLES[b];
  const same = a === b;
  const cathode = A.e >= B.e ? A : B;
  const anode = A.e >= B.e ? B : A;
  const ecell = cathode.e - anode.e;
  // Evenly spaced rungs in order of E° (values are labelled), so close values don't overlap.
  const Y = (e: number) => 290 - COUPLES.findIndex((c) => c.e === e) * 26;
  const side = (c: typeof A) => (c.m === "H₂" ? `Pt | H₂, H⁺` : `${c.m} | ${c.ion}`);
  const sideR = (c: typeof A) => (c.m === "H₂" ? `H⁺, H₂ | Pt` : `${c.ion} | ${c.m}`);
  const picker = (sel: number, set: (n: number) => void, label: string, quiet = false) => (
    <div className={quiet ? "v-picker v-picker-quiet" : "v-picker"} role="group" aria-label={label}>
      <span className="v-picker-label">{label}</span>
      {COUPLES.map((c, i) => (
        <button key={c.m} type="button" className={i === sel ? "is-on" : ""} aria-pressed={i === sel} onClick={() => set(i)}>
          {c.m}
        </button>
      ))}
    </div>
  );
  return (
    <div className="visual">
      {picker(a, setA, "Electrode 1")}
      {picker(b, setB, "Electrode 2", true)}
      <svg viewBox="0 0 600 310" role="img" aria-label={same ? "Pick two different electrodes." : `Anode ${anode.m}, cathode ${cathode.m}, E°cell = ${ecell.toFixed(2)} V.`}>
        <line x1={150} y1={20} x2={150} y2={300} className="v-axis" />
        {COUPLES.map((c) => (
          <g key={c.m} opacity={c === A || c === B ? 1 : 0.45}>
            <line x1={140} y1={Y(c.e)} x2={160} y2={Y(c.e)} className="v-axis" />
            <text x={132} y={Y(c.e) + 6} textAnchor="end" className="v-label v-small">{c.e.toFixed(2)}</text>
            <text x={170} y={Y(c.e) + 6} className={`v-label v-small ${c === A || c === B ? "v-label-strong" : ""}`}>{c.ion}/{c.m}</text>
          </g>
        ))}
        {!same && (
          <g>
            <line x1={330} y1={Y(anode.e)} x2={330} y2={Y(cathode.e) + 10} className="v-e-path" />
            <path d={`M322 ${Y(cathode.e) + 18} L330 ${Y(cathode.e) + 4} L338 ${Y(cathode.e) + 18}`} className="v-e-path" fill="none" />
            <text x={345} y={Y(anode.e) + 6} className="v-label">anode (oxidation)</text>
            <text x={345} y={Y(cathode.e) + 6} className="v-label">cathode (reduction)</text>
            <text x={345} y={(Y(anode.e) + Y(cathode.e)) / 2 + 6} className="v-label v-label-strong">E°cell = {ecell.toFixed(2)} V</text>
          </g>
        )}
        <text x={20} y={30} className="v-label v-small">E° / V</text>
      </svg>
      <p className="v-readout" aria-live="polite">
        {same
          ? "Pick two different electrodes."
          : <>Cell: {side(anode)} || {sideR(cathode)}. {anode.m} is oxidised (anode); {cathode.ion} is reduced (cathode). E°cell = {cathode.e.toFixed(2).replace("-", "−")} − ({anode.e.toFixed(2).replace("-", "−")}) = <strong>{ecell.toFixed(2)} V</strong>. Electrons flow from {anode.m} to {cathode.m === "H₂" ? "the H₂ electrode" : cathode.m} through the wire.</>}
      </p>
    </div>
  );
}

/* ---------- Ethane conformations (Newman projection + energy) ---------- */

function EthaneConformations() {
  const id = useId();
  const [theta, setTheta] = useState(60);
  const energy = 12.5 * (1 + Math.cos((3 * theta * Math.PI) / 180)) / 2; // kJ/mol
  const mod = ((theta % 120) + 120) % 120;
  const state = Math.abs(mod - 60) < 4 ? "Staggered: hydrogens as far apart as possible. Lowest energy." : mod < 4 || mod > 116 ? "Eclipsed: front and back hydrogens line up. Highest energy (torsional strain)." : "Skew: in between.";
  const cx = 150, cy = 150, r = 50, L = 95;
  const bond = (deg: number, fromR: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return { x1: cx + Math.cos(a) * fromR, y1: cy + Math.sin(a) * fromR, x2: cx + Math.cos(a) * L, y2: cy + Math.sin(a) * L };
  };
  const front = [0, 120, 240].map((d) => bond(d, 0));
  const back = [0, 120, 240].map((d) => bond(d + theta, r));
  const gx0 = 330, gx1 = 580, gy0 = 250, gy1 = 70;
  const GX = (t: number) => gx0 + (t / 360) * (gx1 - gx0);
  const GY = (e: number) => gy0 - (e / 12.5) * (gy0 - gy1);
  const pts: string[] = [];
  for (let t = 0; t <= 360; t += 4) pts.push(`${GX(t).toFixed(1)},${GY(12.5 * (1 + Math.cos((3 * t * Math.PI) / 180)) / 2).toFixed(1)}`);
  return (
    <div className="visual">
      <svg viewBox="0 0 600 300" role="img" aria-label={`Newman projection of ethane, dihedral angle ${theta} degrees. Energy ${energy.toFixed(1)} kJ per mol above the staggered form. ${state}`}>
        {back.map((b, i) => (
          <g key={"b" + i}>
            <line {...b} className="v-bond-back" />
            <circle cx={b.x2} cy={b.y2} r="9" className="v-h" />
          </g>
        ))}
        <circle cx={cx} cy={cy} r={r} className="v-carbon-back" />
        {front.map((b, i) => (
          <g key={"f" + i}>
            <line {...b} className="v-bond" />
            <circle cx={b.x2} cy={b.y2} r="9" className="v-o" />
          </g>
        ))}
        <circle cx={cx} cy={cy} r="6" className="v-atom-center" />
        <text x={cx} y={290} textAnchor="middle" className="v-label v-small">front C: filled H · back C: circle, open H</text>
        <line x1={gx0} y1={gy0} x2={gx1} y2={gy0} className="v-axis" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1 - 20} className="v-axis" />
        <polyline points={pts.join(" ")} className="v-curve" />
        <circle cx={GX(theta)} cy={GY(energy)} r="7" className="v-dot" />
        <text x={gx0 - 6} y={GY(12.5) + 6} textAnchor="end" className="v-label v-small">12.5</text>
        <text x={gx0 - 6} y={gy0 + 6} textAnchor="end" className="v-label v-small">0</text>
        {[0, 120, 240, 360].map((t) => (
          <text key={t} x={GX(t)} y={gy0 + 24} textAnchor="middle" className="v-label v-small">{t}°</text>
        ))}
        <text x={gx0} y={gy1 - 30} className="v-label v-small">energy / kJ mol⁻¹</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Rotate the back carbon: {theta}°</label>
        <input id={id} type="range" min={0} max={360} step={2} value={theta} onChange={(e) => setTheta(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {state} Energy above staggered: {energy.toFixed(1)} kJ mol⁻¹.
      </p>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "system-types": SystemTypes,
  "pv-work": PvWork,
  "gibbs-temperature": GibbsTemperature,
  "born-haber": BornHaber,
  "vsepr-shapes": VseprShapes,
  "h2-curve": H2Curve,
  "mo-diagram": MoDiagram,
  "trends-radius": () => <TrendsExplorer start="radius" />,
  "trends-ie": () => <TrendsExplorer start="ie" />,
  "trends-eg": () => <TrendsExplorer start="eg" />,
  "trends-en": () => <TrendsExplorer start="en" />,
  "periodic-blocks": PeriodicBlocks,
  "limiting-reagent": LimitingReagent,
  "mole-bridge": MoleBridge,
  "reaching-equilibrium": ReachingEquilibrium,
  "tlc-plate": TlcPlate,
  "photoelectric": Photoelectric,
  "hydrogen-levels": HydrogenLevels,
  "orbital-shapes": OrbitalShapes,
  "orbital-filling": OrbitalFilling,
  "le-chatelier": LeChatelier,
  "ph-scale": PhScale,
  "electrode-series": ElectrodeSeries,
  "ethane-conformations": EthaneConformations,
};
