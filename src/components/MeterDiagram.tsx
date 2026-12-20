// Expedition Meter: a compact, self-labelled wire map of a mini-grid.
//
// What each part records, chosen for who uses it:
//  - Breaker monitor (board): energy per circuit and trips, so the operator
//    can find the faulty line and send a repair.
//  - Outlet monitor (connection): energy and hours with power at the socket,
//    so the operator can match use to top-ups and programs can see supply
//    where power is actually used.
//  - Operator's phone: top-ups and repairs; collects both monitors over
//    Bluetooth and syncs when a signal returns.
// Monitors read circuits and connections, never people.
// The supply is drawn as a plain incoming line so it fits any source.
// Coordinates are in a 310×252 viewBox (x from 38, y from -14). Shares .wire-map styles.

const CIRCUITS = [60, 110];
const FAULT = 1; // index of the tripped circuit

function BtRune({ x, y }: { x: number; y: number }) {
  return (
    <g className="map-bt" transform={`translate(${x} ${y}) scale(0.7)`}>
      <rect x="-11" y="-14" width="22" height="28" rx="5" />
      <path d="M-4 -7 L4 3 L0 7 V-7 L4 -3 L-4 7" />
    </g>
  );
}

function Caption({ x, y, title, sub, fault }: { x: number; y: number; title: string; sub?: string; fault?: boolean }) {
  return (
    <text x={x} y={y} textAnchor="middle" className={fault ? "meter-label meter-label-fault" : "meter-label"}>
      {title}
      {sub && (
        <tspan className="meter-sub" x={x} dy="11">
          {sub}
        </tspan>
      )}
    </text>
  );
}

export function MeterDiagram() {
  return (
    <div className="wire-map meter-map">
      <svg viewBox="38 -14 310 252" role="img" aria-labelledby="meter-map-title meter-map-desc">
        <title id="meter-map-title">How Expedition Meter reads a mini-grid</title>
        <desc id="meter-map-desc">
          The grid&apos;s supply feeds a distribution board. A breaker monitor on each circuit
          records energy and trips. An outlet monitor at each connection records energy and hours
          with power. One circuit has tripped and its connection has no power. Both monitors send
          readings over Bluetooth to the operator&apos;s phone, which logs top-ups and repairs and
          syncs when a signal returns.
        </desc>

        <defs>
          <pattern id="meter-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" className="map-dot" />
          </pattern>
        </defs>
        <rect x="38" y="-14" width="310" height="252" fill="url(#meter-dots)" />

        {/* wires */}
        <path className="wire wire-power" d="M44 83 H106" />
        {CIRCUITS.map((y, i) => (
          <path key={y} className={i === FAULT ? "wire wire-fault" : "wire wire-power"} d={`M162 ${y} H262`} />
        ))}
        <path className="wire wire-bt" d="M133 150 V185 H204" />
        <path className="wire wire-bt" d="M270 118 V185 H230" />

        {/* incoming supply: any source */}
        <text className="meter-label" x="44" y="75">SUPPLY</text>

        {/* board + breaker monitors */}
        <g className="icon">
          <rect x="96" y="20" width="74" height="130" rx="3" />
          <path className="bus" d="M106 36 V134" />
        </g>
        {CIRCUITS.map((y, i) => (
          <g key={y} className={i === FAULT ? "icon icon-fault" : "icon"}>
            <path d={`M106 ${y} H114 M136 ${y} H140`} />
            <rect x="114" y={y - 9} width="22" height="18" rx="2" />
            <path d={i === FAULT ? `M125 ${y} V${y + 6}` : `M125 ${y} V${y - 6}`} />
            <rect x="140" y={y - 7} width="22" height="14" rx="2" />
            <path d={`M143 ${y} H147 L149 ${y - 4} L152 ${y + 4} L154 ${y} H159`} />
          </g>
        ))}
        <text className="meter-label meter-label-fault" x="151" y="138" textAnchor="middle">TRIP</text>
        <Caption x={133} y={0} title="BREAKER MONITOR" sub="kWh per circuit · trips" />

        {/* outlet monitors + connections */}
        {CIRCUITS.map((y, i) => (
          <g key={y} className={i === FAULT ? "icon icon-fault" : "icon"}>
            <rect x="262" y={y - 8} width="16" height="16" rx="2" />
            <circle cx="267" cy={y} r="1.5" />
            <circle cx="273" cy={y} r="1.5" />
            <path d={`M278 ${y} H290 M286 ${y - 2} L310 ${y - 20} L334 ${y - 2}`} />
            <rect x="290" y={y - 2} width="40" height="22" />
            <rect x="305" y={y + 8} width="10" height="12" />
          </g>
        ))}
        <Caption x={290} y={0} title="OUTLET MONITOR" sub="kWh · hours with power" />
        <text className="meter-label meter-label-fault" x="310" y="142" textAnchor="middle">NO POWER</text>

        {/* operator's phone */}
        <g className="icon">
          <rect x="204" y="162" width="26" height="46" rx="5" />
          <rect x="208" y="168" width="18" height="32" rx="1.5" />
        </g>
        <line className="map-rule" x1="211" y1="176" x2="223" y2="176" />
        <line className="map-rule" x1="211" y1="183" x2="223" y2="183" />
        <rect className="map-fill-fault" x="211" y="189" width="12" height="4" />
        <BtRune x={168} y={185} />
        <BtRune x={250} y={185} />
        <Caption x={217} y={222} title="OPERATOR'S PHONE" sub="top-ups · repairs · syncs on signal" />
      </svg>
    </div>
  );
}
