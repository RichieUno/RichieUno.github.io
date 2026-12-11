import type { Patrol } from "./types";
import { useTime } from "./useTime";

/*
 * Fizzy — the self-rolling robotic ball from RWTH Aachen's IRT (a kickable ball driven from
 * the inside by a single motor with an elastic drive train).
 * It rolls between two rest points; each trip follows the step response of an underdamped
 * spring–damper (a nod to the elastic drive), so it overshoots a little and wobbles to rest.
 * The shell markings rotate with rolling without slipping: angle = distance / radius.
 */

const R = 4.3; // ball radius
const HALF = 10; // seconds per trip (roll + rest)
const W = 1.7; // natural frequency [rad/s]
const ZETA = 0.5; // damping ratio → ~16 % overshoot
const WD = W * Math.sqrt(1 - ZETA * ZETA);

/** Underdamped unit step response: 0 at u = 0, overshoots, settles at 1. */
function step(u: number) {
    const e = Math.exp(-ZETA * W * u);
    return 1 - e * (Math.cos(WD * u) + (ZETA / Math.sqrt(1 - ZETA * ZETA)) * Math.sin(WD * u));
}

/** Ball centre x at time t: alternating trips between rest points a and b. */
function position(t: number, a: number, b: number) {
    const trip = Math.floor(t / HALF);
    const s = step(t - trip * HALF);
    return trip % 2 === 0 ? a + (b - a) * s : b + (a - b) * s;
}

const f = (n: number) => n.toFixed(2);

export default function Fizzy({ x0, x1, y }: Patrol) {
    const t = useTime();
    // keep rest points inset so the overshoot stays inside [x0, x1]
    const margin = R + 0.14 * (x1 - x0 - 2 * R);
    const a = x0 + margin;
    const b = x1 - margin;
    const x = position(t, a, b);
    const angle = ((x - x0) / R) * (180 / Math.PI); // rolling without slipping
    const cy = y - R;

    return (
        <g>
            <defs>
                <radialGradient id="fizzy-shade" cx="0.35" cy="0.3" r="0.75">
                    <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
                    <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
                    <stop offset="1" stopColor="#000" stopOpacity="0.35" />
                </radialGradient>
            </defs>

            {/* ground shadow */}
            <ellipse className="rb-shadow" cx={f(x)} cy={f(y + 0.2)} rx={f(R * 1.05)} ry="1" />

            {/* shell */}
            <circle className="rb-green" cx={f(x)} cy={f(cy)} r={R} />

            {/* rotating shell markings: equator seam, panel line, marker */}
            <g transform={`translate(${f(x)} ${f(cy)}) rotate(${f(angle)})`}>
                <line className="rb-limb-dark" x1={-R} y1="0" x2={R} y2="0" strokeWidth="0.9" />
                <path
                    className="rb-limb-dark"
                    d={`M ${f(-R * 0.55)} ${f(-R * 0.83)} Q 0 ${f(-R * 0.3)} ${f(R * 0.55)} ${f(-R * 0.83)}`}
                    strokeWidth="0.35"
                />
                <path
                    className="rb-limb-dark"
                    d={`M ${f(-R * 0.55)} ${f(R * 0.83)} Q 0 ${f(R * 0.3)} ${f(R * 0.55)} ${f(R * 0.83)}`}
                    strokeWidth="0.35"
                />
                <circle className="rb-accent" cx="0" cy={f(-R * 0.62)} r="0.55" />
            </g>

            {/* fixed shading and rim, so the ball reads as a sphere */}
            <circle cx={f(x)} cy={f(cy)} r={R} fill="url(#fizzy-shade)" />
            <circle className="rb-limb-dark" cx={f(x)} cy={f(cy)} r={f(R - 0.15)} strokeWidth="0.3" />

            {/* click target */}
            <circle className="robot-hit" cx={f(x)} cy={f(cy)} r={f(R + 3)} />
        </g>
    );
}
