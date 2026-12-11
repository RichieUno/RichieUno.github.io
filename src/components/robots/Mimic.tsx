import type { Spot } from "./types";
import { useTime } from "./useTime";

/*
 * mimic-style bimanual tabletop: two slim arms on posts at the back of a small table, each
 * ending in a little dexterous hand. Calm 16 s loop: one hand picks up the cube, hands it over
 * in the middle, the other hand sets it down on the far side — then the same in reverse.
 * Hand paths are keyframed; the arms follow by 2-link inverse kinematics (elbow up).
 */

const L1 = 5.8; // upper arm
const L2 = 5.8; // forearm
const SH = { x: 12, y: -14 }; // shoulder, mirrored per side (relative to table centre / ground)
const HALF = 8; // seconds per transfer

// Keyframes [time, dx, dy, grip] in "own side" units (dx > 0 = towards the arm's own side).
type Key = [number, number, number, number];
const GIVER: Key[] = [
    [0, 7.5, -16, 0],
    [1.0, 7, -15.5, 0],
    [1.6, 7, -13.4, 0],
    [2.0, 7, -13.4, 1],
    [2.8, 7, -17, 1],
    [3.6, 2.4, -18, 1],
    [4.3, 2.4, -18, 1],
    [4.6, 2.4, -18, 0],
    [5.6, 7.5, -16, 0],
];
const TAKER: Key[] = [
    [0, 7.5, -16, 0],
    [2.6, 7.5, -16, 0],
    [3.6, 2.4, -18, 0],
    [4.0, 2.4, -18, 1],
    [4.6, 2.4, -18, 1],
    [5.4, 7, -17, 1],
    [6.0, 7, -13.4, 1],
    [6.4, 7, -13.4, 0],
    [7.0, 7, -15.5, 0],
    [7.8, 7.5, -16, 0],
];
// Cube centre, in giver-side units (shares segment times with the hands so they stay in sync).
const CUBE: Key[] = [
    [0, 7, -10.6, 0],
    [2.0, 7, -10.6, 0],
    [2.8, 7, -14.3, 0],
    [3.6, 0, -17.6, 0],
    [4.6, 0, -17.6, 0],
    [5.4, -7, -14.3, 0],
    [6.0, -7, -10.6, 0],
];

const ease = (u: number) => u * u * (3 - 2 * u);
const f = (n: number) => n.toFixed(2);

/** Smoothly interpolated keyframe value at time tt. */
function sample(keys: Key[], tt: number) {
    const last = keys[keys.length - 1];
    if (tt >= last[0]) return { x: last[1], y: last[2], g: last[3] };
    let i = 0;
    while (keys[i + 1][0] <= tt) i++;
    const [t0, x0, y0, g0] = keys[i];
    const [t1, x1, y1, g1] = keys[i + 1];
    const u = ease(Math.max(0, (tt - t0) / (t1 - t0)));
    return { x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u, g: g0 + (g1 - g0) * u };
}

/** One arm: post at side s (-1 left, +1 right), wrist target (scene coords), grip 0..1. */
function Arm({ x, y, s, wx, wy, g }: { x: number; y: number; s: number; wx: number; wy: number; g: number }) {
    const sx = x + s * SH.x;
    const sy = y + SH.y;
    const dx = wx - sx;
    const dy = wy - sy;
    const d = Math.min(Math.hypot(dx, dy), L1 + L2 - 0.01);
    const off = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
    const a1 = Math.atan2(dy, dx) + s * off; // elbow up for both sides
    const ex = sx + L1 * Math.cos(a1);
    const ey = sy + L1 * Math.sin(a1);
    const a2 = Math.atan2(wy - ey, wx - ex); // forearm / hand direction
    const spread = 0.75 - 0.5 * g; // fingers open wide, close in
    const finger = (da: number, len: number) => (
        <line
            className="rb-limb-dark"
            strokeWidth={0.45}
            x1={f(wx)}
            y1={f(wy)}
            x2={f(wx + len * Math.cos(a2 + da))}
            y2={f(wy + len * Math.sin(a2 + da))}
        />
    );
    return (
        <g>
            {/* post + shoulder */}
            <rect className="rb-dark" x={f(sx - 0.8)} y={f(sy)} width="1.6" height="3.6" />
            <rect className="rb-joint" x={f(sx - 1.4)} y={f(y - 10.9)} width="2.8" height="0.6" rx="0.2" />
            <polyline
                className="rb-limb"
                strokeWidth={1.25}
                points={`${f(sx)},${f(sy)} ${f(ex)},${f(ey)} ${f(wx)},${f(wy)}`}
            />
            <circle className="rb-joint" cx={f(sx)} cy={f(sy)} r="0.95" />
            <circle className="rb-joint" cx={f(ex)} cy={f(ey)} r="0.7" />
            {/* hand: palm + fingers + thumb */}
            {finger(spread, 1.7)}
            {finger(spread * 0.2, 1.9)}
            {finger(-spread, 1.5)}
            <circle className="rb-light" cx={f(wx)} cy={f(wy)} r="0.75" />
        </g>
    );
}

export default function Mimic({ x, y }: Spot) {
    const t = useTime();
    const phase = Math.floor(t / HALF) % 2;
    const tt = t % HALF;
    const s = phase === 0 ? -1 : 1; // side of the giving hand (left first)
    const giver = sample(GIVER, tt);
    const taker = sample(TAKER, tt);
    const cube = sample(CUBE, tt);
    const left = s === -1 ? giver : taker;
    const right = s === -1 ? taker : giver;

    return (
        <g>
            <ellipse className="rb-shadow" cx={x} cy={y} rx="17" ry="2" />
            {/* table: back legs, front legs, top seen slightly from above, front apron */}
            <rect className="rb-dark" x={x - 11.5} y={y - 10} width="1" height="8.6" />
            <rect className="rb-dark" x={x + 10.5} y={y - 10} width="1" height="8.6" />
            <rect className="b-dark" x={x - 13.5} y={y - 8} width="1.2" height="8" />
            <rect className="b-dark" x={x + 12.3} y={y - 8} width="1.2" height="8" />
            <polygon
                className="rb-light"
                points={`${x - 13},${y - 11} ${x + 13},${y - 11} ${x + 14.2},${y - 8.6} ${x - 14.2},${y - 8.6}`}
            />
            <rect className="rb-body" x={x - 14.2} y={y - 8.6} width="28.4" height="1.2" />
            {/* a cup sitting front-centre */}
            <polygon
                className="rb-accent"
                points={`${x - 0.9},${y - 11.4} ${x + 0.9},${y - 11.4} ${x + 0.7},${y - 9.4} ${x - 0.7},${y - 9.4}`}
            />
            {/* the cube being passed around */}
            <rect
                className="rb-object"
                x={f(x + s * cube.x - 1)}
                y={f(y + cube.y - 1)}
                width="2"
                height="2"
                rx="0.25"
            />
            <Arm x={x} y={y} s={-1} wx={x - left.x} wy={y + left.y} g={left.g} />
            <Arm x={x} y={y} s={1} wx={x + right.x} wy={y + right.y} g={right.g} />
            <rect className="robot-hit" x={x - 17} y={y - 25} width="34" height="27" />
        </g>
    );
}
