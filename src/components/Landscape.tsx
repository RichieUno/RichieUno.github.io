import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { places, type PlaceId } from "@/data/places";
import Zurich from "@/components/landmarks/Zurich";
import Stuttgart from "@/components/landmarks/Stuttgart";
import Cologne from "@/components/landmarks/Cologne";
import Aachen from "@/components/landmarks/Aachen";
import Korea from "@/components/landmarks/Korea";
import SanFrancisco from "@/components/landmarks/SanFrancisco";
import Robots from "@/components/robots";

/*
 * Twilight panorama seen from slightly above, drawn in a 1600 x 480 box anchored to the
 * bottom of the screen. The horizon sits high (y = 150) so most landmarks stand on the
 * ground plane rather than against the sky.
 *
 * Left → right: Switzerland · Stuttgart · Cologne/Leverkusen · Aachen · Atlantic · San Francisco
 */

export const H = 150; // horizon
export const W = 1600;
export const VH = 480;

/*
 * Where each place sits. Landmark files draw in their own "home" coordinates (see the
 * placement contract in each file); these offsets spread the European places evenly
 * along the river and give them some depth (negative dy = further away).
 */
const OFFSET: Record<PlaceId, [number, number]> = {
    zurich: [-29, -12],
    stuttgart: [-80, 22],
    cologne: [-52, -22],
    aachen: [0, 14],
    korea: [0, 0],
    sf: [0, 10],
};

// Optional scale per place, applied around an anchor point (home coordinates).
const SCALE: Partial<Record<PlaceId, { s: number; cx: number; cy: number }>> = {
    korea: { s: 1.6, cx: 1115, cy: 176 }, // far away, but big enough to recognise the buildings
};

const shift = (id: PlaceId) => {
    const t = `translate(${OFFSET[id][0]} ${OFFSET[id][1]})`;
    const sc = SCALE[id];
    return sc ? `${t} translate(${sc.cx} ${sc.cy}) scale(${sc.s}) translate(${-sc.cx} ${-sc.cy})` : t;
};

// Zoomed views (in home coordinates) used by the /debug/:id route while drawing landmarks.
const FOCUS_HOME: Record<PlaceId, [number, number, number, number]> = {
    zurich: [0, 40, 400, 320],
    stuttgart: [380, 170, 260, 208],
    cologne: [620, 170, 260, 208],
    aachen: [860, 200, 220, 176],
    korea: [1000, 60, 230, 184],
    sf: [1200, 160, 400, 320],
};

const focusBox = (id: PlaceId) => {
    const [x, y, w, h] = FOCUS_HOME[id];
    return `${x + OFFSET[id][0]} ${y + OFFSET[id][1]} ${w} ${h}`;
};

// Rolling hills along the horizon over land; flat over the open sea (x ≈ 880–1450).
const SEA_FROM = 880;
const SEA_TO = 1450;

function hillHeight(x: number) {
    const raw = 8 + 4.5 * Math.sin(x / 47) + 4 * Math.sin(x / 113 + 1.3) + 1.6 * Math.sin(x / 21 + 2.1);
    // fade to zero towards the coasts so land meets the sea at the horizon
    const dist = x < SEA_FROM ? SEA_FROM - x : x > SEA_TO ? x - SEA_TO : 0;
    const t = Math.min(dist / 60, 1);
    return Math.max(raw, 0.5) * t * t * (3 - 2 * t);
}

function groundPath() {
    const pts: string[] = [];
    for (let x = -10; x <= W + 10; x += 6) pts.push(`${x},${(H - hillHeight(x)).toFixed(1)}`);
    return `M${pts.join(" L")} L${W + 10},${VH} L-10,${VH} Z`;
}

const GROUND = groundPath();

// ── Water: everything is drawn as ribbons along chains of cubic Bézier segments ──
type Pt = [number, number];
type Seg = [Pt, Pt, Pt, Pt];

