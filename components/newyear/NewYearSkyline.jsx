import React from "react";

/*
 * Mumbai and Dubai on one waterfront, drawn for the New Year overlay: Gateway of
 * India, the Bandra-Worli Sea Link, Burj Khalifa and Burj Al Arab.
 * Each landmark is drawn around x = 0 with the waterline at y = 0.
 * `.ny-on` marks lights that come on at midnight.
 */
const GOLD = "#FFAE00";
const MINT = "#B6F8DD";
const PAPER = "#EFE8E0";
const BODY = "#0A1A0F";
const EDGE = "#244A2C";

const range = (n) => Array.from({ length: n }, (_, i) => i);
const noise = (i, k) => {
  const v = Math.sin(i * 91.17 + k * 47.31) * 24634.6345;
  return v - Math.floor(v);
};

function Gateway() {
  const arch = (cx, w, spring, top) => `M${cx - w},-8 V${-spring} C${cx - w},${-spring - (top - spring) * 0.6} ${cx - w * 0.35},${-top + 3} ${cx},${-top} C${cx + w * 0.35},${-top + 3} ${cx + w},${-spring - (top - spring) * 0.6} ${cx + w},${-spring} V-8 Z`;
  const turret = (x, h) => (<g key={x} transform={`translate(${x} 0)`}>
   <path d={`M-6,-8 V${-h} H6 V-8`} fill={BODY}/>
   <path d={`M-8,${-h} H8 M-6,${-h * 0.72} H6 M-6,${-h * 0.42} H6`}/>
   <path d={`M-7,${-h} C-9,${-h - 9} -3,${-h - 13} 0,${-h - 17} C3,${-h - 13} 9,${-h - 9} 7,${-h} Z M0,${-h - 17} V${-h - 24}`} fill={BODY}/>
  </g>);
  return (<g stroke={GOLD} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
   <path d="M-86,-8 V-88 H-40 V-104 H40 V-88 H86 V-8 Z" fill={BODY}/>
   <path d="M-86,-80 H-40 M40,-80 H86 M-40,-96 H40 M-86,-74 H-40 M40,-74 H86" strokeWidth="1"/>
   {/* carved screens above the side arches */}
   <path d={range(6).map((i) => `M${-82 + i * 7},-88 v-6 M${47 + i * 7},-88 v-6`).join(" ")} strokeWidth="1"/>
   <path className="ny-on" d={`${arch(0, 21, 46, 82)} ${arch(-63, 12, 34, 58)} ${arch(63, 12, 34, 58)}`} fill={GOLD} stroke="none"/>
   <path d={`${arch(0, 21, 46, 82)} ${arch(-63, 12, 34, 58)} ${arch(63, 12, 34, 58)}`}/>
   <path d={`${arch(0, 27, 48, 90)}`} strokeWidth="1"/>
   {[-86, -40, 40, 86].map((x) => turret(x, Math.abs(x) === 40 ? 116 : 96))}
   <path d="M-98,-8 H98 V-4 H-98 Z M-106,-4 H106 V0 H-106 Z" fill={BODY}/>
  </g>);
}

function Pylon({ x, reach }) {
  return (<g transform={`translate(${x} 0)`} strokeLinecap="round" strokeLinejoin="round" fill="none">
   <path d={range(11).map((i) => `M0,${-192 + i * 7} L${-reach + i * reach * 0.085},-34 M0,${-192 + i * 7} L${reach - i * reach * 0.085},-34`).join(" ")} stroke={PAPER} strokeOpacity="0.6" strokeWidth="0.9"/>
   <path d="M-15,0 L-19,-36 L-3,-122 V-204 H3 V-122 L19,-36 L15,0 H8 L11,-36 L0,-104 L-11,-36 L-8,0 Z" fill={BODY} stroke={GOLD} strokeWidth="1.6"/>
   <circle className="ny-on" cx="0" cy="-209" r="2.6" fill={GOLD}/>
  </g>);
}

function Deck({ from, to }) {
  const n = Math.floor((to - from) / 34);
  return (<g>
   <path d={range(n).map((i) => `M${from + 17 + i * 34},-28 V0`).join(" ")} stroke={GOLD} strokeOpacity="0.55" strokeWidth="2"/>
   <path d={`M${from},-34 H${to} V-28 H${from} Z`} fill={BODY} stroke={GOLD} strokeWidth="1.4"/>
   <g className="ny-on" fill={PAPER}>
    {range(Math.floor((to - from) / 17)).map((i) => <circle key={i} cx={from + 9 + i * 17} cy="-37" r="1.4"/>)}
   </g>
  </g>);
}

