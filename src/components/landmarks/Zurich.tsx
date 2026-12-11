/*
 * Zürich — ETH Zurich main building (plus optional small Grossmünster).
 * Placement contract (viewBox units, see Landscape.tsx):
 *   ETH main building: x 168–298, sits on ground at y = 312, top no higher than y = 262.
 *   Optional Grossmünster: x 100–165, base y ≈ 326, ≤ 30 tall. The river starts at (120, 336).
 *   Alps, foothills and Lake Zurich are drawn by the scene, not here.
 */

/** Short vertical strokes (window rows) as a single path: one stroke per x, from y to y + h. */
const strokes = (xs: number[], y: number, h: number) => xs.map((x) => `M${x},${y}v${h}`).join("");
const range = (from: number, to: number, step: number) => {
    const out: number[] = [];
    for (let x = from; x <= to + 0.001; x += step) out.push(+x.toFixed(2));
    return out;
};

// ETH west facade, symmetric about CX.
const CX = 233;
const BASE = 303; // top of the Polyterrasse, where the building stands
// wing windows (both wings), skipping the pavilions and central block
const wingXs = [...range(184.5, 210, 3.2), ...range(256, 281.5, 3.2)];

export default function Zurich() {
    return (
        <g>
            {/* ───────────── Grossmünster, at the lake's end ───────────── */}
            <g>
                {/* nave + choir, low pitched roof seen from above */}
                <path className="b-roof" d="M121,317 L125,313.5 L155,313.5 L159,317 Z" />
                <rect className="b-wall" x="121" y="317" width="38" height="9" />
                <rect className="b-shade" x="119" y="318" width="2" height="8" />
                <path className="b-line" d="M124,324v-4.5M150,324v-4.5M154,324v-4.5" />
                {/* twin towers: square shafts, octagonal belfry, domed helm with a small spike */}
                {[133, 142.5].map((x) => (
                    <g key={x}>
                        <rect className="b-shade" x={x - 1} y="305" width="1" height="21" />
                        <rect className="b-wall" x={x} y="305" width="5" height="21" />
                        <path className="b-line" d={`M${x},313h5M${x},305.5h5`} />
                        <rect className="b-dark" x={x + 1.8} y="307" width="1.4" height="3" />
                        <path className="acc-stone" d={`M${x + 0.6},305 v-1.6 h3.8 v1.6 Z`} />
                        <path className="acc-copper" d={`M${x + 0.3},303.4 C${x + 0.1},300.6 ${x + 2.3},300.2 ${x + 2.5},298 C${x + 2.7},300.2 ${x + 4.9},300.6 ${x + 4.7},303.4 Z`} />
                        <path className="b-line-strong" d={`M${x + 2.5},298.4v-2.2`} />
                    </g>
                ))}
                <rect className="b-win" x="152" y="320" width="1.2" height="2.6" />
            </g>

            {/* ───────────── ETH main building ───────────── */}

            {/* Polyterrasse: walkable top seen from above, rusticated retaining wall, balustrade */}
            <path className="b-roof" d={`M168,${BASE} L172,299.5 L294,299.5 L298,${BASE} Z`} />
            <rect className="acc-stone" x="166" y={BASE} width="134" height={312 - BASE} />
            <path className="b-line" d={`M166,${BASE + 4.5}h134`} />
            <path className="b-line-strong" d={`M166,${BASE}h134`} />
            {/* stair gap in the terrace front, centred on the dome */}
            <rect className="b-dark" x={CX - 7} y={BASE + 1} width="14" height="8" />
            <path className="b-line" d={strokes(range(CX - 6, CX + 6, 2), BASE + 1.5, 7)} />

            {/* wings: hipped roofs (lit planes from above) and long facades */}
            <path className="b-roof" d="M176,288 L179,284.5 L287,284.5 L290,288 Z" />
            <rect className="b-wall" x="176" y="288" width="114" height="11.5" />
            <path className="b-line" d="M176,291.6h114M176,295.6h114" />
            <path className="b-line" d={strokes(wingXs, 288.8, 2.2)} />
            <path className="b-line" d={strokes(wingXs, 292.6, 2.4)} />
            <path className="b-line" d={strokes(wingXs, 296.4, 2.4)} />

            {/* end pavilions, projecting slightly with their own hipped roofs */}
            {[170, 284].map((x) => (
                <g key={x}>
                    <path className="b-roof" d={`M${x},287 L${x + 2.5},283.5 L${x + 9.5},283.5 L${x + 12},287 Z`} />
                    <rect className="b-shade" x={x - 1.2} y="287.6" width="1.2" height="11.9" />
                    <rect className="b-wall" x={x} y="287" width="12" height="12.5" />
                    <path className="b-line" d={`M${x},291.4h12M${x},295.4h12`} />
                    <path className="b-line" d={strokes([x + 3, x + 6, x + 9], 288.2, 2.4) + strokes([x + 3, x + 6, x + 9], 292.4, 2.4)} />
                    <rect className="b-dark" x={x + 4.6} y="296" width="2.8" height="3.5" />
                </g>
            ))}

            {/* central block: wide projecting front with giant pilasters, attic above */}
            <path className="b-roof" d={`M${CX - 20},283 L${CX - 17},280.5 L${CX + 17},280.5 L${CX + 20},283 Z`} />
            <rect className="b-shade" x={CX - 21.5} y="283.6" width="1.5" height="15.9" />
            <rect className="b-wall" x={CX - 20} y="283" width="40" height="16.5" />
            <path className="b-line" d={`M${CX - 20},284.4h40M${CX - 20},293.8h40`} />
            <path className="b-line" d={strokes([CX - 17, CX - 14, CX + 14, CX + 17], 286.4, 6.2)} />
            {/* rounded centre: a shallow half-cylinder whose top reads as an arc from above */}
            <path className="b-roof" d={`M${CX - 11},284 Q${CX},288.6 ${CX + 11},284 L${CX + 11},283 Q${CX},280.6 ${CX - 11},283 Z`} />
            <path className="acc-stone" d={`M${CX - 11},284 Q${CX},288.6 ${CX + 11},284 V299.5 H${CX - 11} Z`} />
            <path className="b-line-strong" d={`M${CX - 11},284 Q${CX},288.6 ${CX + 11},284`} />
            {/* colonnade: columns follow the curve, shorter towards the middle where the arc dips */}
            <path className="b-dark" d={`M${CX - 9},294.5 Q${CX},297 ${CX + 9},294.5 V299.5 H${CX - 9} Z`} />
            <path
                className="b-line"
                d={[-9, -6, -3, 0, 3, 6, 9]
                    .map((dx) => {
                        const top = 285.2 + 3.4 * (1 - (dx / 11) ** 2);
                        return `M${CX + dx},${top.toFixed(2)}V294.6`;
                    })
                    .join("")}
            />
            <rect className="b-win" x={CX - 1} y="296.2" width="2" height="2.6" />

            {/* drum with paired pilasters, shallow copper dome, lantern */}
            <rect className="b-shade" x={CX - 11} y="273.5" width="2" height="7.5" />
            <rect className="b-wall" x={CX - 9} y="273.5" width="20" height="7.5" />
            <path className="b-line" d={strokes([CX - 6.5, CX - 3, CX + 3, CX + 6.5], 274.5, 5.6)} />
            <path className="b-line" d={`M${CX - 11},273.8h22`} />
            <rect className="b-dark" x={CX - 1} y="275" width="2" height="4" />
            <path className="acc-copper" d={`M${CX - 12},273.8 C${CX - 11.5},268.2 ${CX - 5.5},266 ${CX},266 C${CX + 5.5},266 ${CX + 11.5},268.2 ${CX + 12},273.8 Z`} />
            <path className="b-line" d={`M${CX - 4.5},266.6 Q${CX - 6.5},270 ${CX - 6.8},273.6M${CX + 4.5},266.6 Q${CX + 6.5},270 ${CX + 6.8},273.6M${CX},266.1V273.6`} />
            <rect className="b-wall" x={CX - 1.6} y="263.6" width="3.2" height="2.6" />
            <path className="acc-copper" d={`M${CX - 2},263.8 Q${CX},262.2 ${CX + 2},263.8 Z`} />

            {/* a few lit windows */}
            <rect className="b-win" x="196.5" y="292.6" width="1.1" height="2.4" />
            <rect className="b-win" x="268.4" y="288.8" width="1.1" height="2.2" />
            <rect className="b-win" x="277.9" y="296.4" width="1.1" height="2.4" />
        </g>
    );
}