function bez([p0, p1, p2, p3]: Seg, t: number) {
    const u = 1 - t;
    const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
    const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
    const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
    const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
    const len = Math.hypot(dx, dy) || 1;
    return { x, y, nx: -dy / len, ny: dx / len, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

// Samples along the whole chain; `s` runs 0 → 1 from start to end.
function sample(segs: Seg[], steps = 20) {
    const out: (ReturnType<typeof bez> & { s: number })[] = [];
    segs.forEach((seg, i) => {
        for (let k = i === 0 ? 0 : 1; k <= steps; k++) {
            out.push({ ...bez(seg, k / steps), s: (i + k / steps) / segs.length });
        }
    });
    return out;
}

const f1 = (n: number) => n.toFixed(1);

function ribbon(segs: Seg[], halfWidth: (s: number) => number) {
    const pts = sample(segs);
    const left = pts.map((p) => `${f1(p.x + p.nx * halfWidth(p.s))},${f1(p.y + p.ny * halfWidth(p.s))}`);
    const right = pts.map((p) => `${f1(p.x - p.nx * halfWidth(p.s))},${f1(p.y - p.ny * halfWidth(p.s))}`);
    return `M${left.join(" L")} L${right.reverse().join(" L")} Z`;
}

function centerline(segs: Seg[], dy = 0) {
    return (
        "M" +
        sample(segs)
            .map((p) => `${f1(p.x)},${f1(p.y + dy)}`)
            .join(" L")
    );
}

// The Rhine, from the end of Lake Zurich to the Atlantic (scene coordinates).
const RHINE: Seg[] = [
    [
        [57, 322],
        [100, 338],
        [160, 346],
        [220, 342],
    ],
    [
        [220, 342],
        [262, 338],
        [292, 326],
        [325, 330],
    ],
    [
        [325, 330],
        [358, 334],
        [390, 370],
        [455, 370],
    ],
    [
        [455, 370],
        [505, 370],
        [530, 350],
        [575, 350],
    ],
    [
        [575, 350],
        [600, 348],
        [625, 336],
        [680, 336],
    ],
    [
        [680, 336],
        [735, 336],
        [770, 332],
        [820, 340],
    ],
    [
        [820, 340],
        [860, 346],
        [866, 358],
        [912, 358],
    ],
    [
        [912, 358],
        [956, 358],
        [1000, 364],
        [1050, 360],
    ],
    [
        [1050, 360],
        [1084, 357],
        [1110, 350],
        [1129, 343],
    ],
];
const rhineWidth = (s: number) => 1.1 + 2.9 * s ** 1.25;
const RIVER = ribbon(RHINE, rhineWidth);
const SHIMMER = centerline(RHINE, -0.6);

// Tributaries flowing in from the foreground: the Neckar and the Wupper.
const TRIBUTARIES = [
    ribbon(
        [
            [
                [520, 480],
                [530, 440],
                [500, 420],
                [528, 396],
            ],
            [
                [528, 396],
                [552, 376],
                [548, 362],
                [566, 352],
            ],
        ],
        (s) => 1.4 - 0.7 * s,
    ),
    ribbon(
        [
            [
                [812, 480],
                [826, 450],
                [796, 428],
                [818, 404],
            ],
            [
                [818, 404],
                [834, 382],
                [826, 362],
                [838, 346],
            ],
        ],
        (s) => 1.1 - 0.55 * s,
    ),
];

// Point on the Rhine closest to a given x (for placing bridges and barges).
const RHINE_PTS = sample(RHINE, 40);
const rhineAt = (x: number) => RHINE_PTS.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a));

const BRIDGES = [128, 712, 990].map((x) => {
    const p = rhineAt(x);
    const hw = rhineWidth(p.s) + 2.2;
    return { x1: p.x - p.nx * hw, y1: p.y - p.ny * hw, x2: p.x + p.nx * hw, y2: p.y + p.ny * hw };
});

const BARGES = [520, 880].map((x) => rhineAt(x));

