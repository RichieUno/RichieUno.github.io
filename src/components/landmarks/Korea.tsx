/*
 * South Korea — a small, slim island far away on the horizon: KAIST library + a Seoul icon.
 * Placement contract (viewBox units, see Landscape.tsx):
 *   Island waterline: y = 176, island x 1068–1162 (draw the island here; keep it low, ≤ 8 tall).
 *   Buildings stand on the island; they may rise above the horizon (y = 150), but nothing above y = 112.
 *   It is very far away: keep everything small, slim and low-contrast (hazy).
 */

// Lotte World Tower: slender, gently curved taper, split crown. Base ≈ 6.6 wide, ≈ 46 tall.
const LT_X = 1131; // centre
const LT_BASE = 169.6;
const LT_TOP = 123;
const TOWER_L = `M${LT_X - 3.3},${LT_BASE} C${LT_X - 3.3},152 ${LT_X - 2.3},134 ${LT_X - 1.1},${LT_TOP}
    L${LT_X - 0.25},${LT_TOP + 2.6} L${LT_X},${LT_TOP + 2.4} L${LT_X},${LT_BASE} Z`;
const TOWER_R = `M${LT_X},${LT_BASE} L${LT_X},${LT_TOP + 2.4} L${LT_X + 0.25},${LT_TOP + 2.6} L${LT_X + 1.1},${LT_TOP}
    C${LT_X + 2.3},134 ${LT_X + 3.3},152 ${LT_X + 3.3},${LT_BASE} Z`;

const LIGHTS: [number, number][] = [
    [1076, 174.6], [1079.5, 173.8], [1104, 173.3], [1110, 172.9], [1116.5, 172.1],
    [1121, 171.4], [1140.5, 171.2], [1146, 172.4], [1151, 173.9],
];

export default function Korea() {
    return (
        <g opacity="0.88">
            {/* ── island: long and low, a gentle rise in the east under Seoul ── */}
            <path
                className="b-shade"
                d="M1066,176 C1072,174.6 1078,172.6 1087,172 C1096,171.5 1102,172.8 1110,172.2
                   C1118,171.6 1123,169.2 1131,169 C1139,168.9 1145,171 1151,173.2 C1155,174.6 1159,175.5 1163,176 Z"
            />
            {/* afterglow catching the west-facing (right) slopes */}
            <path
                className="b-wall"
                opacity="0.7"
                d="M1131,169 C1139,168.9 1145,171 1151,173.2 C1155,174.6 1159,175.5 1163,176 L1149,176
                   C1146,174.6 1142,172.6 1138,171.2 C1135,170.2 1133,169.5 1131,169 Z M1087,172 C1096,171.5 1102,172.8 1110,172.2 L1104,173.6 C1099,173 1094,172.4 1087,172 Z"
            />
            {/* dark shoreline + faint reflection */}
            <path className="b-dark" opacity="0.5" d="M1066,176 H1163 V176.6 H1066 Z" />
            <path className="b-shade" opacity="0.28" d="M1072,176.6 H1158 C1140,178.4 1092,178.4 1072,176.6 Z" />

            {/* ── KAIST library (Academic Cultural Complex, E9): long low glass block ── */}
            {/* low west wing */}
            <path className="b-roof" d="M1078.6,169.2 H1082 V169.8 H1079 Z" />
            <rect className="b-shade" x="1078.6" y="169.8" width="3.4" height="3.4" />
            {/* main block: roof plane seen from above */}
            <path className="b-roof" d="M1081.4,166.6 H1101.4 L1100.8,167.4 H1082 Z" />
            <rect className="b-wall" x="1082" y="167.4" width="18.8" height="5.4" />
            <path className="b-shade" d="M1081.4,166.6 L1082,167.4 V172.8 H1081.4 Z" />
            {/* glass bands */}
            <path className="b-line" opacity="0.8" d="M1082.4,168.9 H1100.4 M1082.4,170.6 H1100.4" />
            {/* projecting entrance volume */}
            <rect className="b-roof" x="1093.4" y="169.3" width="4.6" height="0.5" />
            <rect className="b-shade" x="1093.6" y="169.8" width="4.2" height="2.6" />
            <rect className="b-win" x="1094.4" y="170.5" width="2.6" height="1.3" />
            <rect className="b-win" opacity="0.7" x="1084.6" y="169.3" width="1.4" height="0.9" />
            <rect className="b-win" opacity="0.7" x="1088.6" y="171" width="1.4" height="0.9" />

            {/* ── Seoul: a few low blocks around the Lotte World Tower ── */}
            <path
                className="b-wall"
                d="M1121.5,171 V167.8 H1123.6 V169.6 H1125 V166.6 H1126.6 V169.8
                   M1135.6,169.8 V167.2 H1137.4 V168.6 H1139.2 V166.2 H1140.6 V170.4 H1142.4 V168.8 H1143.8 V171.6 Z
                   M1121.5,171 L1126.6,169.8 L1126.6,171 Z"
            />
            <path className="b-line" opacity="0.6" d="M1125.8,167.4 V169.6 M1139.9,167 V170" />

            {/* ── Lotte World Tower ── */}
            <path className="b-wall" d={TOWER_L} />
            <path className="b-roof" d={TOWER_R} />
            <path className="b-line" opacity="0.5" d={`M${LT_X},${LT_BASE} V${LT_TOP + 3}`} />
            <path className="b-line" opacity="0.35" d={`M${LT_X + 1.6},${LT_BASE - 1} C${LT_X + 1.6},150 ${LT_X + 1.2},136 ${LT_X + 0.6},${LT_TOP + 4}`} />

            {/* ── distant city lights ── */}
            {LIGHTS.map(([x, y]) => (
                <circle key={x} className="b-win" cx={x} cy={y} r="0.32" />
            ))}
        </g>
    );
}
