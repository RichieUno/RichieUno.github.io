import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { places, type PlaceId } from "@/data/places";

/*
 * Twilight panorama, drawn in a 1600 x 420 box anchored to the bottom of the screen.
 * The horizon sits at y = 250. Everything above it is a distant silhouette,
 * everything below it is ground, water or the river.
 *
 * Left → right: Switzerland · Stuttgart · Cologne/Leverkusen · Aachen · Atlantic · San Francisco
 */

const H = 250; // horizon

function Region({
    id,
    hit,
    labelX,
    labelY,
    children,
}: {
    id: PlaceId;
    hit: { x: number; y: number; w: number; h: number };
    labelX: number;
    labelY: number;
    children: ReactNode;
}) {
    const navigate = useNavigate();
    const place = places.find((p) => p.id === id)!;
    const clickable = Boolean(place.to);

    return (
        <g
            className={`region${clickable ? " region--link" : ""}`}
            onClick={clickable ? () => navigate(place.to!) : undefined}
            role={clickable ? "link" : undefined}
            tabIndex={clickable ? 0 : undefined}
            aria-label={place.label}
        >
            {/* invisible hover area */}
            <rect className="region-hit" x={hit.x} y={hit.y} width={hit.w} height={hit.h} />
            {children}
            <text className="region-label" x={labelX} y={labelY} textAnchor="middle">
                {place.label}
            </text>
        </g>
    );
}