// Lake Zurich (Zurich's home coordinates): narrow at the mountains, widest near the city.
const LAKE = ribbon(
    [
        [
            [250, 204],
            [170, 240],
            [110, 280],
            [86, 334],
        ],
    ],
    (s) => 1.5 + 9.5 * Math.sin(Math.PI * s ** 1.5),
);

// Tiny deterministic RNG so the city lights don't jump between renders.
function rng(seed: number) {
    return () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
}

// City light clusters on the ground, in each place's home coordinates: [cx, cy, rx, ry, count]
const CLUSTERS: [PlaceId, number, number, number, number, number][] = [
    ["zurich", 160, 334, 46, 8, 26], // where the lake ends
    ["zurich", 232, 318, 54, 7, 18], // below ETH
    ["stuttgart", 520, 334, 56, 8, 24],
    ["cologne", 700, 348, 46, 7, 24],
    ["cologne", 816, 344, 32, 6, 12], // Leverkusen
    ["aachen", 960, 330, 52, 7, 18],
    ["sf", 1480, 300, 90, 16, 40], // Bay Area
    ["sf", 1430, 270, 30, 8, 12],
];

const rand = rng(7);
const LIGHTS = CLUSTERS.flatMap(([id, cx, cy, rx, ry, n]) =>
    Array.from({ length: n }, () => {
        const a = rand() * Math.PI * 2;
        const d = Math.sqrt(rand());
        return {
            x: cx + Math.cos(a) * rx * d + OFFSET[id][0],
            y: cy + Math.sin(a) * ry * d + OFFSET[id][1],
            r: 0.5 + rand() * 0.6,
            o: 0.25 + rand() * 0.5,
        };
    }),
);

// Distant forest between the Alps and the sea: patches of tiny crowns hugging the rolling horizon.
// [x0, x1, depth below the horizon line, conifer share] — conifers (Black Forest) towards the Alps.
const FOREST_PATCHES: [number, number, number, number][] = [
    [360, 450, 2, 0.9],
    [395, 500, 12, 0.85],
    [440, 540, 26, 0.75],
    [490, 600, 4, 0.6],
    [530, 625, 16, 0.5],
    [585, 680, 36, 0.4],
    [610, 715, 6, 0.35],
    [660, 760, 20, 0.25],
    [705, 800, 3, 0.15],
    [745, 840, 14, 0.1],
    [790, 862, 30, 0.05],
    [820, 868, 5, 0.05],
];

function forestPatch([x0, x1, d0, conifer]: [number, number, number, number], rand: () => number) {
    const depth = d0 * 1.5 + 14; // pulled towards the viewer
    const r = 1.9 + depth * 0.05; // crowns grow slightly towards the viewer
    const thick = 5 + depth * 0.3;
    const top = (x: number) => H - hillHeight(x) + depth;
    // edges thin out: crowns get lower near both ends of a patch
    const taper = (x: number) => Math.sin(Math.PI * Math.min(Math.max((x - x0) / (x1 - x0), 0), 1)) ** 0.6;
    let x = x0;
    let d = `M${f1(x)},${f1(top(x) + thick * 0.5)}`;
    while (x < x1) {
        const w = r * (1.4 + rand() * 0.9);
        const nx = Math.min(x + w, x1);
        const lift = (0.7 + rand() * 0.6) * taper((x + nx) / 2);
        const by = top(nx) + thick * 0.5 * (1 - taper(nx));
        if (rand() < conifer) {
            d += ` L${f1((x + nx) / 2)},${f1(top((x + nx) / 2) - r * 2.1 * lift)} L${f1(nx)},${f1(by)}`;
        } else {
            const ry = Math.max(r * 1.3 * lift, 0.2);
            d += ` A${f1((nx - x) / 2)},${f1(ry)} 0 0 1 ${f1(nx)},${f1(by)}`;
        }
        x = nx;
    }
    // soft, slightly wavy underside back to the start
    for (let bx = x1; bx >= x0; bx -= 8) {
        d += ` L${f1(bx)},${f1(top(bx) + thick * (0.55 + 0.45 * taper(bx)) + Math.sin(bx / 9) * 0.8)}`;
    }
    return d + " Z";
}

