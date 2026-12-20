import { fallbackOrder, optionalPath } from "@/content/site";

// Wire map of how records leave the phone: the phone sits in the middle and
// animated wires run out to each path home. Numbers follow the fallback order;
// the satellite is an optional add-on, marked "+".
// Coordinates are in a 640×560 viewBox.

function Badge({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <g className="map-badge" transform={`translate(${x} ${y})`}>
      <rect x="-14" y="-14" width="28" height="28" />
      <text textAnchor="middle" dominantBaseline="central">{children}</text>
    </g>
  );
}

function Label({ x, y, lines, anchor = "middle" }: { x: number; y: number; lines: string[]; anchor?: "start" | "middle" | "end" }) {
  return (
    <text className="map-label" x={x} y={y} textAnchor={anchor}>
      {lines.map((l, i) => (
        <tspan key={l} x={x} dy={i === 0 ? 0 : 15}>{l}</tspan>
      ))}
    </text>
  );
}

export function SyncMap() {
  return (
    <div className="wire-map sync-map">
      <p className="fallback-title">Where a project can&apos;t wait, the app falls back in this order:</p>

      <svg viewBox="0 0 640 560" role="img" aria-labelledby="sync-map-title sync-map-desc">
        <title id="sync-map-title">How records leave the phone</title>
        <desc id="sync-map-desc">
          A phone in the center holds sealed records. Wires run to a cell tower for mobile data and
          SMS, to a second phone over Bluetooth, to the depot, and to a signed code that travels with
          the goods. An optional wire runs to a satellite.
        </desc>

        <defs>
          <pattern id="map-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" className="map-dot" />
          </pattern>
        </defs>
        <rect width="640" height="560" fill="url(#map-dots)" />

        {/* ---------- wires (drawn first, under the icons) ---------- */}
        <path className="wire" d="M262 214 H180 V150 H118" />
        <path className="wire wire-optional" d="M378 200 H540 V132" />
        <path className="wire" d="M378 330 H532" />
        <path className="wire" d="M350 388 V516 H424" />
        <path className="wire" d="M290 388 V466 H168" />

        {/* ---------- central phone ---------- */}
        <g className="icon">
          <rect x="260" y="170" width="120" height="220" rx="16" />
          <rect x="270" y="190" width="100" height="176" rx="4" />
          <line x1="306" y1="180" x2="334" y2="180" />
          <line x1="306" y1="378" x2="334" y2="378" />
        </g>
        {/* app screen */}
        <text className="map-screen-title" x="280" y="210">LEDGER</text>
        <line className="map-rule" x1="278" y1="218" x2="362" y2="218" />
        {[232, 252, 272, 292].map((y) => (
          <g key={y}>
            <rect className="map-fill" x="280" y={y - 5} width="8" height="8" />
            <line className="map-rule" x1="294" y1={y - 1} x2="356" y2={y - 1} />
          </g>
        ))}
        <rect className="map-pill" x="280" y="316" width="80" height="34" rx="3" />
        <text className="map-pill-text" x="320" y="330" textAnchor="middle">14 SEALED</text>
        <text className="map-pill-text" x="320" y="342" textAnchor="middle">SYNC ON SIGNAL</text>

        {/* ---------- 1 & 2: cell tower ---------- */}
        <g className="icon">
          <path d="M100 66 L80 172 M100 66 L120 172 M86 140 H114 M90 112 H110 M84 156 L116 140 M88 128 L112 112" />
          <path d="M84 60 a22 22 0 0 0 0 26 M116 60 a22 22 0 0 1 0 26 M74 52 a36 36 0 0 0 0 42 M126 52 a36 36 0 0 1 0 42" />
        </g>
        <Badge x={44} y={84}>1</Badge>
        <Badge x={44} y={120}>2</Badge>
        <Label x={100} y={200} lines={["CELL TOWER", "MOBILE DATA · SMS"]} />

        {/* ---------- + optional: satellite ---------- */}
        <g className="icon icon-optional">
          <rect x="528" y="78" width="24" height="30" />
          <rect x="484" y="84" width="40" height="18" />
          <rect x="556" y="84" width="40" height="18" />
          <path d="M497 84 V102 M510 84 V102 M569 84 V102 M582 84 V102" />
          <path d="M540 108 V122 M528 132 a12 10 0 0 0 24 0 Z" />
        </g>
        <Badge x={612} y={60}>+</Badge>
        <Label x={540} y={42} lines={["SATELLITE", "OPTIONAL"]} />

        {/* ---------- 3: Bluetooth, second phone ---------- */}
        <g className="icon">
          <rect x="534" y="284" width="52" height="94" rx="9" />
          <rect x="541" y="296" width="38" height="70" rx="2" />
        </g>
        {/* Bluetooth rune on the wire */}
        <g className="map-bt" transform="translate(455 330)">
          <rect x="-13" y="-17" width="26" height="34" rx="6" />
          <path d="M-5 -8 L5 4 L0 9 V-9 L5 -4 L-5 8" />
        </g>
        <Badge x={612} y={300}>3</Badge>
        <Label x={560} y={400} lines={["PHONE TO PHONE", "BLUETOOTH"]} />

        {/* ---------- 4: depot ---------- */}
        <g className="icon">
          <path d="M424 492 L474 460 L524 492" />
          <rect x="430" y="492" width="88" height="50" />
          <rect x="460" y="510" width="28" height="32" />
          <path d="M460 520 H488 M460 530 H488" />
        </g>
        <Badge x={548} y={470}>4</Badge>
        <Label x={474} y={444} lines={["DEPOT"]} />

        {/* ---------- 5: signed code ---------- */}
        <g className="icon">
          <rect x="112" y="440" width="54" height="54" />
        </g>
        {/* QR-like code */}
        <g className="map-fill">
          <rect x="118" y="446" width="14" height="14" />
          <rect x="146" y="446" width="14" height="14" />
          <rect x="118" y="474" width="14" height="14" />
          <rect x="138" y="466" width="6" height="6" />
          <rect x="148" y="476" width="6" height="6" />
          <rect x="138" y="482" width="6" height="6" />
          <rect x="154" y="466" width="6" height="6" />
          <rect x="136" y="448" width="6" height="6" />
        </g>
        <Badge x={88} y={420}>5</Badge>
        <Label x={139} y={520} lines={["SIGNED CODE", "TRAVELS WITH GOODS"]} />
      </svg>

      <ol className="map-key">
        {fallbackOrder.map((f, i) => (
          <li key={f.title}>
            <span className="num">{i + 1}</span>
            <div>
              <strong>{f.title}</strong>
              <p>{f.body}</p>
            </div>
          </li>
        ))}
        <li className="map-key-extra">
          <span className="num">+</span>
          <div>
            <strong>{optionalPath.title}</strong>
            <p>{optionalPath.body}</p>
          </div>
        </li>
      </ol>
    </div>
  );
}
