/*
 * Cologne / Leverkusen — Cologne Cathedral + the illuminated Bayer cross and Chempark.
 * Placement contract (viewBox units, see Landscape.tsx):
 *   Cathedral: x 652–748, ground at y = 340, spire tips no higher than y = 228.
 *   Bayer cross + masts + Chempark: x 772–862, ground at y = 336, cross centre ≈ (816, 276), radius ≈ 16.
 *   The Rhine runs in front at y ≈ 360–368 around x 640–800 (drawn by the scene).
 *
 * The Dom is seen from the south-east (the Rhine side): west is to the right, so the twin
 * west towers stand on the right and the rounded choir/chevet on the left. We look at the
 * south face; east-facing faces are on the left and sit in shade.
 */

const G = 340; // cathedral ground
const TIP = 230; // spire tip (finial reaches 228)

// Pointed (gothic) arch opening: x, bottom, width, springing height, point height.
function lancet(x: number, b: number, w: number, s: number, h: number) {
    return `M${x} ${b}V${s}Q${x} ${s - h * 0.6} ${x + w / 2} ${s - h}Q${x + w} ${s - h * 0.6} ${x + w} ${s}V${b}Z`;
}

// One west tower; x0 = left edge of the south (front) face, 14 wide.
function Tower({ x0 }: { x0: number }) {
    const c = x0 + 7;
    const sq = 284; // top of the square storeys
    const oc = 267; // top of the octagonal storey
    // crockets: short ticks climbing both spire edges
    const crockets = [0.14, 0.3, 0.46, 0.62, 0.78]
        .map((t) => {
            const y = oc - (oc - TIP) * t;
            const dx = 5.4 * (1 - t);
            return `M${c - dx} ${y}l-0.9 -0.5M${c + dx} ${y}l0.9 -0.5`;
        })
        .join("");
    return (
        <g>
            {/* square storeys */}
            <rect className="b-shade" x={x0 - 3} y={sq} width="3" height={G - sq} />
            <rect className="b-wall" x={x0} y={sq} width="14" height={G - sq} />
            <path className="b-dark" d={`${lancet(x0 + 3, 334, 3, 316, 6)}${lancet(x0 + 8, 334, 3, 316, 6)}`} />
            <path className="b-dark" d={`${lancet(x0 + 3, 306, 3, 294, 5)}${lancet(x0 + 8, 306, 3, 294, 5)}`} />
            <path className="b-line" d={`M${x0 + 1.2} ${G}V${sq}M${x0 + 12.8} ${G}V${sq}M${x0} 309H${x0 + 14}`} />
            {/* corner pinnacles */}
            <path
                className="b-wall"
                d={`M${x0 - 1} ${sq}l1.8 -9l1.8 9ZM${x0 + 11.4} ${sq}l1.8 -9l1.8 9Z`}
            />
            {/* octagonal openwork storey */}
            <path className="b-shade" d={`M${x0 + 1.5} ${sq}V${oc + 1}L${x0 + 3.5} ${oc}V${sq}Z`} />
            <rect className="b-wall" x={x0 + 3.5} y={oc} width="7" height={sq - oc} />
            <path className="b-wall" d={`M${x0 + 10.5} ${sq}V${oc}L${x0 + 12.5} ${oc + 1}V${sq}Z`} />
            <path className="b-dark" d={lancet(x0 + 5.2, sq - 2, 3.6, oc + 7, 4)} />
            <path className="b-line" d={`M${x0 + 1.5} ${oc + 1}H${x0 + 12.5}`} />
            <path
                className="b-shade"
                d={`M${x0 + 0.9} ${oc + 1.5}l0.8 -6l0.8 6ZM${x0 + 11.5} ${oc + 1.5}l0.8 -6l0.8 6Z`}
            />
            {/* openwork spire */}
            <path className="b-shade" d={`M${c - 5.5} ${oc}L${c} ${TIP}L${c - 1} ${oc}Z`} />
            <path className="b-wall" d={`M${c - 1} ${oc}L${c} ${TIP}L${c + 5.5} ${oc}Z`} />
            <path
                className="b-dark"
                d={`M${c - 2.4} ${oc - 1.5}L${c - 0.4} ${oc - 13}L${c + 1.6} ${oc - 1.5}ZM${c - 1.3} ${oc - 16}L${c - 0.2} ${oc - 25}L${c + 0.9} ${oc - 16}Z`}
            />
            <path className="b-line" d={`M${c - 4.2} ${oc - 9}H${c + 4.2}M${c - 2.4} ${oc - 19.5}H${c + 2.4}`} />
            <path className="b-line" d={crockets} />
            {/* cross-flower finial */}
            <path className="b-line-strong" d={`M${c} ${TIP + 0.5}V228.2M${c - 1} ${229.2}H${c + 1}`} />
        </g>
    );
}