const forestRand = rng(23);
const FOREST = FOREST_PATCHES.map((p) => forestPatch(p, forestRand));

function Region({
    id,
    hit,
    label,
    children,
}: {
    id: PlaceId;
    hit: { x: number; y: number; w: number; h: number };
    label: { x: number; y: number };
    children: ReactNode;
}) {
    const navigate = useNavigate();
    const place = places.find((p) => p.id === id)!;
    const clickable = Boolean(place.to);

    return (
        <g
            transform={shift(id)}
            className={`region${clickable ? " region--link" : ""}`}
            onClick={clickable ? () => navigate(place.to!) : undefined}
            role={clickable ? "link" : undefined}
            tabIndex={clickable ? 0 : undefined}
            aria-label={place.label}
        >
            {/* invisible hover area */}
            <rect className="region-hit" x={hit.x} y={hit.y} width={hit.w} height={hit.h} />
            {children}
            {/* hover bubble: place name + what I did there; its tip sits just below the label point.
                Places drawn scaled (Korea) get the bubble scaled back to normal size. */}
            <foreignObject
                className="region-label"
                x={label.x - 130}
                y={label.y - 58}
                width="260"
                height="66"
                transform={
                    SCALE[id]
                        ? `translate(${label.x} ${label.y}) scale(${1 / SCALE[id].s}) translate(${-label.x} ${-label.y})`
                        : undefined
                }
            >
                <div className="bubble-wrap">
                    <div className="bubble">
                        <span className="bubble-place">{place.label}</span>
                        <span className="bubble-role">{place.role}</span>
                    </div>
                </div>
            </foreignObject>
        </g>
    );
}

