/*
 * Aachen — Aachen Cathedral + RWTH Super C.
 * Placement contract (viewBox units, see Landscape.tsx):
 *   Cathedral: x 890–968, ground at y = 322, top no higher than y = 252.
 *   Super C: x 988–1052, ground at y = 322, top no higher than y = 280.
 *   The Rhine passes in front at y ≈ 342 (drawn by the scene).
 *
 * Drawing convention: slight elevated 3/4 view, depth recedes up-left (−2, −2), so roofs
 * show as thin lighter planes and left-facing sides are in shade. Light from the right.
 */

const G = 322; // ground line

// Cathedral, west → east.
// West tower: front face x 893–902, shaft top 285, spire tip (897.5, 254).
// Octagon: centre x 917. 16-sided ambulatory (r 15) → octagonal drum (r 9) → folded dome.
const AMB = [903.1, 906.4, 911.3, 917, 922.7, 927.6, 930.9]; // ambulatory facet edges
const DRUM = { l: 908.7, a: 913.6, b: 920.4, r: 925.3, top: 288, base: 299 };
const DOME_TOP: [number, number] = [917, 273.5];
// Gable apexes / valleys of the "Faltdach" along the drum top (left → right).
const FOLD: [number, number][] = [
    [DRUM.l, DRUM.top],
    [911.1, 284],
    [DRUM.a, DRUM.top],
    [917, 283],
    [DRUM.b, DRUM.top],
    [922.9, 284],
    [DRUM.r, DRUM.top],
];
// Gothic choir ("glass house"): x 932–961, walls up to 288, roof ridge 275.
const CHOIR_BAYS = [931.5, 937.75, 944, 950.25]; // buttress positions (bay width 6.25), then the apse
const lancet = (x: number, w: number, top: number, bottom: number) =>
    `M${x} ${bottom}V${top + w * 0.8}Q${x} ${top} ${x + w / 2} ${top}Q${x + w} ${top} ${x + w} ${top + w * 0.8}V${bottom}Z`;
const roundArch = (x: number, w: number, top: number, bottom: number) =>
    `M${x} ${bottom}V${top + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${top + w / 2}V${bottom}Z`;
const pts = (p: [number, number][]) => p.map((q) => q.join(",")).join(" ");

// Super C: spine x 990–1005, cantilever slab 282–294 out to 1052, lower arm 314–322 to 1034.
const SC = { l: 990, spine: 1005, r: 1052, top: 282, slab: 294, arm: 314, armR: 1034 };