export default function Cologne() {
    // buttress piers along the south aisle (skipping the transept)
    const piers = [666.5, 671.5, 676.5, 698.5, 703.5, 708];
    const pinnacles = Array.from({ length: 19 }, (_, i) => `M${664.5 + i * 2.5} 308v-3`).join("");

    return (
        <g>
            {/* ───────── Kölner Dom ───────── */}
            {/* north tower, behind and to the right */}
            <Tower x0={731} />
            {/* west front gable between the towers */}
            <path className="b-shade" d="M726 300L729.5 292L733 300Z" />

            {/* main roof: steep, very high, seen from above */}
            <path className="b-roof" d="M663 308H712V296.5H668Z" />
            <path className="b-line" d="M668 296.5H712" />
            {/* clerestory */}
            <rect className="b-wall" x="664" y="308" width="48" height="15" />
            <path
                className="b-dark"
                d={[669, 674, 679, 701, 706].map((x) => lancet(x, 321, 2, 314, 3)).join("")}
            />
            <path className="b-line" d={pinnacles} />
            {/* aisle roof + aisle wall */}
            <path className="b-roof" d="M663 327H712V323H665Z" />
            <rect className="b-wall" x="663" y="327" width="49" height={G - 327} />
            <path
                className="b-dark"
                d={[668.5, 673.5, 700.5, 705.5].map((x) => lancet(x, 337, 1.6, 332, 2)).join("")}
            />
            {/* buttress piers with pinnacles and flying buttresses */}
            <path
                className="b-shade"
                d={piers.map((x) => `M${x} ${G}V313l0.8 -6l0.8 6V${G}Z`).join("")}
            />
            <path
                className="b-line"
                d={piers.map((x) => `M${x + 0.8} 318Q${x + 1.2} 313 ${x + 3} 312`).join("")}
            />

            {/* choir: polygonal chevet at the east end, in shade */}
            <path className="b-shade" d="M664 308L659.5 309.4V327H664Z" />
            <path className="b-dark" d="M656 311.8L659.5 309.4V327H656Z" />
            <path className="b-roof" d="M668 296.5L664 308L659.5 309.4ZM668 296.5L659.5 309.4L656 311.8Z" />
            <path className="b-line" d="M668 296.5L659.5 309.4" />
            <path className="b-dark" d={lancet(661, 322, 1.6, 315, 2.4)} />
            {/* ring of radiating chapels with buttresses and flyers */}
            <path className="b-shade" d="M664 340V327H658Q652 327.6 651.3 332V340Z" />
            <path className="b-roof" d="M664 327H658Q652 327.6 651.3 332L650.6 331.2Q651.6 325.8 657.6 325.6H664Z" />
            <path
                className="b-shade"
                d="M651.6 331l0.7 -11l0.7 11ZM655.2 327.4l0.7 -10l0.7 10ZM659.6 326.4l0.6 -9l0.6 9Z"
            />
            <path className="b-line" d="M652.3 324Q653.5 317 656.2 315.4M655.9 321Q657 315.5 659.6 313.5" />
            {/* south transept front, projecting toward us */}
            <rect className="b-shade" x="680.5" y="299" width="1.5" height={G - 299} />
            <path className="b-wall" d="M682 340V307L688 296L694 307V340Z" />
            <path className="b-roof" d="M688 296L694 307L695 306L689 295.5Z" />
            <path className="b-dark" d={lancet(684.8, 323, 6.4, 313, 5)} />
            <path className="b-dark" d={lancet(686, 340, 4, 333, 3)} />
            <path className="b-line" d="M686.4 323V311M688 323V308.5M689.6 323V311M684.8 318H691.2" />
            <path className="b-shade" d="M680.4 302l1 -9l1 9ZM693.6 302l1 -9l1 9Z" />
            <rect className="b-wall" x="693.6" y="302" width="2" height={G - 302} />

            {/* slim crossing spire (ridge turret) */}
            <path className="b-shade" d="M686.6 296.5V289L688 269L688 296.5Z" />
            <path className="b-wall" d="M688 296.5V269L689.4 289V296.5Z" />

            {/* south tower, in front */}
            <Tower x0={714} />

            {/* ───────── Leverkusen: Chempark + Bayer cross ───────── */}
            {/* plant building, left */}
            <rect className="b-shade" x="773" y="322" width="2.5" height="14" />
            <rect className="b-wall" x="775.5" y="322" width="15" height="14" />
            <path className="b-roof" d="M773 322L775.5 320.5H791L790.5 322Z" />
            <rect className="b-win" x="778" y="327" width="1.4" height="1" />
            <rect className="b-win" x="785" y="330" width="1.4" height="1" />
            {/* chimney */}
            <rect className="b-wall" x="780" y="294" width="1.8" height="27" />
            <circle className="acc-orange" cx="780.9" cy="293.6" r="0.6" />

            {/* storage tanks */}
            <rect className="b-wall" x="803" y="328" width="8" height="8" />
            <ellipse className="b-roof" cx="807" cy="328" rx="4" ry="1.2" />
            <rect className="b-wall" x="819" y="329" width="7" height="7" />
            <ellipse className="b-roof" cx="822.5" cy="329" rx="3.5" ry="1.1" />
            {/* pipe rack */}
            <path className="b-line" d="M790.5 330.5H843M790.5 332.5H843M796 330.5V336M813 330.5V336M830 330.5V336" />

            {/* process hall, right */}
            <rect className="b-shade" x="840" y="316" width="3" height="20" />
            <rect className="b-wall" x="843" y="316" width="17" height="20" />
            <path className="b-roof" d="M840 316L843 314.5H860.5L860 316Z" />
            <rect className="b-win" x="846" y="321" width="1.4" height="1" />
            <rect className="b-win" x="854" y="326" width="1.4" height="1" />
            <rect className="b-win" x="849" y="331" width="1.4" height="1" />
            <rect className="b-wall" x="855" y="298" width="1.6" height="16.5" />
            <circle className="acc-orange" cx="855.8" cy="297.6" r="0.55" />

            {/* lattice masts */}
            <path
                className="b-line"
                d="M793 336L795.5 256M799 336L796.5 256M833 336L835.5 256M839 336L836.5 256"
            />
            <path
                className="b-line"
                d={[0, 40]
                    .map((o) => {
                        let d = "";
                        for (let i = 0; i < 8; i++) {
                            const y1 = 336 - i * 10;
                            const y2 = y1 - 10;
                            const w1 = 3 - (i / 8) * 2.5;
                            const w2 = 3 - ((i + 1) / 8) * 2.5;
                            d += `M${796 + o - w1} ${y1}L${796 + o + w2} ${y2}M${796 + o + w1} ${y1}L${796 + o - w2} ${y2}`;
                        }
                        return d;
                    })
                    .join("")}
            />
            {/* suspension: cables from mast tops, spars at the centre */}
            <path className="b-line" d="M796 256L810 261.5M836 256L822 261.5M797 276H800M835 276H832" />

            {/* the illuminated Bayer cross */}
            <g filter="url(#glow)">
                <circle className="b-glow" cx="816" cy="276" r="16" />
                <g textAnchor="middle">
                    <text className="b-glow-text" x="804.4" y="277.7">B</text>
                    <text className="b-glow-text" x="810.2" y="277.7">A</text>
                    <text className="b-glow-text" x="816" y="277.7">Y</text>
                    <text className="b-glow-text" x="821.8" y="277.7">E</text>
                    <text className="b-glow-text" x="827.6" y="277.7">R</text>
                    <text className="b-glow-text" x="816" y="266.1">B</text>
                    <text className="b-glow-text" x="816" y="271.9">A</text>
                    <text className="b-glow-text" x="816" y="283.5">E</text>
                    <text className="b-glow-text" x="816" y="289.3">R</text>
                </g>
            </g>
        </g>
    );
}
