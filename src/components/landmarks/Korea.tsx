/*
 * South Korea — a small, slim island far away on the horizon: KAIST library + N Seoul Tower on Namsan.
 * Placement contract (viewBox units, see Landscape.tsx):
 *   Island waterline: y = 176, island x 1068–1162 (draw the island here; keep it low, ≤ 8 tall).
 *   Buildings stand on the island; they may rise above the horizon (y = 150), but nothing above y = 112.
 *   It is very far away: keep everything small, slim and low-contrast (hazy).
 */

// N Seoul Tower on Namsan: slim concrete shaft, stacked observation pod, tall antenna mast.
const NT_X = 1131; // centre
const NT_BASE = 164.8; // summit of Namsan
const NAMSAN = "M1119,171.4 C1123,169.6 1126,164.6 1131,164.4 C1136,164.6 1139,169.6 1143,171.4 Z";

const LIGHTS: [number, number][] = [
    [1076, 174.6],
    [1079.5, 173.8],
    [1104, 173.3],
    [1110, 172.9],
    [1116.5, 172.1],
    [1121, 171.4],
    [1140.5, 171.2],
    [1146, 172.4],
    [1151, 173.9],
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

            {/* ── KAIST library: light glass hall with a fine grid, ribbed low wing,
                   and the cantilevered bronze-framed box glowing on top; pond in front ── */}
            {/* pond */}
            <path
                className="lake"
                opacity="0.9"
                d="M1080,174.4 C1084,173.5 1094,173.4 1099,174.2 C1094,175 1084,175.1 1080,174.4 Z"
            />
            {/* low ribbed west wing */}
            <rect className="b-roof" x="1076.8" y="169.4" width="5.6" height="0.5" />
            <rect className="acc-stone" x="1077" y="169.9" width="5.2" height="2.9" />
            <path
                className="b-line"
                opacity="0.7"
                d="M1077.8,170 V172.8 M1078.8,170 V172.8 M1079.8,170 V172.8 M1080.8,170 V172.8 M1081.6,170 V172.8"
            />
            {/* main glass hall: pale facade with a fine grid, roof plane from above */}
            <path className="b-roof" d="M1081.6,166.6 H1101.2 L1100.6,167.3 H1082.2 Z" />
            <rect className="acc-stone" x="1082.2" y="167.3" width="18.4" height="5.5" />
            <path className="b-shade" d="M1081.6,166.6 L1082.2,167.3 V172.8 H1081.6 Z" />
            <path
                className="b-line"
                opacity="0.75"
                d="M1082.4,168.7 H1100.4 M1082.4,170.1 H1100.4 M1082.4,171.5 H1100.4
                   M1084.4,167.4 V172.8 M1086.6,167.4 V172.8 M1088.8,167.4 V172.8 M1091,167.4 V172.8
                   M1093.2,167.4 V172.8 M1095.4,167.4 V172.8 M1097.6,167.4 V172.8 M1099.8,167.4 V172.8"
            />
            {/* lit ground-floor band */}
            <rect className="b-win" opacity="0.55" x="1087" y="171.7" width="10" height="0.8" />
            {/* cantilevered top box: dark bronze frame, warm glazing, overhanging to the west */}
            <rect className="acc-tile" x="1087.4" y="162.6" width="11.6" height="4.2" />
            <rect className="b-win" opacity="0.8" x="1088" y="163.2" width="10.4" height="3" />
            <path className="b-line" opacity="0.5" d="M1090.6,163.2 V166.2 M1093.2,163.2 V166.2 M1095.8,163.2 V166.2" />
            <rect className="b-roof" x="1087.4" y="162.2" width="11.6" height="0.45" />
            <rect className="b-dark" opacity="0.6" x="1087.4" y="166.8" width="11.6" height="0.4" />

            {/* ── Seoul: a few low blocks around the foot of Namsan ── */}
            <path
                className="b-wall"
                d="M1114.5,172 V169 H1116.6 V170.4 H1118 V167.8 H1119.6 V171.4
                   M1142.4,171.4 V168.4 H1144.2 V169.6 H1146 V167.4 H1147.4 V171.4 H1149.2 V169.8 H1150.6 V172.4 Z
                   M1114.5,172 L1119.6,171.2 L1119.6,172 Z"
            />
            <path className="b-line" opacity="0.6" d="M1118.8,168.6 V171 M1146.7,168.2 V171" />

            {/* ── Namsan: a small wooded hill, lit on its west (right) flank ── */}
            <path className="b-shade" d={NAMSAN} />
            <path
                className="b-wall"
                opacity="0.6"
                d="M1131,164.4 C1136,164.6 1139,169.6 1143,171.4 H1138 C1136,169 1134,166 1131,164.4 Z"
            />

            {/* ── N Seoul Tower: squared, tiered silhouette (not a sphere) ── */}
            {/* sturdy concrete shaft, slightly tapered */}
            <path className="b-wall" d={`M${NT_X - 1.6},${NT_BASE} L${NT_X - 1.15},146 H${NT_X} V${NT_BASE} Z`} />
            <path className="b-roof" d={`M${NT_X},${NT_BASE} V146 H${NT_X + 1.15} L${NT_X + 1.6},${NT_BASE} Z`} />
            {/* lower ring */}
            <rect className="b-shade" x={NT_X - 2.2} y="144.8" width="4.4" height="1.2" />
            {/* main observation deck: wide, flat-sided, two window bands */}
            <rect className="b-wall" x={NT_X - 3.2} y="141.4" width="6.4" height="3.4" />
            <rect className="b-roof" x={NT_X + 0.6} y="141.4" width="2.6" height="3.4" />
            <rect className="b-win" opacity="0.75" x={NT_X - 2.9} y="142.1" width="5.8" height="0.55" />
            <rect className="b-win" opacity="0.45" x={NT_X - 2.9} y="143.5" width="5.8" height="0.45" />
            {/* flat overhanging roof ledge */}
            <rect className="b-roof" x={NT_X - 3.7} y="140.8" width="7.4" height="0.6" />
            {/* narrower upper block + antenna base */}
            <rect className="b-wall" x={NT_X - 1.7} y="137.6" width="3.4" height="3.2" />
            <rect className="b-roof" x={NT_X + 0.3} y="137.6" width="1.4" height="3.2" />
            <rect className="b-shade" x={NT_X - 0.9} y="135.8" width="1.8" height="1.8" />
            {/* antenna mast: long, thin, red-white banded, beacon on top */}
            <path className="b-line-strong" d={`M${NT_X},135.8 V119`} />
            <path
                className="acc-orange-line"
                strokeWidth="0.55"
                style={{ strokeLinecap: "butt" }}
                d={`M${NT_X},133.4 V131.4 M${NT_X},128.4 V126.4 M${NT_X},123.4 V121.4`}
            />
            <circle className="b-beacon" cx={NT_X} cy="118.8" r="0.45" />

            {/* ── distant city lights ── */}
            {LIGHTS.map(([x, y]) => (
                <circle key={x} className="b-win" cx={x} cy={y} r="0.32" />
            ))}
        </g>
    );
}
