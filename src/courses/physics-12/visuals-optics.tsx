import { useId, useState } from "react";

/** Optics visuals for Class 12 Physics (Ray Optics, Wave Optics). Registered in visuals.tsx. */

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

const fmt = (v: number) => (Math.abs(v) >= 100 ? v.toFixed(0) : v.toFixed(1)).replace("-", "−");

/* ---------- Thin lens: object distance → image (Cartesian sign convention) ---------- */

export function LensRays() {
  const id = useId();
  const [kind, setKind] = useState<"convex" | "concave">("convex");
  const [d, setD] = useState(30); // object distance in cm (u = −d)
  const f = kind === "convex" ? 10 : -10;
  const u = -d;
  const near = kind === "convex" && Math.abs(d - 10) < 0.25;
  const v = near ? Infinity : 1 / (1 / f + 1 / u);
  const m = near ? Infinity : v / u;
  const S = 6; // px per cm
  const X0 = 310, Y0 = 150, H = 6; // lens at X0, axis at Y0, object height 6 cm
  const ox = X0 + u * S, oy = Y0 - H * S;
  const real = isFinite(v) && v > 0;
  const ix = isFinite(v) ? X0 + v * S : 0, iy = isFinite(m) ? Y0 - m * H * S : 0;
  const F2 = X0 + f * S; // second focal point
  const lensPath =
    kind === "convex"
      ? `M ${X0} ${Y0 - 95} Q ${X0 + 16} ${Y0} ${X0} ${Y0 + 95} Q ${X0 - 16} ${Y0} ${X0} ${Y0 - 95} Z`
      : `M ${X0 - 9} ${Y0 - 95} L ${X0 + 9} ${Y0 - 95} Q ${X0 + 1} ${Y0} ${X0 + 9} ${Y0 + 95} L ${X0 - 9} ${Y0 + 95} Q ${X0 - 1} ${Y0} ${X0 - 9} ${Y0 - 95} Z`;
  // Ray 1: parallel to the axis, then through (convex) or away from (concave) the second focus.
  const slope1 = (Y0 - oy) / (F2 - X0); // after the lens: from (X0, oy) towards (F2, Y0)
  const ray1End = { x: 640, y: oy + slope1 * (640 - X0) };
  // Ray 2: through the optical centre, undeviated.
  const slope2 = (Y0 - oy) / (X0 - ox);
  const ray2End = { x: 640, y: Y0 + slope2 * (640 - X0) };
  let nature = "";
  if (near) nature = "The object is at F: the rays come out parallel, and the image is at infinity.";
  else if (real) nature = `Real and inverted, ${Math.abs(m) > 1.02 ? "magnified" : Math.abs(m) < 0.98 ? "diminished" : "the same size"}, on the far side of the lens.`;
  else nature = `Virtual and erect, ${Math.abs(m) > 1.02 ? "magnified" : "diminished"}, on the same side as the object.`;
  return (
    <div className="visual">
      <Choice label="Lens" options={[["convex", "Convex (f = +10 cm)"], ["concave", "Concave (f = −10 cm)"]]} value={kind} onChange={setKind} />
      <svg viewBox="0 0 640 300" role="img" aria-label={`A ${kind} lens of focal length ${fmt(f)} cm with an object ${d} cm in front of it. ${nature}`}>
        <line x1={0} y1={Y0} x2={640} y2={Y0} className="v-axis" />
        <path d={lensPath} className="op-lens" />
        {[-1, 1].map((s) => (
          <g key={s}>
            <circle cx={X0 + s * 10 * S} cy={Y0} r={4} className="op-focus" />
            <text x={X0 + s * 10 * S} y={Y0 + 40} className="v-label op-small" textAnchor="middle">{s < 0 ? "F₁" : "F₂"}</text>
          </g>
        ))}
        {/* object */}
        <line x1={ox} y1={Y0} x2={ox} y2={oy} className="op-object" />
        <polygon points={`${ox},${oy - 4} ${ox - 7},${oy + 10} ${ox + 7},${oy + 10}`} className="op-object-head" />
        {/* rays before the lens */}
        <line x1={ox} y1={oy} x2={X0} y2={oy} className="op-ray" />
        <line x1={ox} y1={oy} x2={ray2End.x} y2={ray2End.y} className="op-ray" />
        {/* ray 1 after the lens */}
        <line x1={X0} y1={oy} x2={ray1End.x} y2={ray1End.y} className="op-ray" />
        {/* virtual: extend the rays backwards */}
        {!real && isFinite(v) && (
          <>
            <line x1={X0} y1={oy} x2={ix} y2={iy} className="op-ray-back" />
            <line x1={ox} y1={oy} x2={ix} y2={iy} className="op-ray-back" />
          </>
        )}
        {isFinite(v) && Math.abs(ix - X0) < 330 && Math.abs(iy - Y0) < 150 && (
          <>
            <line x1={ix} y1={Y0} x2={ix} y2={iy} className={real ? "op-image" : "op-image op-virtual"} />
            <polygon points={`${ix},${iy + (iy < Y0 ? -4 : 4)} ${ix - 7},${iy + (iy < Y0 ? 10 : -10)} ${ix + 7},${iy + (iy < Y0 ? 10 : -10)}`} className="op-image-head" />
          </>
        )}
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Object distance: {d} cm (u = −{d} cm)</label>
        <input id={id} type="range" min={4} max={45} step={1} value={d} onChange={(e) => setD(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {isFinite(v) ? (
          <>
            v = <strong>{fmt(v)} cm</strong>, m = v/u = <strong>{fmt(m)}</strong>. {nature}
          </>
        ) : (
          nature
        )}
      </p>
    </div>
  );
}

/* ---------- Critical angle and total internal reflection ---------- */

const MEDIA: Record<string, [string, number]> = { water: ["Water", 1.33], glass: ["Glass", 1.5], diamond: ["Diamond", 2.42] };

export function CriticalAngle() {
  const id = useId();
  const [med, setMed] = useState<"water" | "glass" | "diamond">("glass");
  const [i, setI] = useState(30);
  const n = MEDIA[med][1];
  const ic = (Math.asin(1 / n) * 180) / Math.PI;
  const s = n * Math.sin((i * Math.PI) / 180);
  const tir = s >= 1;
  const r = tir ? 90 : (Math.asin(s) * 180) / Math.PI;
  const P = { x: 320, y: 150 }, L = 140;
  const rad = (a: number) => (a * Math.PI) / 180;
  const inc = { x: P.x - L * Math.sin(rad(i)), y: P.y + L * Math.cos(rad(i)) };
  const refl = { x: P.x + L * Math.sin(rad(i)), y: P.y + L * Math.cos(rad(i)) };
  const refr = { x: P.x + L * Math.sin(rad(r)), y: P.y - L * Math.cos(rad(r)) };
  return (
    <div className="visual">
      <Choice label="Denser medium" options={[["water", "Water"], ["glass", "Glass"], ["diamond", "Diamond"]]} value={med} onChange={setMed} />
      <svg viewBox="0 0 640 300" role="img" aria-label={`Light in ${MEDIA[med][0].toLowerCase()} meets the surface with air at ${i} degrees. ${tir ? "It is totally internally reflected." : `It refracts into air at ${r.toFixed(0)} degrees.`} Critical angle ${ic.toFixed(1)} degrees.`}>
        <rect x={0} y={P.y} width={640} height={150} className="op-medium" />
        <text x={14} y={P.y - 14} className="v-label op-small">air</text>
        <text x={14} y={P.y + 44} className="v-label op-small">{MEDIA[med][0].toLowerCase()} (n = {n})</text>
        <line x1={P.x} y1={P.y - 130} x2={P.x} y2={P.y + 140} className="v-guide" />
        <line x1={inc.x} y1={inc.y} x2={P.x} y2={P.y} className="op-ray" />
        <line x1={P.x} y1={P.y} x2={refl.x} y2={refl.y} className={tir ? "op-ray" : "op-ray op-weak"} />
        {!tir && <line x1={P.x} y1={P.y} x2={refr.x} y2={refr.y} className="op-ray" />}
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Angle of incidence inside the {MEDIA[med][0].toLowerCase()}: {i}°</label>
        <input id={id} type="range" min={0} max={85} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Critical angle: sin i<sub>c</sub> = 1/n, so i<sub>c</sub> = <strong>{ic.toFixed(1)}°</strong>.{" "}
        {tir ? (
          <>i &gt; i<sub>c</sub>: <strong>total internal reflection</strong>. No light gets out.</>
        ) : (
          <>Refracted into air at <strong>{r.toFixed(1)}°</strong>, bent away from the normal; a little light is also reflected.</>
        )}
      </p>
    </div>
  );
}

/* ---------- Young's double-slit experiment: fringe pattern ---------- */

const COLOURS: Record<string, [string, number, string]> = {
  red: ["Red", 650, "#d32f2f"],
  green: ["Green", 530, "#2e7d32"],
  violet: ["Violet", 420, "#6a1b9a"],
};

export function Ydse() {
  const id = useId();
  const [col, setCol] = useState<"red" | "green" | "violet">("green");
  const [d, setD] = useState(0.5); // slit separation, mm
  const [D, setDist] = useState(1.0); // screen distance, m
  const lam = COLOURS[col][1] * 1e-9;
  const beta = (lam * D) / (d * 1e-3); // m
  const betaMm = beta * 1000;
  const W = 600, H = 120, mmPerPx = 0.02; // screen shows ±6 mm
  const xs = Array.from({ length: W }, (_, i) => (i - W / 2) * mmPerPx);
  return (
    <div className="visual">
      <Choice label="Colour of light" options={[["red", "Red 650 nm"], ["green", "Green 530 nm"], ["violet", "Violet 420 nm"]]} value={col} onChange={setCol} />
      <svg viewBox={`0 0 ${W} ${H + 50}`} role="img" aria-label={`Interference fringes for ${COLOURS[col][0].toLowerCase()} light with slit separation ${d} mm and screen distance ${D} m. Fringe width ${betaMm.toFixed(2)} mm.`}>
        <rect x={0} y={0} width={W} height={H} fill="#0b0b12" />
        {xs.map((x, i) => {
          const phase = (Math.PI * x) / betaMm; // intensity ∝ cos²(πx/β)
          const I = Math.cos(phase) ** 2;
          return <rect key={i} x={i} y={0} width={1.2} height={H} fill={COLOURS[col][2]} opacity={I} />;
        })}
        <line x1={W / 2} y1={H} x2={W / 2} y2={H + 12} className="v-axis" />
        <text x={W / 2} y={H + 42} className="v-label op-small" textAnchor="middle">centre (bright)</text>
      </svg>
      <div className="v-control">
        <label htmlFor={`${id}-d`}>Slit separation d: {d.toFixed(2)} mm</label>
        <input id={`${id}-d`} type="range" min={0.2} max={1.0} step={0.05} value={d} onChange={(e) => setD(Number(e.target.value))} />
        <label htmlFor={`${id}-D`}>Screen distance D: {D.toFixed(1)} m</label>
        <input id={`${id}-D`} type="range" min={0.5} max={2.0} step={0.1} value={D} onChange={(e) => setDist(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Fringe width β = λD/d = <strong>{betaMm.toFixed(2)} mm</strong>. Slits further apart → narrower fringes; a farther screen or a longer wavelength → wider fringes.
      </p>
    </div>
  );
}

/* ---------- Two polaroids: Malus's law ---------- */

export function Malus() {
  const id = useId();
  const [theta, setTheta] = useState(30);
  const I1 = 0.5; // after the first polaroid, as a fraction of the unpolarised intensity
  const I2 = I1 * Math.cos((theta * Math.PI) / 180) ** 2;
  const disc = (cx: number, angle: number, label: string) => (
    <g>
      <circle cx={cx} cy={110} r={70} className="op-polaroid" />
      <line
        x1={cx - 60 * Math.sin((angle * Math.PI) / 180)}
        y1={110 - 60 * Math.cos((angle * Math.PI) / 180)}
        x2={cx + 60 * Math.sin((angle * Math.PI) / 180)}
        y2={110 + 60 * Math.cos((angle * Math.PI) / 180)}
        className="op-pass-axis"
      />
      <text x={cx} y={210} className="v-label op-small" textAnchor="middle">{label}</text>
    </g>
  );
  return (
    <div className="visual">
      <svg viewBox="0 0 600 230" role="img" aria-label={`Two polaroids with pass axes ${theta} degrees apart. The light leaving the second is ${(I2 * 100).toFixed(0)} percent of the original unpolarised intensity.`}>
        <rect x={10} y={95} width={90} height={30} className="op-beam" opacity={1} />
        {disc(190, 0, "P₁")}
        <rect x={260} y={95} width={80} height={30} className="op-beam" opacity={0.5} />
        {disc(410, theta, "P₂")}
        <rect x={480} y={95} width={110} height={30} className="op-beam" opacity={Math.max(0.03, I2)} />
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Angle between the pass axes: {theta}°</label>
        <input id={id} type="range" min={0} max={180} step={5} value={theta} onChange={(e) => setTheta(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        After P₁: half the unpolarised intensity, I₀/2. After P₂: I = (I₀/2) cos²θ = <strong>{(I2 * 100).toFixed(1)}%</strong> of the original.
        {theta === 90 && " Crossed polaroids: no light gets through."}
      </p>
    </div>
  );
}