// Setbacks climb in a spiral, so the two sides step in at different heights: [half width, height]
const RIGHT = [[37, 62], [31, 112], [26, 160], [21, 206], [16, 250], [11, 290], [7, 324], [4, 350]];
const LEFT = [[37, 84], [31, 136], [26, 184], [21, 228], [16, 270], [11, 308], [7, 338], [4, 350]];

function BurjKhalifa() {
  const side = (steps, s) => steps.map(([w, h], i) => `${i ? `L${s * w},${-steps[i - 1][1]} ` : `L${s * w},0 `}L${s * w},${-h + 4} Q${s * w},${-h} ${s * (w - 3)},${-h}`).join(" ");
  const back = [...LEFT].reverse();
  const leftUp = back
    .map(([w, h], i) => {
    const below = back[i + 1]?.[1] ?? 0;
    return `L${-(w - 3)},${-h} Q${-w},${-h} ${-w},${-h + 4} L${-w},${-below}`;
  })
    .join(" ");
  const bays = [...RIGHT.slice(1).map(([w], i) => `M${w},0 V${-RIGHT[i][1]}`), ...LEFT.slice(1).map(([w], i) => `M${-w},0 V${-LEFT[i][1]}`)];
  // Lit floors, kept inside the tower at each height
  const width = (steps, y) => steps.find(([, h]) => h > y + 6)?.[0] ?? 0;
  return (<g strokeLinejoin="round" strokeLinecap="round" fill="none">
   <path d={`M0,0 ${side(RIGHT, 1)} L1.5,-366 L0,-408 L-1.5,-366 ${leftUp} Z`} fill={BODY} stroke={GOLD} strokeWidth="1.7"/>
   <path d={bays.join(" ")} stroke={GOLD} strokeOpacity="0.45" strokeWidth="1"/>
   <path d={[40, 98, 172, 238, 298].map((y) => `M${-width(LEFT, y)},${-y} H${width(RIGHT, y)}`).join(" ")} stroke={GOLD} strokeWidth="1.4"/>
   <path className="ny-on" d={range(40).map((i) => {
      const y = 10 + i * 8.2;
      return `M${-width(LEFT, y) + 3},${-y} H${width(RIGHT, y) - 3}`;
    }).join(" ")} stroke={GOLD} strokeWidth="1.6" strokeDasharray="3 3.4"/>
   <circle className="ny-on" cx="0" cy="-408" r="3" fill={PAPER}/>
  </g>);
}

function BurjAlArab() {
  // x of the sail's curved edge at height h
  const edge = (h) => 88 * Math.sqrt(Math.max(0, 1 - (h / 216) ** 1.9));
  const sail = range(28).map((i) => `L${edge(i * 8).toFixed(1)},${-(12 + i * 7.55).toFixed(1)}`).join(" ");
  return (<g strokeLinejoin="round" strokeLinecap="round" fill="none">
   <path d="M-34,0 L-26,-12 H104 L112,0 Z" fill={BODY} stroke={GOLD} strokeWidth="1.4"/>
   <path d={`M-4,-12 ${sail} L-4,-216 Z`} fill={BODY} stroke={PAPER} strokeWidth="1.7"/>
   <path className="ny-on" d={`M10,-14 ${range(26).map((i) => `L${Math.max(10, edge(i * 8) - 16).toFixed(1)},${-(14 + i * 7).toFixed(1)}`).join(" ")} L10,-190 Z`} fill={MINT} fillOpacity="0.3"/>
   <path d={range(12).map((i) => `M10,${-(26 + i * 15)} H${(edge((14 + i * 15) * 1.06) - 7).toFixed(1)}`).join(" ")} stroke={PAPER} strokeOpacity="0.5" strokeWidth="1"/>
   {/* mast and cross bracing */}
   <path d="M-10,-12 V-222 L-4,-250 L2,-222 V-12 Z" fill={BODY} stroke={GOLD} strokeWidth="1.6"/>
   <path d="M2,-16 L76,-78 M2,-82 L68,-134 M2,-146 L48,-184" stroke={GOLD} strokeWidth="1.5"/>
   {/* helipad */}
   <path d="M44,-190 L62,-198" stroke={GOLD} strokeWidth="1.5"/>
   <ellipse cx="66" cy="-201" rx="17" ry="3.6" fill={BODY} stroke={GOLD} strokeWidth="1.6"/>
   <circle className="ny-on" cx="-4" cy="-253" r="2.6" fill={PAPER}/>
  </g>);
}

