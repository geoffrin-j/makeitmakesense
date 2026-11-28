import { useId, useState } from "react";

/** Modern physics visuals for Class 12 Physics (Dual Nature, Atoms, Nuclei, Semiconductors). Registered in visuals.tsx. */

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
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

/* ---------- Photoelectric effect ---------- */

const METALS: Record<string, [string, number]> = { cs: ["Caesium", 2.14], na: ["Sodium", 2.75], cu: ["Copper", 4.65], pt: ["Platinum", 5.65] };
const H_EV = 4.136e-15; // Planck's constant in eV s

export function Photoelectric() {
  const id = useId();
  const [metal, setMetal] = useState<"cs" | "na" | "cu" | "pt">("na");
  const [nu14, setNu14] = useState(8); // frequency in units of 10^14 Hz
  const [intensity, setIntensity] = useState(3); // 1–5
  const phi = METALS[metal][1];
  const E = H_EV * nu14 * 1e14; // photon energy, eV
  const nu0 = phi / H_EV / 1e14;
  const emits = E > phi;
  const K = emits ? E - phi : 0;
  const lambdaNm = 3e8 / (nu14 * 1e14) * 1e9;
  const electrons = emits ? intensity * 2 : 0;
  return (
    <div className="visual">
      <Choice label="Metal" options={[["cs", "Cs 2.14 eV"], ["na", "Na 2.75 eV"], ["cu", "Cu 4.65 eV"], ["pt", "Pt 5.65 eV"]]} value={metal} onChange={setMetal} />
      <svg viewBox="0 0 600 240" role="img" aria-label={`Light of frequency ${nu14} times ten to the fourteen hertz falls on ${METALS[metal][0].toLowerCase()}. ${emits ? `Electrons are emitted with maximum kinetic energy ${K.toFixed(2)} electronvolts.` : "No electrons are emitted: the photon energy is below the work function."}`}>
        <rect x={430} y={30} width={26} height={180} className="pe-plate" />
        <text x={443} y={232} className="v-label pe-big" textAnchor="middle">metal</text>
        {Array.from({ length: intensity + 1 }, (_, i) => (
          <line key={i} x1={40} y1={50 + i * 30} x2={420} y2={70 + i * 30} className="pe-light" />
        ))}
        <text x={40} y={30} className="v-label pe-big">light, λ ≈ {lambdaNm.toFixed(0)} nm</text>
        {Array.from({ length: electrons }, (_, i) => {
          const y = 45 + i * (160 / Math.max(electrons, 1));
          const len = 30 + 22 * Math.sqrt(K);
          return (
            <g key={i}>
              <circle cx={470 + len} cy={y} r={7} className="pe-electron" />
              <line x1={462} y1={y} x2={462 + len} y2={y} className="pe-track" />
            </g>
          );
        })}
      </svg>
      <div className="v-control">
        <label htmlFor={`${id}-nu`}>Frequency: {nu14.toFixed(1)} × 10¹⁴ Hz (photon energy {E.toFixed(2)} eV)</label>
        <input id={`${id}-nu`} type="range" min={3} max={16} step={0.5} value={nu14} onChange={(e) => setNu14(Number(e.target.value))} />
        <label htmlFor={`${id}-i`}>Intensity: {intensity}</label>
        <input id={`${id}-i`} type="range" min={1} max={5} step={1} value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Threshold frequency ν₀ = φ₀/h = <strong>{nu0.toFixed(1)} × 10¹⁴ Hz</strong>.{" "}
        {emits ? (
          <>
            K<sub>max</sub> = hν − φ₀ = <strong>{K.toFixed(2)} eV</strong>, stopping potential <strong>{K.toFixed(2)} V</strong>. Brighter light gives more electrons (more current), but the same K<sub>max</sub>.
          </>
        ) : (
          <>Below threshold: <strong>no electrons</strong>, however bright the light.</>
        )}
      </p>
    </div>
  );
}

/* ---------- Hydrogen energy levels and line spectra ---------- */

