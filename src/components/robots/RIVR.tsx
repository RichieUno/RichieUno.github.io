import type { Patrol } from "./types";
import { useTime } from "./useTime";

/*
 * RIVR legged-wheeled delivery robot: a low body on four bent legs, each ending in a powered
 * wheel, a parcel on its back and a small lidar head at the front.
 * Cycle: drive right → lift the front leg as if testing a curb → drive back → little happy hop.
 * Drawn facing right with the origin on the ground under the body centre.
 */

const SPEED = 11; // units / s
const STEP = 1.8; // s, curb-step routine at x1
const HOP = 1.3; // s, happy hop at x0
const R = 1.6; // wheel radius
const L1 = 2.6; // thigh length
const L2 = 2.6; // shank length

const f = (n: number) => n.toFixed(2);
const smooth = (u: number) => u * u * (3 - 2 * u);
const bump = (u: number) => Math.sin(Math.PI * Math.min(1, Math.max(0, u)));

/** Two-link IK: knee point between hip and axle, bent towards side `s` (+1 forward, -1 back). */
function knee(hx: number, hy: number, ax: number, ay: number, s: number) {
    const dx = ax - hx;
    const dy = ay - hy;
    const d = Math.min(Math.hypot(dx, dy), L1 + L2 - 0.01);
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const mx = hx + (dx * a) / d;
    const my = hy + (dy * a) / d;
    // perpendicular to hip→axle; choose the one pointing towards side s
    const px = -dy / d;
    const py = dx / d;
    const sign = px * s >= 0 ? 1 : -1;
    return [mx + sign * h * px, my + sign * h * py];
}

/** Time → pose: position, heading, distance rolled, body offset, front-wheel lift, hop height. */
function pose(t: number, x0: number, x1: number) {
    const span = x1 - x0;
    const drive = span / SPEED;
    const cycle = 2 * drive + STEP + HOP;
    const c = t % cycle;
    const laps = Math.floor(t / cycle) * 2 * span;
    let x = x0, dir = 1, dist = laps, body = 0, lift = 0, hop = 0, pitch = 0;
    if (c < drive) {
        const u = c / drive;
        x = x0 + span * smooth(u);
        dist += span * smooth(u);
        body = 0.12 * Math.sin(c * 11) * bump(u); // suspension wobble while rolling
    } else if (c < drive + STEP) {
        const u = (c - drive) / STEP;
        x = x1;
        dist += span;
        lift = 1.7 * bump(u * 1.25 - 0.1); // front leg up, hold, down
        body = -0.35 * bump(u);
        pitch = -4 * bump(u * 1.25 - 0.1);
    } else if (c < 2 * drive + STEP) {
        const u = (c - drive - STEP) / drive;
        x = x1 - span * smooth(u);
        dir = -1;
        dist += span + span * smooth(u);
        body = 0.12 * Math.sin(c * 11) * bump(u);
    } else {
        const u = (c - 2 * drive - STEP) / HOP;
        dir = -1;
        dist += 2 * span;
        body = -0.9 * bump(u / 0.35) - 0.5 * bump((u - 0.7) / 0.3); // crouch, land squash
        hop = 1.8 * bump((u - 0.3) / 0.42);
    }
    return { x, dir, dist, body, lift, hop, pitch };
}

function Wheel({ x, y, a, far }: { x: number; y: number; a: number; far?: boolean }) {
    return (
        <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(a)})`}>
            <circle className="rb-dark" r={R} />
            <circle className="rb-joint" r={R * 0.55} />
            {!far && <path className="rb-limb" strokeWidth="0.3" d={`M${-R * 0.85} 0H${R * 0.85}M0 ${-R * 0.85}V${R * 0.85}`} />}
        </g>
    );
}

export default function RIVR({ x0, x1, y }: Patrol) {
    const t = useTime();
    const { x, dir, dist, body, lift, hop, pitch } = pose(t, x0, x1);
    const a = ((dist / R) * 180) / Math.PI; // rolling angle (always forward in local frame)
    const by = -6 + body; // hip line height
    const hipF = 3.4, hipR = -3.4, axF = 4.9, axR = -4.9;
    // near legs: [hipX, axleX, axleY, knee side]
    const legs = [
        [hipF, axF, -R - lift, 1],
        [hipR, axR, -R, -1],
    ] as const;
    const legPath = (hx: number, ax: number, ay: number, s: number, dx = 0, dy = 0) => {
        const [kx, ky] = knee(hx, by, ax, ay, s);
        return `M${f(hx + dx)} ${f(by + dy)}L${f(kx + dx)} ${f(ky + dy)}L${f(ax + dx)} ${f(ay + dy)}`;
    };

    return (
        <g transform={`translate(${f(x)} ${y}) scale(${dir} 1)`}>
            <ellipse className="rb-shadow" cx="0" cy="0.2" rx={f(7.5 - hop)} ry="1" />
            <rect className="robot-hit" x="-9" y="-14" width="18" height="16" />
            <g transform={`translate(0 ${f(-hop)})`}>
                {/* far-side legs and wheels, slightly offset back/up */}
                {legs.map(([hx, ax, ay, s], i) => (
                    <g key={`f${i}`}>
                        <path className="rb-limb-dark" strokeWidth="0.9" d={legPath(hx, ax, ay + lift * (i === 0 ? 0.9 : 0), s, -0.7, -0.4)} />
                        <Wheel x={ax - 0.7} y={ay - 0.4 + lift * (i === 0 ? 0.9 : 0)} a={a} far />
                    </g>
                ))}
                {/* blue body + parcel (no head), pitched slightly during the curb step */}
                <g transform={`rotate(${f(pitch)} -3.4 ${f(by)})`}>
                    <rect className="rb-object" x="-3.8" y={f(by - 5.8)} width="6.6" height="4.5" rx="0.3" />
                    <rect className="rb-dark" opacity="0.35" x="-0.9" y={f(by - 5.8)} width="0.8" height="4.5" />
                    <rect className="rb-blue" x="-5.6" y={f(by - 1.4)} width="11.2" height="2.4" rx="1.1" />
                    <rect className="rb-blue-light" x="-5" y={f(by - 1.4)} width="10" height="0.7" rx="0.35" />
                </g>
                {/* near legs and wheels */}
                {legs.map(([hx, ax, ay, s], i) => (
                    <g key={`n${i}`}>
                        <path className="rb-limb-blue" strokeWidth="1" d={legPath(hx, ax, ay, s)} />
                        <circle className="rb-joint" cx={f(hx)} cy={f(by)} r="0.7" />
                        <circle className="rb-joint" cx={f(knee(hx, by, ax, ay, s)[0])} cy={f(knee(hx, by, ax, ay, s)[1])} r="0.55" />
                        <Wheel x={ax} y={ay} a={a} />
                    </g>
                ))}
            </g>
        </g>
    );
}
