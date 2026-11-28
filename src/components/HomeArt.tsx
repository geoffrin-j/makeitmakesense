/** Home page picture: questions the lessons answer, as chat bubbles on a soft blob, with a handwritten note. */
export function HomeArt() {
  return (
    <div className="home-art" aria-hidden="true">
      <svg viewBox="0 0 420 380" className="home-art-svg">
        <path className="ha-blob" d="M214 22c72-6 150 30 176 98 26 66 6 150-46 196-52 46-140 66-210 40C64 330 18 262 22 188 26 112 72 62 124 40c28-12 58-16 90-18z" />
        <path className="ha-blob-2" d="M40 300c-20-30-18-70 8-88 22-15 52-2 62 22 12 28-6 64-30 76-14 6-30 2-40-10z" />
        <g className="ha-sparks">
          <path d="M352 40l10-18M372 58l18-8M340 30l-2-20" />
        </g>
        <text x="48" y="60" className="ha-note">
          Guess first!
        </text>
        <path className="ha-note-arrow" d="M104 72c18 20 28 34 30 58m-10-8 10 10 8-12" />
        <g transform="translate(104 118)">
          <rect className="ha-bubble-light" width="262" height="62" rx="20" />
          <path className="ha-bubble-light" d="M22 58l-8 22 26-18z" />
          <text x="20" y="28" className="ha-label">
            Why does a spinning skater
          </text>
          <text x="20" y="48" className="ha-label">
            speed up when she pulls in?
          </text>
        </g>
        <g transform="translate(150 212)">
          <rect className="ha-bubble-dark" width="232" height="62" rx="20" />
          <path className="ha-bubble-dark" d="M208 58l12 22-30-18z" />
          <text x="20" y="28" className="ha-label-dark">
            Angular momentum
          </text>
          <text x="20" y="48" className="ha-label-dark">
            stays the same: L = Iω
          </text>
        </g>
        <g transform="translate(92 300)">
          <rect className="ha-bubble-yellow" width="188" height="46" rx="18" />
          <text x="20" y="29" className="ha-label-yellow">
            2H₂ + O₂ → 2H₂O
          </text>
        </g>
      </svg>
    </div>
  );
}
