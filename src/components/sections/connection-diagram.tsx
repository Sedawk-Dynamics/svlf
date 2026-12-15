const people = ["Individuals", "Farmers", "Small businesses"];
const institutions = ["Banks", "NBFCs"];
const PETAL = "M0 0 C-19 -15 -22 -43 0 -80 C22 -43 19 -15 0 0Z";

function Lotus({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[-78, 78, -52, 52, -26, 26, 0].map((a) => (
        <path
          key={a}
          d={PETAL}
          transform={`rotate(${a}) scale(${(1 - Math.abs(a) / 260).toFixed(2)})`}
          fill={a === 0 ? "#fbd739" : Math.abs(a) < 60 ? "#f0ae19" : "#b97506"}
          stroke="#0c2140"
          strokeWidth="3"
        />
      ))}
    </g>
  );
}

function Connection({ d, delay, gold }: { d: string; delay: number; gold?: boolean }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" />
      <path
        d={d}
        pathLength={100}
        className="flow-pulse"
        style={{ animationDelay: `${delay}s` }}
        stroke={gold ? "#fbd739" : "#fff"}
        strokeWidth="2.5"
      />
    </g>
  );
}

function Node({ x, y, w, label }: { x: number; y: number; w: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y - 30} width={w} height={60} rx={30} fill="#143055" stroke="#fff" strokeOpacity="0.28" />
      <text x={x + w / 2} y={y + 7} textAnchor="middle" fill="#fff" fontSize="20" fontWeight="500">
        {label}
      </text>
    </g>
  );
}

const description =
  "Diagram: individuals, farmers and small businesses connect through SVL Finance to banks and NBFCs";

/** Shows how the company works. It is a concept, not live data. */
export function ConnectionDiagram() {
  return (
    <figure>
      <svg viewBox="-2 0 1204 400" className="hidden h-auto w-full md:block" role="img" aria-label={description}>
        {people.map((p, i) => {
          const y = 60 + i * 140;
          return (
            <g key={p}>
              <Connection d={`M220 ${y} C380 ${y} 400 200 520 200`} delay={-i * 1.1} />
              <Node x={0} y={y} w={220} label={p} />
            </g>
          );
        })}
        {institutions.map((p, i) => {
          const y = 120 + i * 160;
          return (
            <g key={p}>
              <Connection d={`M680 200 C800 200 840 ${y} 980 ${y}`} delay={-0.6 - i * 1.4} gold />
              <Node x={980} y={y} w={220} label={p} />
            </g>
          );
        })}
        <circle cx="600" cy="200" r="112" fill="none" stroke="#f0ae19" strokeOpacity="0.35" strokeDasharray="2 9" strokeWidth="3" />
        <circle cx="600" cy="200" r="88" fill="#0c2140" stroke="#f0ae19" strokeWidth="1.5" />
        <Lotus x={600} y={214} scale={0.82} />
        <text x="600" y="246" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="600">
          SVL Finance
        </text>
      </svg>

      <svg viewBox="-2 0 364 620" className="mx-auto h-auto w-full max-w-sm md:hidden" role="img" aria-label={description}>
        {people.map((p, i) => {
          const y = 34 + i * 76;
          const x = [0, 190, 85][i];
          const w = [160, 170, 190][i];
          const cx = x + w / 2;
          return (
            <g key={p}>
              <Connection d={`M${cx} ${y + 30} C${cx} ${y + 130} 180 ${y + 80} 180 296`} delay={-i * 1.1} />
              <Node x={x} y={y} w={w} label={p} />
            </g>
          );
        })}
        {institutions.map((p, i) => {
          const cx = 80 + i * 200;
          return (
            <g key={p}>
              <Connection d={`M180 464 C180 520 ${cx} 490 ${cx} 550`} delay={-0.6 - i * 1.4} gold />
              <Node x={cx - 80} y={580} w={160} label={p} />
            </g>
          );
        })}
        <circle cx="180" cy="380" r="84" fill="#0c2140" stroke="#f0ae19" strokeWidth="1.5" />
        <Lotus x={180} y={394} scale={0.8} />
        <text x="180" y="426" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="600">
          SVL Finance
        </text>
      </svg>
      <figcaption className="mt-8 text-center text-sm text-white/70">
        SVL Finance is a facilitator and does not lend money directly.
      </figcaption>
    </figure>
  );
}
