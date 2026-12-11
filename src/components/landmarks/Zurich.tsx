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
const wingXs = [...range(184.4, 214, 2.7), ...range(252, 281.7, 2.7)];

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

            {/* ── long wings: four storeys, dark low-pitched slate roof, arched ground floor ── */}
            <path className="b-shade" d="M181,281.6 L183,279 L283,279 L285,281.6 Z" />
            <rect className="b-wall" x="181" y="281.6" width="104" height="17.9" />
            <path className="b-line-strong" d="M181,282h104" />
            <path className="b-line" d="M181,286.4h104M181,290.4h104M181,294.4h104" />
            <path className="b-dark" opacity="0.85" d={wingXs.map((x) => `M${x - 0.5},283h1v2h-1ZM${x - 0.5},287.1h1v2.4h-1ZM${x - 0.5},291.1h1v2.4h-1Z`).join("")} />
            <rect className="acc-stone" x="181" y="294.4" width="104" height="5.1" />
            <path className="b-dark" d={wingXs.map((x) => `M${x - 0.55},299v-2.4a0.55,0.55 0 0 1 1.1,0v2.4Z`).join("")} />

            {/* ── corner pavilions: a touch taller, own hipped roofs, rusticated corners ── */}
            {[170, 284].map((x) => (
                <g key={x}>
                    <path className="b-shade" d={`M${x - 0.4},280.4 L${x + 2},277.6 L${x + 10},277.6 L${x + 12.4},280.4 Z`} />
                    <rect className="b-shade" x={x - 1.2} y="281" width="1.2" height="18.5" />
                    <rect className="b-wall" x={x} y="280.4" width="12" height="19.1" />
                    <path className="b-line-strong" d={`M${x},280.8h12`} />
                    <path className="b-line" d={`M${x},285.6h12M${x},290h12M${x},294.4h12M${x + 0.7},281v13.4M${x + 11.3},281v13.4`} />
                    <path className="b-dark" opacity="0.85" d={[x + 3.2, x + 6, x + 8.8].map((wx) => `M${wx - 0.5},282h1v2.5h-1ZM${wx - 0.5},286.5h1v2.5h-1ZM${wx - 0.5},290.9h1v2.5h-1Z`).join("")} />
                    <rect className="acc-stone" x={x} y="294.4" width="12" height="5.1" />
                    <path className="b-dark" d={[x + 3.2, x + 6, x + 8.8].map((wx) => `M${wx - 0.55},299v-2.6a0.55,0.55 0 0 1 1.1,0v2.6Z`).join("")} />
                </g>
            ))}

            {/* ── central risalit: tall block, flat attic, giant columns, three arched windows over three arched doors ── */}
            <rect className="b-shade" x={CX - 17.4} y="274.4" width="1.4" height="25.1" />
            <rect className="b-wall" x={CX - 16} y="274" width="32" height="25.5" />
            {/* attic + heavy cornice */}
            <rect className="b-roof" x={CX - 16.6} y="272.6" width="33.2" height="1.4" />
            <path className="b-line-strong" d={`M${CX - 16.6},274h33.2M${CX - 16},277.4h32`} />
            <path className="b-line" d={`M${CX - 16},276.2h32M${CX - 16},288.6h32M${CX - 16},294.4h32`} />
            {/* giant columns across the upper storeys */}
            <path className="b-line" d={strokes([CX - 14, CX - 10.5, CX - 7, CX - 3.5, CX + 3.5, CX + 7, CX + 10.5, CX + 14], 277.6, 10.8)} />
            <path className="b-line" opacity="0.6" d={strokes([CX - 15.2, CX + 15.2], 274.2, 25.2)} />
            {/* three tall arched windows of the piano nobile */}
            <path className="b-dark" d={[CX - 5.25, CX, CX + 5.25].map((wx) => `M${wx - 1.1},285.6v-4a1.1,1.1 0 0 1 2.2,0v4Z`).join("")} />
            <path className="b-win" opacity="0.7" d={`M${CX - 1.1},285.6v-4a1.1,1.1 0 0 1 2.2,0v4Z`} />
            <path className="b-dark" opacity="0.85" d={[CX - 12.2, CX - 8.7, CX + 8.7, CX + 12.2].map((wx) => `M${wx - 0.5},280.6h1v2.6h-1Z`).join("")} />
            {/* balcony row */}
            <path className="b-dark" opacity="0.85" d={[CX - 12.2, CX - 8.7, CX - 5.25, CX, CX + 5.25, CX + 8.7, CX + 12.2].map((wx) => `M${wx - 0.5},289.6h1v2.6h-1Z`).join("")} />
            {/* rusticated base with three arched doors */}
            <rect className="acc-stone" x={CX - 16} y="294.4" width="32" height="5.1" />
            <path className="b-dark" d={[CX - 5.25, CX, CX + 5.25].map((wx) => `M${wx - 1.1},299.5v-3a1.1,1.1 0 0 1 2.2,0v3Z`).join("")} />
            <rect className="b-win" opacity="0.6" x={CX - 0.8} y="297.2" width="1.6" height="2.3" />
            {/* flagpole */}
            <path className="b-line" opacity="0.7" d={`M${CX},272.6V264`} />

            {/* a few lit windows */}
            <rect className="b-win" x="194.9" y="287.1" width="1" height="2.4" />
            <rect className="b-win" x="262.9" y="283" width="1" height="2" />
            <rect className="b-win" x="275.3" y="291.1" width="1" height="2.4" />
        </g>
    );
}
