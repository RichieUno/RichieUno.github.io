/*
 * San Francisco — Golden Gate Bridge (+ Marin headland), optional tiny SF skyline, Stanford.
 * Placement contract (viewBox units, see Landscape.tsx):
 *   Water level for the bridge: y = 258. The ocean's right coast is at x ≈ 1401 there.
 *   Marin headland: a small hill rising out of the water at x 1222–1278 (draw it here).
 *   Golden Gate: north end on the headland ≈ x 1252, south end on the coast ≈ x 1404,
 *     deck around y = 248, tower tops no higher than y = 188.
 *   Optional SF skyline (e.g. Transamerica Pyramid): x 1408–1440, base y ≈ 270, ≤ 30 tall.
 *   Stanford (Hoover Tower, Memorial Church, Main Quad arcade, palms): x 1440–1592, ground at y = 322,
 *     top no higher than y = 240.
 */

// ── Golden Gate geometry: side spans 36 / 35, main span 81 (≈ 2.3×) ──
const N_END = 1252;
const S_END = 1404;
const TOWERS = [1288, 1369];
const WATER = 258;
const TOP = 226; // tower tops
const SADDLE = 227.5; // where the main cable rests on the towers

// deck: a gentle arch, 248.6 at the ends, ≈ 247.1 at mid-span
const deckY = (x: number) => {
    const t = (x - N_END) / (S_END - N_END);
    return 248.6 - 6 * t * (1 - t);
};
// quadratic Bézier y for a symmetric-in-x cable segment
const quadY = (x: number, x0: number, x1: number, y0: number, yc: number, y1: number) => {
    const t = (x - x0) / (x1 - x0);
    return (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * yc + t * t * y1;
};
const MAIN_CTRL = 264; // main-span sag: lowest point ≈ 245.8, just above the deck
const SIDE_CTRL = 242;
const cableY = (x: number) => {
    const [a, b] = TOWERS;
    if (x < a) return quadY(x, N_END, a, deckY(N_END) - 0.4, SIDE_CTRL, SADDLE);
    if (x > b) return quadY(x, b, S_END, SADDLE, SIDE_CTRL, deckY(S_END) - 0.4);
    return quadY(x, a, b, SADDLE, MAIN_CTRL, SADDLE);
};

const f = (n: number) => +n.toFixed(2);

// vertical suspender cables, one path
const SUSPENDERS = (() => {
    let d = "";
    for (let x = N_END + 3; x < S_END - 1; x += 2.6) {
        if (TOWERS.some((t) => Math.abs(x - t) < 3)) continue;
        const top = cableY(x);
        const bot = deckY(x) - 0.2;
        if (bot - top > 0.5) d += `M${f(x)},${f(top)}V${f(bot)}`;
    }
    return d;
})();

const DECK = `M${N_END},${deckY(N_END)} Q1328,245.6 ${S_END},${deckY(S_END)} L${S_END},${deckY(S_END) + 1.3} Q1328,246.9 ${N_END},${deckY(N_END) + 1.3} Z`;

// Art-deco tower: two legs stepping in on the outside in three stages, joined by portal struts.
function Tower({ cx }: { cx: number }) {
    const gap = 0.85; // half the inner gap, constant
    const stages: [number, number, number][] = [
        // [bottom y, top y, outer half-width]
        [WATER, 242, 2.7],
        [242, 234, 2.45],
        [234, TOP + 1, 2.2],
    ];
    const leg = (s: 1 | -1) =>
        stages
            .map(([y0, y1, w], i) => {
                const o = cx + s * w;
                const inn = cx + s * gap;
                return `${i ? "L" : "M"}${f(inn)},${y0} L${f(o)},${y0} L${f(o)},${y1} L${f(inn)},${y1}`;
            })
            .join(" ") + " Z";
    return (
        <g>
            {/* pier */}
            <rect className="b-shade" x={cx - 3.4} y={WATER - 2.2} width="6.8" height="2.2" />
            <path className="acc-orange" d={`${leg(-1)} ${leg(1)}`} />
            {/* portal struts (the one under the deck plus three above) and the crown */}
            {[250.5, 242.3, 234.3].map((y) => (
                <rect key={y} className="acc-orange" x={cx - 2.4} y={y - 0.9} width="4.8" height="1.4" />
            ))}
            <rect className="acc-orange" x={cx - 2.4} y={TOP} width="4.8" height="1.5" />
            {/* recessed fluting, in shade on the left of each leg */}
            <path
                className="b-dark"
                opacity="0.55"
                d={`M${f(cx - 2.1)},${WATER - 2.2} h0.5 V${TOP + 2} h-0.4 Z M${f(cx + 1.0)},${WATER - 2.2} h0.4 V${TOP + 2} h-0.3 Z`}
            />
        </g>
    );
}

// ── Stanford Main Quad arcade: repeating round arches, one big central portal ──
const ARCADE_L = 1452;
const ARCADE_R = 1590;
const GROUND = 322;
const ARCHES = (() => {
    let d = "";
    const arch = (cx: number, w: number, top: number) => {
        const r = w / 2;
        d += `M${f(cx - r)},${GROUND} V${f(top + r)} A${r},${r} 0 0 1 ${f(cx + r)},${f(top + r)} V${GROUND} Z `;
    };
    for (let x = ARCADE_L + 3.2; x < ARCADE_R - 2; x += 5.4) {
        if (Math.abs(x - 1515) < 6) continue;
        arch(x, 3.2, 312.2);
    }
    arch(1515, 7, 309.6);
    return d;
})();

// Canary Island date palm: stout straight trunk, full round crown of arching fronds.
// (x, base) = foot of the trunk, h = trunk height, s = size (1 ≈ near), lean = top offset in x.
// [angle° (0 = right, 90 = up), length, droop] — outer fronds long and arching down, inner ones short
const FRONDS: [number, number, number][] = [
    [-40, 0.8, 0.5], [-8, 1, 0.55], [25, 1, 0.4], [58, 0.85, 0.2], [90, 0.6, 0.05],
    [122, 0.85, 0.2], [155, 1, 0.4], [188, 1, 0.55], [220, 0.8, 0.5],
];
function Palm({ x, base, h, s = 1, lean = 0 }: { x: number; base: number; h: number; s?: number; lean?: number }) {
    const tx = x + lean;
    const ty = base - h;
    const r = 5.4 * s;
    const fronds = FRONDS.map(([a, len, droop]) => {
        const dx = Math.cos((a * Math.PI) / 180);
        const dy = -Math.sin((a * Math.PI) / 180);
        const l = r * len;
        const ex = tx + dx * l;
        const ey = ty + dy * l * 0.6 + r * droop;
        const cx = tx + dx * l * 0.55;
        const cy = ty + dy * l * 0.7 - r * 0.25;
        return `M${f(tx)},${f(ty)} Q${f(cx)},${f(cy)} ${f(ex)},${f(ey)}`;
    }).join(" ");
    return (
        <g>
            <path className="palm" strokeWidth={f(1.15 * s)} d={`M${x},${base} Q${f(x + lean * 0.2)},${f(base - h * 0.5)} ${f(tx)},${f(ty)}`} />
            <path className="palm" strokeWidth={f(0.62 * s)} d={fronds} />
            <circle className="palm" cx={tx} cy={f(ty + 0.2 * s)} r={f(0.7 * s)} strokeWidth={f(1.3 * s)} />
        </g>
    );
}

export default function SanFrancisco() {
    return (
        <g>
            {/* ── Marin headland ── */}
            <path
                className="b-shade"
                d="M1220,258 C1226,252 1230,239 1237,238 C1244,237 1248,243 1254,248 C1262,254 1272,257 1280,258 Z"
            />
            <path className="b-wall" opacity="0.6" d="M1237,238 C1244,237 1248,243 1254,248 C1262,254 1272,257 1280,258 L1262,258 C1256,252 1246,244 1237,238 Z" />

            {/* ── Golden Gate Bridge ── */}
            {/* south approach: the steel arch over Fort Point, and the anchorage on the shore */}
            <rect className="b-shade" x="1395.2" y="255.2" width="5" height="2.8" />
            <path className="acc-orange-line" strokeWidth="0.6" d="M1391,258 Q1397.5,247.6 1404,258" />
            <path className="acc-orange-line" strokeWidth="0.3" d="M1393,254.4V248.8 M1395.5,251.6V248.7 M1399.5,251.6V248.7 M1402,254.4V248.8" />
            <rect className="b-wall" x="1401.5" y="247.6" width="4" height="4.5" />

            <path className="acc-orange-line" strokeWidth="0.22" opacity="0.75" d={SUSPENDERS} />
            {TOWERS.map((cx) => (
                <Tower key={cx} cx={cx} />
            ))}
            <path className="acc-orange" d={DECK} />
            <path className="b-shade" opacity="0.7" d={`M${N_END},${deckY(N_END) + 1.3} Q1328,246.9 ${S_END},${deckY(S_END) + 1.3} L${S_END},${deckY(S_END) + 1.8} Q1328,247.4 ${N_END},${deckY(N_END) + 1.8} Z`} />
            {/* main cable: side spans down to the anchorages, deep catenary between the towers */}
            <path
                className="acc-orange-line"
                strokeWidth="0.7"
                d={`M${N_END},${f(deckY(N_END) - 0.4)} Q1270,${SIDE_CTRL} ${TOWERS[0]},${SADDLE} Q1328.5,${MAIN_CTRL} ${TOWERS[1]},${SADDLE} Q1386.5,${SIDE_CTRL} ${S_END},${f(deckY(S_END) - 0.4)}`}
            />
            {/* faint deck lights */}
            {[1262, 1300, 1318, 1340, 1356, 1386].map((x) => (
                <circle key={x} className="b-win" cx={x} cy={f(deckY(x) + 0.3)} r="0.35" />
            ))}

            {/* ── SF skyline hint: Transamerica Pyramid, Salesforce Tower ── */}
            <g opacity="0.9">
                <rect className="b-wall" x="1409" y="264" width="4.5" height="6" />
                <rect className="b-wall" x="1421.5" y="261" width="3.5" height="9" />
                <rect className="b-wall" x="1433" y="262.5" width="4" height="7.5" />
                <rect className="b-wall" x="1437" y="265.5" width="3" height="4.5" />
                {/* Transamerica: slim pyramid with the elevator "wings" */}
                <path
                    className="b-roof"
                    d="M1415.6,270 L1417.2,256.5 L1416.9,256.5 L1417.1,254.6 L1417.6,254.6 L1418.2,248 L1418.8,254.6 L1419.3,254.6 L1419.5,256.5 L1419.2,256.5 L1420.8,270 Z"
                />
                {/* Salesforce Tower: tall obelisk with a rounded crown */}
                <path className="b-roof" d="M1426.6,270 L1427,248 Q1428.6,242.6 1430.2,248 L1430.6,270 Z" />
                <path className="b-line" d="M1427.2,246.6 H1430" />
                <rect className="b-win" x="1422.3" y="264" width="0.8" height="0.8" />
                <rect className="b-win" x="1434.4" y="265.5" width="0.8" height="0.8" />
            </g>

            {/* ── Stanford ── */}
            {/* palms in the Quad and behind the buildings, partly hidden */}
            <Palm x={1489} base={306} h={20} s={0.8} lean={-0.4} />
            <Palm x={1541} base={306} h={17} s={0.75} lean={0.4} />
            <Palm x={1580} base={306} h={19} s={0.8} lean={0.3} />
            <Palm x={1458} base={306} h={16} s={0.7} lean={-0.3} />

            {/* Hoover Tower: buff sandstone shaft, open carillon level, balustraded deck, red-tile dome */}
            <path className="acc-sand-shade" d="M1562.2,305 V268.6 L1564,267 V305 Z" />
            <rect className="acc-sand" x="1564" y="266" width="8" height="39" />
            <path className="acc-sand-shade" opacity="0.5" d="M1565.2,304 V269 h0.4 V304 Z M1570.4,304 V269 h0.4 V304 Z" />
            <rect className="acc-sand-light" x="1563.6" y="265.2" width="8.8" height="1" />
            <path
                className="b-dark"
                d="M1564.9,265 V258.6 A0.8,0.8 0 0 1 1566.5,258.6 V265 Z M1567.2,265 V258.6 A0.8,0.8 0 0 1 1568.8,258.6 V265 Z M1569.5,265 V258.6 A0.8,0.8 0 0 1 1571.1,258.6 V265 Z"
            />
            <rect className="acc-sand" x="1563.2" y="256.4" width="9.6" height="1.2" />
            {/* deck balustrade */}
            <path
                className="acc-sand-light"
                d="M1563.3,255 h9.4 v0.5 h-9.4 Z M1563.5,255.4 h0.35 v1 h-0.35 Z M1565.3,255.4 h0.35 v1 h-0.35 Z M1567.1,255.4 h0.35 v1 h-0.35 Z M1568.6,255.4 h0.35 v1 h-0.35 Z M1570.4,255.4 h0.35 v1 h-0.35 Z M1572.2,255.4 h0.35 v1 h-0.35 Z"
            />
            <rect className="acc-sand" x="1565.2" y="251" width="5.6" height="4" />
            <rect className="acc-sand-shade" x="1565.2" y="251" width="1" height="4" />
            <path className="acc-tile" d="M1564.9,251.2 Q1565.2,245.2 1568,244.6 Q1570.8,245.2 1571.1,251.2 Z" />
            <rect className="acc-sand-light" x="1567.4" y="242.6" width="1.2" height="2.2" />
            <path className="acc-tile" d="M1567.2,242.8 L1568,240.6 L1568.8,242.8 Z" />

            {/* Memorial Church: gabled facade, mosaic under the gable, three round arches */}
            <path className="acc-sand-shade" d="M1500,306 V285 L1496.8,282.2 V303 Z" />
            <path className="acc-tile" d="M1515,274.4 L1499,285.6 L1495.8,282.8 L1511.8,271.6 Z" />
            <path className="acc-sand" d="M1500,306 V285 L1515,274.8 L1530,285 V306 Z" />
            <path className="acc-tile" d="M1499,285.6 L1515,274.4 L1531,285.6 L1530,286.2 L1515,275.8 L1500,286.2 Z" />
            <path className="acc-gold" d="M1503.4,293 V286.4 L1515,278.4 L1526.6,286.4 V293 Z" />
            <rect className="acc-sand-light" x="1500" y="293" width="30" height="1.1" />
            <path
                className="b-dark"
                d="M1511.6,305 V297.6 A3.4,3.4 0 0 1 1518.4,297.6 V305 Z M1505.6,305 V299.6 A1.8,1.8 0 0 1 1509.2,299.6 V305 Z M1520.8,305 V299.6 A1.8,1.8 0 0 1 1524.4,299.6 V305 Z"
            />
            <rect className="b-win" x="1514.2" y="301" width="1.6" height="4" opacity="0.7" />

            {/* Main Quad arcade: long buff sandstone row of round arches under a red-tile roof */}
            <path className="acc-sand-shade" d="M1452,308 V322 L1448.8,319.6 V305.6 Z" />
            <path className="acc-tile" d="M1452,308.2 L1448.8,305.6 L1450.4,303.8 L1590,303.8 L1591,308.2 Z" />
            <rect className="acc-sand" x={ARCADE_L} y="308" width={ARCADE_R - ARCADE_L} height={GROUND - 308} />
            <rect className="acc-sand-light" x={ARCADE_L} y="308" width={ARCADE_R - ARCADE_L} height="0.9" />
            <path className="b-dark" d={ARCHES} />

            {/* the Oval: elliptical lawn in front of the Quad */}
            <ellipse className="b-roof" opacity="0.3" cx="1515" cy="328.5" rx="21" ry="4" />

            {/* Palm Drive: two rows converging on the Oval, farther palms higher and smaller */}
            <Palm x={1491} base={325} h={12.5} s={0.62} lean={0.2} />
            <Palm x={1471} base={329} h={17.5} s={0.8} lean={-0.3} />
            <Palm x={1446} base={335} h={24} s={0.98} lean={-0.6} />
            <Palm x={1539} base={325} h={12.5} s={0.62} lean={-0.2} />
            <Palm x={1559} base={329} h={17.5} s={0.8} lean={0.3} />
            <Palm x={1586} base={335} h={24} s={0.98} lean={0.5} />
        </g>
    );
}