export default function Aachen() {
    return (
        <g>
            {/* ───────── Aachen Cathedral ───────── */}

            {/* Gothic choir: steep roof, hipped over the apse */}
            <polygon className="b-roof" points="931,288 933,275 955,275 961,288" />
            <path className="b-line" d="M933 275H955" />
            <rect className="b-wall" x="931" y="288" width="25.5" height={G - 288} />
            {/* apse: two polygonal facets, the right one foreshortened */}
            <polygon className="b-wall" points={`956.5,288 961,288 963,291 963,${G} 956.5,${G}`} />
            {CHOIR_BAYS.map((x) => (
                <path
                    key={x}
                    className="b-dark"
                    d={lancet(x + 1.3, 3.6, 291, 317)}
                />
            ))}
            <path className="b-dark" d={lancet(958.4, 2.4, 292, 317)} />
            {/* one softly lit lower light in the glass house */}
            <rect className="b-win" x={CHOIR_BAYS[2] + 1.8} y="306" width="2.6" height="10" opacity="0.7" />
            {/* slim buttresses with small pinnacles above the eave */}
            {[...CHOIR_BAYS, 956.5].map((x) => (
                <polygon key={x} className="b-shade" points={`${x - 0.6},${G} ${x - 0.6},288 ${x},285.5 ${x + 0.6},288 ${x + 0.6},${G}`} />
            ))}
            <path className="b-line" d={[...CHOIR_BAYS, 956.5].map((x) => `M${x} 286V${G}`).join("")} />
            <path className="b-line" d="M932 304.5H963M931 288H961" />

            {/* small chapel at the east end */}
            <polygon className="b-roof" points="961,310 963.5,305.5 966,305.5 968,310" />
            <rect className="b-wall" x="961" y="310" width="7" height={G - 310} />
            <path className="b-dark" d={roundArch(963.4, 2, 313, 318)} />

            {/* Octagon — 16-sided ambulatory with a sloping lean-to roof */}
            <polygon className="b-roof" points="902,304 906,299 928,299 932,304" />
            <rect className="b-wall" x="902" y="304" width="30" height={G - 304} />
            <rect className="b-shade" x="902" y="304" width={AMB[1] - 902} height={G - 304} />
            <path className="b-line" d={AMB.slice(1).map((x) => `M${x} 304V${G}`).join("")} />
            {[AMB[2], AMB[3], AMB[4]].map((x, i) => (
                <path key={x} className="b-dark" d={roundArch(x + 1.6, 2.4, 308 + (i === 1 ? 0 : 1), 315)} />
            ))}

            {/* octagonal drum with round-arched windows */}
            <polygon className="b-shade" points={`${DRUM.l},${DRUM.top} ${DRUM.a},${DRUM.top} ${DRUM.a},${DRUM.base} ${DRUM.l},${DRUM.base}`} />
            <rect className="b-wall" x={DRUM.a} y={DRUM.top} width={DRUM.r - DRUM.a} height={DRUM.base - DRUM.top} />
            <path className="b-line" d={`M${DRUM.b} ${DRUM.top}V${DRUM.base}`} />
            <path className="b-dark" d={roundArch(915.6, 2.8, 290.5, 297)} />
            <path className="b-dark" d={roundArch(910.4, 1.8, 291, 297)} />
            <path className="b-win" d={roundArch(922, 1.8, 291, 297)} />

            {/* the folded dome ("Faltdach"): roof planes rising from each gable rake to the crown */}
            {FOLD.slice(0, -1).map((p, i) => (
                <polygon
                    key={i}
                    className={i < 2 ? "b-wall" : i % 2 ? "b-roof" : "acc-stone"}
                    points={pts([p, FOLD[i + 1], DOME_TOP])}
                />
            ))}
            {/* the eight gables standing on the drum (three visible) */}
            <polygon className="b-shade" points={pts([FOLD[0], FOLD[1], FOLD[2]])} />
            <polygon className="b-wall" points={pts([FOLD[2], FOLD[3], FOLD[4]])} />
            <polygon className="b-wall" points={pts([FOLD[4], FOLD[5], FOLD[6]])} />
            <polyline className="b-line" points={pts(FOLD)} />
            {/* lantern */}
            <rect className="b-wall" x="915.9" y="270.5" width="2.2" height="3.5" />
            <path className="b-line-strong" d="M917 270.5V267.5M916 268.6H918" />

            {/* domed baroque side chapel (Ungarnkapelle) in front of the ambulatory */}
            <rect className="b-wall" x="902.5" y="312" width="8.5" height={G - 312} />
            <rect className="b-shade" x="902.5" y="312" width="1.8" height={G - 312} />
            <path className="b-roof" d="M902.5 312Q903 306.5 906.75 306Q910.5 306.5 911 312Z" />
            <path className="b-line-strong" d="M906.75 306V303.8" />
            <path className="b-dark" d={roundArch(906, 1.6, 315, 319)} />

            {/* neo-Gothic west tower with its steep pointed spire */}
            <polygon className="b-shade" points={`891,283 893,285 893,${G} 891,${G}`} />
            <rect className="b-wall" x="893" y="285" width="9" height={G - 285} />
            <path className="b-line" d="M893 300H902M893 292.5H902" />
            <path className="b-dark" d={lancet(896.3, 2.4, 286.5, 291)} />
            <path className="b-dark" d={lancet(896.5, 2, 294.5, 299)} />
            <polygon className="b-wall" points="893,285 897.5,254 897.5,285" />
            <polygon className="b-roof" points="897.5,254 902,285 897.5,285" />
            <polygon className="b-shade" points="891,283 897.5,254 893,285" />
            {/* corner pinnacles */}
            <polygon className="b-wall" points="892.4,286 893.4,279.5 894.4,286" />
            <polygon className="b-roof" points="900.6,286 901.6,279.5 902.6,286" />

            {/* ───────── RWTH Super C ───────── */}

            {/* roof plane of the cantilever + shaded left side of the spine */}
            <polygon className="b-roof" points={`${SC.l - 2},${SC.top - 2} ${SC.r - 2},${SC.top - 2} ${SC.r},${SC.top} ${SC.l},${SC.top}`} />
            <polygon className="b-shade" points={`${SC.l - 2},${SC.top - 2} ${SC.l},${SC.top} ${SC.l},${G} ${SC.l - 2},${G}`} />
            {/* the "C": spine, cantilevered upper slab, lower arm */}
            <path
                className="b-wall"
                d={`M${SC.l} ${SC.top}H${SC.r}V${SC.slab}H${SC.spine}V${SC.arm}H${SC.armR}V${G}H${SC.l}Z`}
            />
            {/* roof of the lower arm, seen inside the void */}
            <polygon className="b-roof" points={`${SC.spine},${SC.arm - 2} ${SC.armR - 2},${SC.arm - 2} ${SC.armR},${SC.arm} ${SC.spine},${SC.arm}`} />
            {/* ribbon glazing / floor lines */}
            <path
                className="b-line"
                d={[285, 288, 291].map((y) => `M${SC.l} ${y}H${SC.r}`).join("") +
                    [298, 302, 306, 310].map((y) => `M${SC.l} ${y}H${SC.spine}`).join("") +
                    `M${SC.l} 318H${SC.armR}`}
            />
            <path className="b-line-strong" d={`M${SC.l} ${SC.slab}H${SC.r}`} opacity="0.35" />
            <rect className="b-win" x="1031" y="288.6" width="9" height="1.1" />
            <rect className="b-win" x="993" y="302.6" width="5" height="1.1" />
            <rect className="b-win" x="1016" y="318.6" width="6" height="1.1" />
        </g>
    );
}