/** Quiet buildings behind the landmarks. They run past both ends so wide screens have no gap. */
function Blocks({ from, to, max, seed }) {
  const blocks = [];
  for (let x = from, i = seed; x < to; i++) {
    const w = 20 + noise(i, 1) * 24;
    blocks.push({ x, w, h: max * (0.3 + noise(i, 2) * 0.7), i });
    x += w + (noise(i, 3) > 0.75 ? 10 : 0);
  }
  return (<g>
   <path d={blocks.map((b) => `M${b.x.toFixed(1)},0 V${-b.h.toFixed(1)} h${b.w.toFixed(1)} V0`).join(" ")} fill="#08140B" stroke={EDGE} strokeWidth="1.4"/>
   <path className="ny-on" d={blocks.flatMap((b) => range(5).filter((k) => noise(b.i, k + 5) > 0.35).map((k) => `M${(b.x + 5 + noise(b.i, k + 11) * (b.w - 12)).toFixed(1)},${-(8 + noise(b.i, k + 17) * (b.h - 16)).toFixed(1)} v-4`)).join(" ")} stroke={GOLD} strokeOpacity="0.8" strokeWidth="2.4"/>
  </g>);
}

const VIEWS = {
  wide: { id: "ny-skyline-wide", width: 1600, height: 440 },
  tall: { id: "ny-skyline-tall", width: 760, height: 440 },
};

/** The skyline and its reflection. `tall` packs the four landmarks together for narrow screens. */
export function Skyline({ view }) {
  const { id, width, height } = VIEWS[view];
  return (<div className={`ny-city ny-city--${view}`} aria-hidden="true">
   <svg className="ny-city__up" viewBox={`0 ${-height} ${width} ${height}`}>
    <g id={id}>
     {view === "wide" ? (<>
       <Blocks from={-900} to={2500} max={88} seed={1}/>
       <Deck from={400} to={1030}/>
       <Pylon x={560} reach={138}/>
       <Pylon x={846} reach={138}/>
       <g transform="translate(236 0) scale(1.2)"><Gateway /></g>
       <g transform="translate(1150 0)"><BurjKhalifa /></g>
       <g transform="translate(1360 0)"><BurjAlArab /></g>
      </>) : (<>
       <Blocks from={-120} to={880} max={92} seed={60}/>
       <Deck from={196} to={476}/>
       <Pylon x={330} reach={122}/>
       <g transform="translate(116 0)"><Gateway /></g>
       <g transform="translate(518 0)"><BurjKhalifa /></g>
       <g transform="translate(626 0) scale(0.94)"><BurjAlArab /></g>
      </>)}
    </g>
   </svg>
   <svg className="ny-city__down" viewBox={`0 0 ${width} ${height}`}>
    <use href={`#${id}`} transform="scale(1 -1)"/>
   </svg>
  </div>);
}

/** Drawn bursts for visitors who prefer reduced motion. */
export function StillFireworks() {
  const burst = (cx, cy, r, color) => (<path key={`${cx}-${cy}`} d={range(28).map((i) => {
      const a = (i / 28) * Math.PI * 2;
      const [x, y, out] = [Math.cos(a), Math.sin(a), r * (i % 2 ? 1 : 0.72)];
      return `M${(cx + x * r * 0.3).toFixed(1)},${(cy + y * r * 0.3).toFixed(1)} L${(cx + x * out).toFixed(1)},${(cy + y * out).toFixed(1)}`;
    }).join(" ")} stroke={color}/>);
  return (<svg className="ny-still" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" strokeWidth="1.8" strokeLinecap="round" fill="none" aria-hidden="true">
   {burst(140, 130, 90, GOLD)}
   {burst(870, 120, 104, MINT)}
   {burst(330, 330, 54, PAPER)}
   {burst(690, 320, 60, GOLD)}
  </svg>);
}

