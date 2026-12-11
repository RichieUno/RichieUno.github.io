import type { Patrol } from "./types";
import { useTime } from "./useTime";

/*
 * Spot with the arm: an all-yellow quadruped with its yellow arm folded on its back, trotting back and forth.
 * Cycle: walk right → pause → walk left → pause. The arm always stays folded.
 * Drawn facing right in local coordinates, origin on the ground under the body centre.
 */

const SPEED = 7; // units / s
const PAUSE = 7; // s at each end
const STRIDE = 1.4; // half stride length
const LIFT = 1.1; // swing foot height
const PERIOD = (4 * STRIDE) / SPEED; // stance covers 2·STRIDE in half a period
const SEG = 4.4; // thigh / shin length
const HIP_Y = -7.4;
const HIPS = [5.2, -5.2]; // front, rear

const f = (n: number) => n.toFixed(2);
const rad = (d: number) => (d * Math.PI) / 180;

/** Walk / pause schedule → position, heading, whether walking, and time into the pause. */
function schedule(t: number, x0: number, x1: number) {
    const walk = (x1 - x0) / SPEED;
    const c = t % (2 * (walk + PAUSE));
    if (c < walk) return { x: x0 + c * SPEED, dir: 1, walking: true, pt: 0 };
    if (c < walk + PAUSE) return { x: x1, dir: 1, walking: false, pt: c - walk };
    const c2 = c - walk - PAUSE;
    if (c2 < walk) return { x: x1 - c2 * SPEED, dir: -1, walking: true, pt: 0 };
    return { x: x0, dir: -1, walking: false, pt: c2 - walk };
}

/** Two-link leg from hip to foot with the knee bent backwards (towards −x). */
function legPath(hx: number, hy: number, fx: number, fy: number) {
    const dx = fx - hx;
    const dy = fy - hy;
    const d = Math.min(Math.hypot(dx, dy), 2 * SEG - 0.01);
    const h = Math.sqrt(SEG * SEG - (d * d) / 4);
    const kx = hx + dx / 2 + (-dy / d) * h;
    const ky = hy + dy / 2 + (dx / d) * h;
    return `M${f(hx)} ${f(hy)}L${f(kx)} ${f(ky)}L${f(fx)} ${f(fy)}`;
}

/** Foot offset for a trot phase u (stance: slides back on the ground, swing: lifts forward). */
function foot(u: number) {
    const w = ((u % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    return { dx: STRIDE * Math.cos(w), lift: w > Math.PI ? -LIFT * Math.sin(w) : 0 };
}

export default function Spot({ x0, x1, y }: Patrol) {
    const t = useTime();
    const { x, dir, walking } = schedule(t, x0, x1);
    const ph = (2 * Math.PI * t) / PERIOD;

    // Body bob: dips slightly twice per gait cycle while trotting.
    const bob = walking ? -0.25 * Math.abs(Math.cos(ph)) : 0;

    // Legs: diagonal pairs share a phase. Pair A = front-near + rear-far, pair B = the other two.
    const leg = (hipX: number, u: number, far: boolean) => {
        const o = walking ? foot(u) : { dx: 0, lift: 0 };
        const hx = hipX + (far ? 0.6 : 0);
        const hy = HIP_Y + bob + (far ? -0.3 : 0);
        const fx = hx + 0.6 + o.dx;
        const fy = (far ? -0.3 : 0) - o.lift;
        return { d: legPath(hx, hy, fx, fy), fx, fy };
    };
    const legs = [
        { ...leg(HIPS[0], ph + Math.PI, true), far: true },
        { ...leg(HIPS[1], ph, true), far: true },
        { ...leg(HIPS[0], ph, false), far: false },
        { ...leg(HIPS[1], ph + Math.PI, false), far: false },
    ];

    // Arm: always stowed in a low Z on the back (absolute link angles, deg).
    const a1 = -155; // shoulder link
    const a2 = -5; // forearm
    const a3 = 32; // wrist / gripper, resting over the nose
    const bx = 3.6;
    const by = -11.6 + bob; // arm mount sits on a small pedestal on top of the back
    const sx = bx + 4.6 * Math.cos(rad(a1));
    const sy = by + 4.6 * Math.sin(rad(a1));
    const ex = sx + 6.4 * Math.cos(rad(a2));
    const ey = sy + 6.4 * Math.sin(rad(a2));

    return (
        <g transform={`translate(${f(x)} ${f(y)}) scale(${dir} 1)`}>
            <ellipse className="rb-shadow" cx="0" cy="0.2" rx="10" ry="1.3" />

            {/* far legs */}
            {legs
                .filter((l) => l.far)
                .map((l, i) => (
                    <g key={`f${i}`} opacity="0.7">
                        <path className="rb-limb-accent" strokeWidth="1.3" d={l.d} />
                        <circle className="rb-dark" cx={f(l.fx)} cy={f(l.fy - 0.5)} r="0.6" />
                    </g>
                ))}

            {/* body: all yellow, with a small dark camera nose */}
            <g transform={`translate(0 ${f(bob)})`}>
                <rect className="rb-accent" x="-8.4" y="-10.6" width="16.8" height="3" rx="1" />
                <rect className="rb-dark" x="-8.4" y="-8.1" width="16.8" height="0.5" rx="0.25" opacity="0.35" />
                <path className="rb-dark" d="M7 -10.3L9 -9.8L9 -8L7 -7.8Z" />
                <circle className="rb-led" cx="8.2" cy="-9" r="0.32" />
            </g>

            {/* near legs, with hip joints */}
            {legs
                .filter((l) => !l.far)
                .map((l, i) => (
                    <g key={`n${i}`}>
                        <path className="rb-limb-accent" strokeWidth="1.5" d={l.d} />
                        <circle className="rb-dark" cx={f(l.fx)} cy={f(l.fy - 0.6)} r="0.7" />
                    </g>
                ))}
            {HIPS.map((hx) => (
                <circle key={hx} className="rb-dark" cx={hx} cy={f(HIP_Y + bob)} r="1" />
            ))}

            {/* arm: base, shoulder link, forearm, closed gripper */}
            <rect className="rb-accent" x={f(bx - 1.4)} y={f(by - 0.2)} width="2.8" height="1.6" rx="0.4" />
            <path
                className="rb-limb-accent"
                strokeWidth="1.3"
                d={`M${f(bx)} ${f(by)}L${f(sx)} ${f(sy)}L${f(ex)} ${f(ey)}`}
            />
            <circle className="rb-dark" cx={f(sx)} cy={f(sy)} r="0.6" />
            <g transform={`translate(${f(ex)} ${f(ey)}) rotate(${f(a3)})`}>
                <circle className="rb-dark" cx="0" cy="0" r="0.75" />
                <path className="rb-dark" d="M0 -0.7L2.8 -0.4L2.8 0.1L0 0.3Z" />
                <path className="rb-dark" d="M0.4 0.2L2.6 0.5L2.6 0.9L0.4 0.7Z" />
            </g>

            <rect className="robot-hit" x="-11" y="-20" width="22" height="22" />
        </g>
    );
}