export function HydrogenLevels() {
  const [ni, setNi] = useState(3);
  const [nf, setNf] = useState(2);
  const En = (n: number) => -13.6 / (n * n);
  const valid = ni > nf;
  const dE = valid ? En(ni) - En(nf) : 0;
  const lam = valid ? 1240 / dE : 0;
  const region = lam < 400 ? "ultraviolet" : lam <= 700 ? "visible" : "infrared";
  const y = (E: number) => 36 + (-E / 13.6) * 266; // 0 eV at y=36, −13.6 eV at y=302
  const levels = [1, 2, 3, 4, 5, 6];
  const set = (which: "i" | "f", n: number) => (which === "i" ? setNi(n) : setNf(n));
  return (
    <div className="visual">
      <div className="v-control">
        <span className="v-label-text">Electron jumps from n =</span>
        <div className="sf-samples" role="group" aria-label="Initial level">
          {[2, 3, 4, 5, 6].map((n) => (
            <button key={n} type="button" className={`sf-sample ${n === ni ? "is-on" : ""}`} aria-pressed={n === ni} onClick={() => { set("i", n); if (nf >= n) setNf(n - 1); }}>{n}</button>
          ))}
        </div>
        <span className="v-label-text">down to n =</span>
        <div className="sf-samples" role="group" aria-label="Final level">
          {[1, 2, 3, 4, 5].filter((n) => n < ni).map((n) => (
            <button key={n} type="button" className={`sf-sample ${n === nf ? "is-on" : ""}`} aria-pressed={n === nf} onClick={() => set("f", n)}>{n}</button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 470 320" role="img" aria-label={`Energy levels of hydrogen. The electron drops from n = ${ni} (${En(ni).toFixed(2)} eV) to n = ${nf} (${En(nf).toFixed(2)} eV), emitting a photon of ${dE.toFixed(2)} eV, wavelength ${lam.toFixed(0)} nm, in the ${region}.`}>
        <line x1={110} y1={y(0)} x2={320} y2={y(0)} className="hl-level hl-free" />
        <text x={110} y={y(0) - 6} className="v-label hl-text">0 eV: free</text>
        {levels.map((n) => (
          <g key={n}>
            <line x1={110} y1={y(En(n))} x2={320} y2={y(En(n))} className={n === ni || n === nf ? "hl-level hl-on" : "hl-level"} />
            {n <= 3 && <text x={100} y={y(En(n)) + 9} className="v-label hl-text" textAnchor="end">n={n}</text>}
            {n <= 3 && <text x={330} y={y(En(n)) + 9} className="v-label hl-text">{En(n).toFixed(2).replace("-", "−")} eV</text>}
          </g>
        ))}
        {valid && (
          <g>
            <line x1={215} y1={y(En(ni))} x2={215} y2={y(En(nf)) - 12} className="hl-jump" />
            <polygon points={`215,${y(En(nf))} 206,${y(En(nf)) - 15} 224,${y(En(nf)) - 15}`} className="hl-jump-head" />
          </g>
        )}
      </svg>
      <p className="v-readout" aria-live="polite">
        E<sub>n</sub> = −13.6/n² eV. Photon energy hν = E<sub>{ni}</sub> − E<sub>{nf}</sub> = <strong>{dE.toFixed(2)} eV</strong>, wavelength λ = hc/ΔE ≈{" "}
        <strong>{lam.toFixed(0)} nm</strong>, in the <strong>{region}</strong>.
      </p>
    </div>
  );
}

/* ---------- Binding energy per nucleon ---------- */

/** Binding energy per nucleon (MeV) from the semi-empirical mass formula, with Z on the stability line. Good for A ≳ 20. */
function bePerNucleon(A: number): number {
  const Z = A / (1.98 + 0.0155 * A ** (2 / 3));
  const B = 15.75 * A - 17.8 * A ** (2 / 3) - 0.711 * (Z * Z) / A ** (1 / 3) - 23.7 * ((A - 2 * Z) ** 2) / A;
  return B / A;
}
// Measured values for light nuclei, where the formula is poor.
const LIGHT: [number, number, string][] = [[2, 1.11, "²H"], [3, 2.83, "³H"], [4, 7.07, "⁴He"], [6, 5.33, "⁶Li"], [12, 7.68, "¹²C"], [16, 7.98, "¹⁶O"]];

export function BindingEnergy() {
  const id = useId();
  const [A, setA] = useState(56);
  const X = (a: number) => 60 + (a / 240) * 500;
  const Y = (b: number) => 280 - (b / 9) * 250;
  const curve = Array.from({ length: 221 }, (_, i) => i + 20).map((a) => `${X(a).toFixed(1)},${Y(bePerNucleon(a)).toFixed(1)}`);
  const lightPt = LIGHT.find(([a]) => a === A);
  const value = lightPt ? lightPt[1] : A >= 20 ? bePerNucleon(A) : NaN;
  const named: Record<number, string> = { 56: "Iron-56: about the most tightly bound nucleus.", 238: "Uranium-238.", 235: "Uranium-235.", 120: "A ≈ 120: a typical fission fragment." };
  return (
    <div className="visual">
      <svg viewBox="0 0 600 340" role="img" aria-label={`Binding energy per nucleon against mass number. It rises steeply for light nuclei, peaks near iron-56 at about 8.8 MeV, and falls slowly to about 7.6 MeV for uranium. Selected: A = ${A}, about ${isNaN(value) ? "not shown" : value.toFixed(2)} MeV per nucleon.`}>
        <line x1={60} y1={280} x2={570} y2={280} className="v-axis" />
        <line x1={60} y1={280} x2={60} y2={20} className="v-axis" />
        {[2, 4, 6, 8].map((b) => (
          <g key={b}>
            <line x1={55} y1={Y(b)} x2={570} y2={Y(b)} className="v-guide" />
            <text x={54} y={Y(b) + 9} className="v-label be-text" textAnchor="end">{b}</text>
          </g>
        ))}
        {[0, 60, 120, 180, 240].map((a) => (
          <text key={a} x={X(a)} y={308} className="v-label be-text" textAnchor="middle">{a}</text>
        ))}
        <text x={315} y={336} className="v-label be-text" textAnchor="middle">mass number A</text>
        <text x={20} y={150} className="v-label be-text" textAnchor="middle" transform="rotate(-90 20 150)">MeV per nucleon</text>
        <rect x={X(0)} y={20} width={X(30) - X(0)} height={260} className="be-fusion" />
        <rect x={X(170)} y={20} width={X(240) - X(170)} height={260} className="be-fission" />
        <text x={X(15)} y={44} className="v-label be-text" textAnchor="middle">fusion</text>
        <text x={X(205)} y={44} className="v-label be-text" textAnchor="middle">fission</text>
        <polyline points={curve.join(" ")} className="v-curve" />
        {LIGHT.map(([a, b]) => <circle key={a} cx={X(a)} cy={Y(b)} r={5} className="be-point" />)}
        {!isNaN(value) && <circle cx={X(A)} cy={Y(value)} r={10} className="be-marker" />}
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Mass number A: {A}</label>
        <input id={id} type="range" min={2} max={240} step={1} value={A} onChange={(e) => setA(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {isNaN(value) ? (
          "For the lightest nuclei, choose A = 2, 3, 4, 6, 12 or 16 (measured values shown as dots)."
        ) : (
          <>
            Binding energy per nucleon ≈ <strong>{value.toFixed(2)} MeV</strong>
            {lightPt ? ` (${lightPt[2]})` : ""}. {named[A] ?? ""}{" "}
            {A < 30 ? "Light nuclei can release energy by fusing." : A > 170 ? "Heavy nuclei can release energy by splitting (fission)." : "In the flat middle region, nuclei are most stable."}
          </>
        )}
      </p>
    </div>
  );
}

/* ---------- Rectifier: half-wave, full-wave, capacitor filter ---------- */

export function Rectifier() {
  const [mode, setMode] = useState<"half" | "full">("half");
  const [filter, setFilter] = useState(false);
  const W = 560, x0 = 30, cycles = 2, amp = 60;
  const N = 400;
  const t = (i: number) => (i / N) * cycles; // in periods
  const vin = (i: number) => Math.sin(2 * Math.PI * t(i));
  const vout = (i: number) => (mode === "half" ? Math.max(0, vin(i)) : Math.abs(vin(i)));
  // Capacitor filter: charges to the peak, then discharges slowly (exponential, RC = 1.5 periods).
  const filtered: number[] = [];
  let v = 0;
  for (let i = 0; i <= N; i++) {
    const raw = vout(i);
    v = raw > v ? raw : v * Math.exp(-(cycles / N) / 1.5);
    filtered.push(v);
  }
  const X = (i: number) => x0 + (i / N) * W;
  const line = (f: (i: number) => number, base: number) =>
    Array.from({ length: N + 1 }, (_, i) => `${X(i).toFixed(1)},${(base - amp * f(i)).toFixed(1)}`).join(" ");
  return (
    <div className="visual">
      <Choice label="Rectifier" options={[["half", "Half-wave (1 diode)"], ["full", "Full-wave (2 diodes)"]]} value={mode} onChange={setMode} />
      <Choice label="Filter" options={[["off" as const, "No filter"], ["on" as const, "Capacitor filter"]]} value={filter ? "on" : "off"} onChange={(k) => setFilter(k === "on")} />
      <svg viewBox="0 0 620 330" role="img" aria-label={`Input: an alternating voltage. Output of a ${mode}-wave rectifier${filter ? " with a capacitor filter: a nearly steady voltage with a small ripple" : mode === "half" ? ": only the positive half cycles, with gaps" : ": every half cycle turned positive"}.`}>
        <text x={x0} y={22} className="v-label rc-text">input (AC)</text>
        <line x1={x0} y1={90} x2={x0 + W} y2={90} className="v-axis" />
        <polyline points={line(vin, 90)} className="v-curve" />
        <text x={x0} y={190} className="v-label rc-text">output across the load</text>
        <line x1={x0} y1={290} x2={x0 + W} y2={290} className="v-axis" />
        <polyline points={line(vout, 290)} className={filter ? "rc-faint" : "v-curve"} />
        {filter && <polyline points={line((i) => filtered[i], 290)} className="v-curve" />}
      </svg>
      <p className="v-readout" aria-live="polite">
        {mode === "half"
          ? "Half-wave: the diode conducts only when forward biased, so only alternate half cycles reach the load. Output pulses at the input frequency."
          : "Full-wave (centre-tap): each diode conducts in alternate half cycles, so both halves give current through the load in the same direction. Output pulses at twice the input frequency."}{" "}
        {filter && "The capacitor charges to the peak and discharges slowly through the load between peaks, smoothing the output to nearly steady DC with a small ripple."}
      </p>
    </div>
  );
}