export default function Landscape({ focus }: { focus?: PlaceId }) {
    return (
        <div className={focus ? "landscape-debug" : "landscape-wrap"}>
            <svg
                className="landscape"
                viewBox={focus ? focusBox(focus) : `0 0 ${W} ${VH}`}
                preserveAspectRatio="xMidYMax meet"
                role="img"
                aria-label="A twilight landscape seen from above, following the Rhine from Switzerland past Stuttgart, Cologne and Aachen into the Atlantic, with San Francisco on the far shore."
            >
                <defs>
                    <linearGradient id="horizonGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#8fb2e6" stopOpacity="0" />
                        <stop offset="0.7" stopColor="#8fb2e6" stopOpacity="0.14" />
                        <stop offset="1" stopColor="#a9c4ee" stopOpacity="0.34" />
                    </linearGradient>
                    <radialGradient id="afterglow" cx="0.5" cy="1" r="0.5">
                        <stop offset="0" stopColor="#c9d8f5" stopOpacity="0.3" />
                        <stop offset="0.5" stopColor="#7d9fd8" stopOpacity="0.1" />
                        <stop offset="1" stopColor="#7d9fd8" stopOpacity="0" />
                    </radialGradient>
                    {/* ground: hazy and light at the horizon, dark in the foreground */}
                    <linearGradient id="ground" x1="0" y1={H} x2="0" y2={VH} gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#2a4278" />
                        <stop offset="0.12" stopColor="#1a2e5a" />
                        <stop offset="0.45" stopColor="#101f42" />
                        <stop offset="1" stopColor="#050a18" />
                    </linearGradient>
                    <linearGradient id="haze" x1="0" y1={H} x2="0" y2={H + 130} gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#5d80bb" stopOpacity="0.45" />
                        <stop offset="1" stopColor="#5d80bb" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="sea" x1="0" y1={H} x2="0" y2={VH} gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#4a6aa2" />
                        <stop offset="0.25" stopColor="#253f72" />
                        <stop offset="1" stopColor="#081227" />
                    </linearGradient>
                    <linearGradient id="alpsFade" x1="0" y1="58" x2="0" y2="166" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#2c4677" />
                        <stop offset="0.6" stopColor="#1f3666" />
                        <stop offset="0.85" stopColor="#1b3060" stopOpacity="0.85" />
                        <stop offset="1" stopColor="#1b3060" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="laserFade" x1="0" y1="287" x2="0" y2="-30" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#7dffa8" />
                        <stop offset="0.55" stopColor="#3dff7e" stopOpacity="0.85" />
                        <stop offset="1" stopColor="#3dff7e" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="domeFade" x1="0" y1="92" x2="0" y2="166" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#2e4a7c" />
                        <stop offset="0.6" stopColor="#213a6a" />
                        <stop offset="0.85" stopColor="#1c3262" stopOpacity="0.85" />
                        <stop offset="1" stopColor="#1c3262" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="foothillFade" x1="0" y1="180" x2="0" y2="262" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#1b3060" />
                        <stop offset="0.6" stopColor="#1b3060" stopOpacity="0.6" />
                        <stop offset="1" stopColor="#1b3060" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hillFade" x1="0" y1="270" x2="0" y2="324" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#192d57" />
                        <stop offset="0.65" stopColor="#192d57" />
                        <stop offset="1" stopColor="#192d57" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="water" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#4f73ad" />
                        <stop offset="1" stopColor="#6c8fc8" />
                    </linearGradient>
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2" result="b" />
                        <feMerge>
                            <feMergeNode in="b" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* ── sky near the horizon ── */}
                <rect x="0" y="0" width={W} height={H} fill="url(#horizonGlow)" />
                <ellipse cx="1220" cy={H} rx="560" ry="130" fill="url(#afterglow)" />

                {/* ── ground ── */}
                <path fill="url(#ground)" d={GROUND} />
                {/* Alpine foothills in front of the mountains */}
                <path
                    fill="url(#foothillFade)"
                    d="M-10,196 Q60,176 140,198 Q220,182 300,204 Q370,198 470,240 Q500,256 520,262 L-10,262 Z"
                />
                {/* distant forest along the horizon, between the Alps and the sea */}
                <g className="forest">
                    {FOREST.map((d, i) => (
                        <path key={i} d={d} />
                    ))}
                </g>
                {/* Swabian hills around Stuttgart */}
                <path
                    transform={shift("stuttgart")}
                    fill="url(#hillFade)"
                    d="M410,324 Q450,272 510,292 Q560,268 650,324 Z"
                />

                {/* ── the Atlantic, widening towards the viewer ── */}
                <path
                    fill="url(#sea)"
                    d={`M880,${H} L1450,${H} C1430,176 1396,210 1402,258 C1406,296 1382,330 1396,370 C1408,410 1420,450 1430,${VH} L1060,${VH} C1092,430 1124,390 1128,344 C1132,300 1110,262 1072,244 C1020,222 930,188 880,${H} Z`}
                />
                {[160, 192, 214, 240, 280, 330, 390, 450].map((y, i) => (
                    <line
                        key={y}
                        className="wave"
                        x1={[940, 1000, 1060, 1110, 1130, 1140, 1150, 1160][i]}
                        x2={1340 - i * 2}
                        y1={y}
                        y2={y}
                    />
                ))}

                {/* ── Lake Zurich, running from the mountains towards the viewer ── */}
                <path transform={shift("zurich")} className="lake" d={LAKE} />

                {/* ── the Rhine: from the lake to the sea, wider as it goes ── */}
                {TRIBUTARIES.map((d, i) => (
                    <path key={i} className="river tributary" d={d} />
                ))}
                <path className="river" d={RIVER} />
                <path className="river-shimmer" d={SHIMMER} />
                {BRIDGES.map((b, i) => (
                    <g key={i} className="bridge-small">
                        <line x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} />
                        <line className="bridge-small-top" x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} />
                    </g>
                ))}
                {BARGES.map((p, i) => (
                    <g key={i} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.angle)})`}>
                        <rect className="barge" x="-4" y="-0.9" width="8" height="1.8" rx="0.6" />
                        <circle className="barge-light" cx="3" cy="0" r="0.45" />
                    </g>
                ))}

                {/* ── city lights ── */}
                <g className="lights">
                    {LIGHTS.map((l, i) => (
                        <circle key={i} cx={l.x} cy={l.y} r={l.r} opacity={l.o} />
                    ))}
                </g>

                {/* haze over everything near the horizon */}
                <path d={GROUND} fill="url(#haze)" pointerEvents="none" />

                {/* ── the Alps: standing on the ground right behind Lake Zurich, base fading into the foothills ── */}
                <g transform="translate(0 50)">
                    <path
                        fill="url(#alpsFade)"
                        d="M-10,170 L-10,122 L30,98 L58,112 L96,66 L122,92 L150,80 L178,104 L214,58 L246,96 L272,84 L300,108 L332,96 L372,140 L410,170 Z"
                    />
                    <g className="snow">
                        <polyline points="84,82 96,66 110,80" />
                        <polyline points="143,86 150,80 158,87" />
                        <polyline points="200,76 214,58 229,77" />
                        <polyline points="265,89 272,84 280,90" />
                    </g>
                </g>

                {/* ── Sierra Nevada behind Stanford: Half Dome, sheer face to the west, rounded back to the east ── */}
                <g>
                    <path
                        fill="url(#domeFade)"
                        opacity="0.75"
                        d="M1452,166 L1466,150 L1480,146 L1492,136 L1504,140 L1520,130 L1540,138 L1556,128 L1580,136 L1610,128 L1610,166 Z"
                    />
                    <path
                        fill="url(#domeFade)"
                        d="M1470,166 L1488,148 L1500,143 L1510,138 L1513,104 C1513.5,99 1516,95.5 1520,94 C1530,90.5 1546,92 1556,99 C1568,107 1576,120 1584,130 L1598,140 L1610,144 L1610,166 Z"
                    />
                    {/* granite: the shadowed cliff and a few vertical streaks on it */}
                    <path fill="#152a55" opacity="0.6" d="M1510,138 L1513,104 C1513.5,99 1516,95.5 1520,94 L1519,112 L1516,140 Z" />
                    <path className="snow" opacity="0.5" d="M1513.5,101 C1514,97 1516.5,95 1520,94 C1530,90.5 1546,92 1556,99 C1564,104.5 1570,112 1576,120" />
                    <path className="snow" opacity="0.25" d="M1515.5,100 V124 M1517.6,97 V116" />
                </g>

                {/* ── landmarks ── */}
                <Region id="zurich" hit={{ x: 0, y: 50, w: 400, h: 310 }} label={{ x: 230, y: 250 }}>
                    <Zurich />
                </Region>
                <Region id="stuttgart" hit={{ x: 400, y: 200, w: 230, h: 150 }} label={{ x: 520, y: 220 }}>
                    <Stuttgart />
                    {/* hover: a green laser fires from the TRUMPF tower into the sky */}
                    <g className="laser" aria-hidden="true">
                        <line className="laser-glow" x1="571" y1="287" x2="561" y2="-30" pathLength="1" />
                        <line className="laser-beam" x1="571" y1="287" x2="561" y2="-30" pathLength="1" />
                        <circle className="laser-spark" cx="571" cy="287" r="1.6" />
                    </g>
                </Region>
                <Region id="cologne" hit={{ x: 630, y: 190, w: 230, h: 190 }} label={{ x: 750, y: 196 }}>
                    <Cologne />
                </Region>
                <Region id="aachen" hit={{ x: 870, y: 210, w: 200, h: 140 }} label={{ x: 970, y: 226 }}>
                    <Aachen />
                </Region>
                <Region id="korea" hit={{ x: 1060, y: 110, w: 110, h: 70 }} label={{ x: 1115, y: 108 }}>
                    <Korea />
                </Region>
                <Region id="sf" hit={{ x: 1210, y: 170, w: 390, h: 200 }} label={{ x: 1440, y: 190 }}>
                    <SanFrancisco />
                </Region>

                {/* ── little robots roaming the foreground (clickable) ── */}
                {!focus && <Robots />}
            </svg>
        </div>
    );
}
