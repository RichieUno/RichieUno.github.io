/*
 * Stuttgart — TRUMPF campus (Ditzingen) + Stuttgart TV tower on the hills.
 * Placement contract (viewBox units, see Landscape.tsx):
 *   TRUMPF: x 470–590, ground at y = 322, top no higher than y = 282.
 *   Fernsehturm: stands on the hill at x ≈ 452, base y ≈ 290, top around y ≈ 215.
 *   The hills themselves are drawn by the scene ("M410,320 Q450,272 510,292 Q560,268 640,316 Z").
 *
 * View: slightly from above, light from the right (west). Depth recedes up-left, so roofs
 * show as thin lighter planes and left-facing sides sit in shade.
 */
export default function Stuttgart() {
    return (
        <g>
            {/* ── vineyard rows on the hill slopes (very faint) ── */}
            <g className="b-line" opacity="0.3">
                <path d="M418,316 Q428,304 440,297" />
                <path d="M424,317 Q434,306 446,299" />
                <path d="M430,318 Q440,308 451,302" />
                <path d="M596,302 Q610,304 624,312" />
                <path d="M594,307 Q606,309 618,315" />
            </g>

            {/* ── Fernsehturm on the wooded Hoher Bopser ── */}
            {/* trees round the foot */}
            <ellipse className="b-shade" cx="447.5" cy="290.5" rx="3.2" ry="1.6" />
            <ellipse className="b-shade" cx="457" cy="290.2" rx="3.6" ry="1.7" />
            {/* tapering concrete shaft: shaded left half, lit right half */}
            <polygon className="b-shade" points="449.9,291 452,291 452,236 451.1,236" />
            <polygon className="b-wall" points="452,291 454.1,291 452.9,236 452,236" />
            {/* the basket: compact multi-storey cylinder, deck rings seen slightly from above */}
            <ellipse className="b-roof" cx="452" cy="236" rx="3.4" ry="0.8" />
            <rect className="b-wall" x="448.9" y="229" width="6.2" height="7" />
            <rect className="b-shade" x="448.9" y="229" width="2" height="7" />
            <rect className="b-dark" x="448.9" y="231.6" width="6.2" height="1.6" />
            <rect className="b-win" x="452.4" y="231.9" width="2.2" height="1" />
            <ellipse className="b-roof" cx="452" cy="229" rx="3.7" ry="0.85" />
            <line className="b-line" x1="448.3" y1="229.4" x2="455.7" y2="229.4" />
            {/* roof cap and red-white antenna mast */}
            <rect className="b-shade" x="450.6" y="226" width="1.4" height="3" />
            <rect className="b-wall" x="452" y="226" width="1.4" height="3" />
            <ellipse className="b-roof" cx="452" cy="226" rx="1.4" ry="0.4" />
            <line className="b-line-strong" x1="452" y1="226" x2="452" y2="214.5" />
            <line className="acc-orange-line" x1="452" y1="215.4" x2="452" y2="217.2" strokeWidth="0.8" />
            <line className="acc-orange-line" x1="452" y1="219.2" x2="452" y2="221" strokeWidth="0.8" />
            <line className="acc-orange-line" x1="452" y1="223" x2="452" y2="224.8" strokeWidth="0.8" />
            {/* aviation warning light (inline: no shared red token) */}
            <circle cx="452" cy="214.2" r="0.6" className="b-beacon" />

            {/* ── TRUMPF campus, Ditzingen ── */}
            {/* production halls: long, low, shallow roofs with skylight strips */}
            <polygon className="b-roof" points="476,307 514,307 510,303 472,303" />
            <polygon className="b-shade" points="472,303 476,307 476,322 472,318" />
            <rect className="b-wall" x="476" y="307" width="38" height="15" />
            <polygon className="b-roof" points="514,309 532,309 529,306 511,306" />
            <rect className="b-wall" x="514" y="309" width="18" height="13" />
            <g className="b-line-strong" opacity="0.6">
                <line x1="477" y1="305.6" x2="511" y2="305.6" />
                <line x1="475" y1="304.3" x2="509" y2="304.3" />
                <line x1="515" y1="307.7" x2="529" y2="307.7" />
            </g>
            {/* hall doors and a lit high strip */}
            <rect className="b-dark" x="480" y="314" width="5" height="8" />
            <rect className="b-dark" x="488" y="314" width="5" height="8" />
            <rect className="b-dark" x="518" y="315" width="4" height="7" />
            <line className="b-line" x1="477" y1="310" x2="513" y2="310" />
            <rect className="b-win" x="499" y="309.2" width="9" height="1" opacity="0.7" />

            {/* development tower behind the office wing */}
            <polygon className="b-roof" points="562,290 580,290 577,287 559,287" />
            <polygon className="b-shade" points="559,287 562,290 562,302 559,302" />
            <rect className="b-wall" x="562" y="290" width="18" height="12" />
            <rect className="b-dark" x="562" y="293" width="18" height="2.2" />
            <rect className="b-dark" x="562" y="297.4" width="18" height="2.2" />
            <rect className="b-win" x="571" y="293.5" width="3" height="1.3" />
            <text className="b-sign acc-trumpf" x="563.3" y="291.9" fontSize="2.2" letterSpacing="0.15">TRUMPF</text>

            {/* office wing: glass band on a recessed ground floor, thin cantilevered roof slab */}
            <rect className="b-dark" x="538" y="315" width="44" height="7" />
            <line className="b-line" x1="546" y1="315.4" x2="546" y2="322" />
            <line className="b-line" x1="560" y1="315.4" x2="560" y2="322" />
            <line className="b-line" x1="574" y1="315.4" x2="574" y2="322" />
            <rect className="b-win" x="563" y="318" width="4" height="4" opacity="0.45" />
            <polygon className="b-shade" points="532,300 535,303 535,315 532,312" />
            <rect className="b-wall" x="535" y="303" width="51" height="12" />
            <rect className="b-dark" x="535" y="305.4" width="51" height="7.4" />
            <g className="b-line">
                <line x1="535" y1="309.1" x2="586" y2="309.1" />
                <line x1="543" y1="305.4" x2="543" y2="312.8" />
                <line x1="551" y1="305.4" x2="551" y2="312.8" />
                <line x1="559" y1="305.4" x2="559" y2="312.8" />
                <line x1="567" y1="305.4" x2="567" y2="312.8" />
                <line x1="575" y1="305.4" x2="575" y2="312.8" />
            </g>
            <rect className="b-win" x="551.5" y="309.5" width="7" height="2.9" />
            <rect className="b-win" x="575.5" y="305.8" width="5" height="2.9" opacity="0.7" />
            {/* the slab: thin, overhanging both ends */}
            <polygon className="b-roof" points="530,302.2 590,302.2 586.6,299.6 526.6,299.6" />
            <line className="b-line-strong" x1="530.4" y1="302.6" x2="589.6" y2="302.6" />
        </g>
    );
}