export default function Landscape() {
    return (
        <div className="landscape-wrap">
            <svg
                className="landscape"
                viewBox="0 0 1600 420"
                preserveAspectRatio="xMidYMax meet"
                role="img"
                aria-label="A twilight landscape following the Rhine from Switzerland past Stuttgart, Cologne and Aachen into the Atlantic, with San Francisco on the far shore."
            >
                <defs>
                    <linearGradient id="horizonGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#8fb2e6" stopOpacity="0" />
                        <stop offset="0.75" stopColor="#8fb2e6" stopOpacity="0.16" />
                        <stop offset="1" stopColor="#a9c4ee" stopOpacity="0.38" />
                    </linearGradient>
                    <radialGradient id="afterglow" cx="0.5" cy="1" r="0.5">
                        <stop offset="0" stopColor="#c9d8f5" stopOpacity="0.32" />
                        <stop offset="0.5" stopColor="#7d9fd8" stopOpacity="0.12" />
                        <stop offset="1" stopColor="#7d9fd8" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#0d1a3a" />
                        <stop offset="1" stopColor="#040814" />
                    </linearGradient>
                    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#4a6ea8" />
                        <stop offset="0.35" stopColor="#223f74" />
                        <stop offset="1" stopColor="#0a1530" />
                    </linearGradient>
                    <linearGradient id="water" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#5b80bb" />
                        <stop offset="1" stopColor="#7194cc" />
                    </linearGradient>
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2.2" result="b" />
                        <feMerge>
                            <feMergeNode in="b" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* ── sky near the horizon ── */}
                <rect x="0" y="0" width="1600" height={H} fill="url(#horizonGlow)" />
                <ellipse cx="1180" cy={H} rx="520" ry="150" fill="url(#afterglow)" />

                {/* ── ground ── */}
                <rect x="0" y={H} width="1600" height={420 - H} fill="url(#ground)" />

                {/* ── the Atlantic ── */}
                <path
                    fill="url(#sea)"
                    d={`M1080,${H} L1372,${H} C1352,290 1330,350 1352,420 L1040,420 C1080,370 1112,330 1104,300 C1098,280 1088,266 1080,${H} Z`}
                />
                {[268, 286, 312, 344, 384].map((y, i) => (
                    <line key={y} className="wave" x1={1150 + i * 6} x2={1290 - i * 10} y1={y} y2={y} />
                ))}

                {/* ── the Rhine: thin in the Alps, wider towards the sea ── */}
                <path className="river" strokeWidth="2" d="M0,302 C20,298 40,294 58,292" />
                <path
                    className="river"
                    strokeWidth="3"
                    d="M244,290 C320,284 382,312 462,306 C540,300 600,290 680,298"
                />
                <path
                    className="river"
                    strokeWidth="4.5"
                    d="M680,298 C760,306 820,314 900,305 C980,296 1040,294 1104,302"
                />

                {/* ── 1. Switzerland ── */}
                <Region id="zurich" hit={{ x: 0, y: 80, w: 370, h: 230 }} labelX={185} labelY={78}>
                    <path
                        className="far"
                        d={`M0,${H} L0,168 L38,140 L66,162 L108,104 L138,140 L168,120 L198,150 L234,94 L268,148 L300,132 L346,192 L380,${H} Z`}
                    />
                    <polyline className="snow" points="96,122 108,104 121,121" />
                    <polyline className="snow" points="159,128 168,120 178,129" />
                    <polyline className="snow" points="222,112 234,94 247,113" />
                    <path
                        className="near"
                        d={`M0,${H} L0,214 L60,196 L120,214 L176,200 L246,212 L318,206 L386,${H} Z`}
                    />
                    {/* ETH Zurich main building: long facade with the central dome */}
                    <g className="building">
                        <rect x="206" y="203" width="18" height="9" />
                        <rect x="262" y="203" width="18" height="9" />
                        <rect x="222" y="198" width="42" height="14" />
                        <path d="M232,198 Q243,184 254,198 Z" />
                        <rect x="241.5" y="182" width="3" height="4" />
                    </g>
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                        <rect key={i} className="window" x={226 + i * 6.4} y="205" width="1.6" height="3" />
                    ))}
                    {/* Lake Zurich */}
                    <path className="lake" d="M52,292 C90,281 190,280 246,290 C190,298 92,300 52,292 Z" />
                </Region>

                {/* ── 2. Stuttgart ── */}
                <Region id="stuttgart" hit={{ x: 380, y: 160, w: 240, h: 150 }} labelX={500} labelY={176}>
                    <path className="far" d={`M372,${H} Q430,212 494,232 Q548,206 616,${H} Z`} />
                    <path className="near" d={`M392,${H} Q450,232 508,244 Q560,236 604,${H} Z`} />
                    {/* TRUMPF: saw-tooth factory hall + office block */}
                    <path
                        className="building"
                        d={`M462,${H} L462,236 L474,227 L474,236 L486,227 L486,236 L498,227 L498,236 L510,227 L510,236 L522,227 L522,236 L530,236 L530,${H} Z`}
                    />
                    <rect className="building" x="530" y="230" width="22" height="20" />
                    <rect className="building" x="542" y="214" width="3" height="16" />
                    <text className="sign" x="541" y="238.5" textAnchor="middle">
                        TRUMPF
                    </text>
                </Region>

                {/* ── 3. Cologne / Leverkusen ── */}
                <Region id="cologne" hit={{ x: 630, y: 140, w: 240, h: 170 }} labelX={750} labelY={148}>
                    {/* Cologne Cathedral: twin west spires, nave, crossing spire */}
                    <g className="building">
                        <rect x="664" y="204" width="11" height="46" />
                        <rect x="679" y="204" width="11" height="46" />
                        <path d="M664,204 L669.5,160 L675,204 Z" />
                        <path d="M679,204 L684.5,160 L690,204 Z" />
                        <rect x="690" y="228" width="44" height="22" />
                        <path d="M690,228 L712,218 L734,228 Z" />
                        <path d="M716,222 L719,204 L722,222 Z" />
                        <rect x="734" y="232" width="10" height="18" />
                    </g>
                    <line className="detail" x1="669.5" y1="182" x2="669.5" y2="196" />
                    <line className="detail" x1="684.5" y1="182" x2="684.5" y2="196" />
                    {/* Leverkusen: chem park + the illuminated Bayer cross */}
                    <g className="building">
                        <rect x="770" y="238" width="30" height="12" />
                        <rect x="804" y="232" width="18" height="18" />
                        <rect x="828" y="240" width="26" height="10" />
                        <rect x="842" y="214" width="4" height="26" />
                    </g>
                    <line className="detail" x1="786" y1={H} x2="786" y2="186" />
                    <line className="detail" x1="838" y1={H} x2="838" y2="186" />
                    <line className="detail" x1="786" y1="188" x2="838" y2="188" />
                    <g className="bayer" filter="url(#glow)">
                        <circle cx="812" cy="204" r="13" />
                        <text x="812" y="205.7" textAnchor="middle">
                            BAYER
                        </text>
                        <text x="812" y="205.7" textAnchor="middle" transform="rotate(90 812 204)">
                            BAYER
                        </text>
                    </g>
                </Region>

                {/* ── 4. Aachen ── */}
                <Region id="aachen" hit={{ x: 880, y: 170, w: 190, h: 140 }} labelX={975} labelY={182}>
                    {/* Aachen Cathedral: west tower, octagon with dome, tall gothic choir */}
                    <g className="building">
                        <rect x="898" y="214" width="12" height="36" />
                        <path d="M898,214 L904,198 L910,214 Z" />
                        <rect x="910" y="226" width="26" height="24" />
                        <path d="M910,226 Q923,208 936,226 Z" />
                        <rect x="921.5" y="210" width="3" height="5" />
                        <rect x="936" y="220" width="28" height="30" />
                        <path d="M936,220 L950,208 L964,220 Z" />
                    </g>
                    {[0, 1, 2].map((i) => (
                        <rect key={i} className="window" x={941 + i * 8} y="225" width="2" height="18" />
                    ))}
                    {/* RWTH Super C */}
                    <path
                        className="building"
                        d={`M992,${H} L992,208 L1054,208 L1054,224 L1010,224 L1010,234 L1046,234 L1046,${H} Z`}
                    />
                </Region>

                {/* ── 5. San Francisco ── */}
                <Region id="sf" hit={{ x: 1200, y: 150, w: 400, h: 160 }} labelX={1420} labelY={160}>
                    {/* Marin headland and the far shore */}
                    <path className="far" d={`M1212,${H} Q1236,226 1270,${H} Z`} />
                    <path className="far" d={`M1362,${H} Q1410,230 1460,242 Q1526,224 1600,236 L1600,${H} Z`} />
                    {/* Golden Gate Bridge */}
                    <g className="bridge">
                        <line x1="1250" y1="241" x2="1404" y2="241" strokeWidth="1.6" />
                        <path d="M1250,240 Q1266,214 1284,186 Q1327,238 1370,186 Q1388,214 1404,240" fill="none" />
                        {[1296, 1308, 1320, 1334, 1346, 1358].map((x) => (
                            <line
                                key={x}
                                x1={x}
                                x2={x}
                                y1={x < 1327 ? 200 + (x - 1284) * 0.95 : 200 + (1370 - x) * 0.95}
                                y2="241"
                                strokeWidth="0.5"
                            />
                        ))}
                        <rect x="1282" y="184" width="4" height="66" className="tower" />
                        <rect x="1368" y="184" width="4" height="66" className="tower" />
                        <line x1="1281" x2="1287" y1="196" y2="196" strokeWidth="1" />
                        <line x1="1367" x2="1373" y1="196" y2="196" strokeWidth="1" />
                    </g>
                    {/* Stanford: Hoover Tower, Memorial Church, palms */}
                    <g className="building">
                        <rect x="1496" y="196" width="11" height="54" />
                        <rect x="1494" y="186" width="15" height="10" />
                        <path d="M1495,186 Q1501.5,174 1508,186 Z" />
                        <rect x="1500.5" y="170" width="2" height="5" />
                        <rect x="1522" y="232" width="34" height="18" />
                        <path d="M1522,232 L1539,222 L1556,232 Z" />
                    </g>
                    <path className="window" d="M1535,250 L1535,240 Q1539,234 1543,240 L1543,250 Z" />
                    <g className="palm">
                        <path d="M1474,250 Q1476,232 1472,216" />
                        <path d="M1472,216 Q1462,212 1456,220 M1472,216 Q1482,210 1488,218 M1472,216 Q1466,206 1460,206 M1472,216 Q1478,206 1486,207" />
                        <path d="M1578,250 Q1576,234 1580,220" />
                        <path d="M1580,220 Q1570,215 1564,222 M1580,220 Q1590,214 1596,222 M1580,220 Q1574,210 1568,210 M1580,220 Q1586,210 1594,211" />
                    </g>
                </Region>
            </svg>
        </div>
    );
}
