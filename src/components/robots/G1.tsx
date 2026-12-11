import type { Patrol } from "./types";
import { patrol, useTime } from "./useTime";

/*
 * Unitree G1 humanoid: a compact dark biped with a faceless dome head that strolls back and
 * forth. Drawn in local coordinates facing right, origin at the ground point between its feet,
 * ~14 units tall. Gait: legs alternate (hip swing + knee bend on the forward swing), arms swing
 * opposite to the legs and the body bobs slightly at every step.
 */

const SPEED = 5; // units per second along the patrol
const STRIDE = 5; // ground covered per step, keeps feet roughly planted
const HIP_Y = -6;
const THIGH = 3;
const SHIN = 3;
const SHOULDER_Y = -10;
const ARM = 3.4;
const DEG = Math.PI / 180;

const f = (n: number) => n.toFixed(2);

/** Leg pose for gait phase φ: hip, knee and ankle points. */
function leg(phi: number) {
    const hip = 24 * DEG * Math.sin(phi);
    const knee = 38 * DEG * Math.max(0, Math.cos(phi)); // bend while swinging forward
    const kx = THIGH * Math.sin(hip);
    const ky = HIP_Y + THIGH * Math.cos(hip);
    const ax = kx + SHIN * Math.sin(hip - knee);
    const ay = ky + SHIN * Math.cos(hip - knee);
    return { kx, ky, ax, ay };
}

function Leg({ phi, near }: { phi: number; near: boolean }) {
    const { kx, ky, ax, ay } = leg(phi);
    return (
        <g>
            <path
                className={near ? "rb-limb" : "rb-limb-dark"}
                strokeWidth={1.1}
                d={`M0 ${HIP_Y}L${f(kx)} ${f(ky)}L${f(ax)} ${f(ay)}`}
            />
            {/* flat foot, toe pointing forward */}
            <rect
                className={near ? "rb-dark" : "rb-joint"}
                x={f(ax - 0.7)}
                y={f(ay - 0.2)}
                width="2.1"
                height="0.7"
                rx="0.3"
            />
            {/* round knee motor */}
            <circle className="rb-joint" cx={f(kx)} cy={f(ky)} r={near ? 0.75 : 0.6} />
        </g>
    );
}

function Arm({ swing, near }: { swing: number; near: boolean }) {
    const ex = ARM * Math.sin(swing);
    const ey = SHOULDER_Y + ARM * Math.cos(swing);
    return (
        <path
            className={near ? "rb-limb" : "rb-limb-dark"}
            strokeWidth={0.9}
            d={`M0 ${SHOULDER_Y}L${f(ex)} ${f(ey)}`}
        />
    );
}

export default function G1({ x0, x1, y }: Patrol) {
    const t = useTime();
    const { x, dir } = patrol(t, x0, x1, SPEED, 0.3);

    // One full gait cycle = two steps; offset so the still pose (t = 0) shows a stride.
    const phi = (t * SPEED * Math.PI) / STRIDE + 0.9;
    const nearPhi = phi;
    const farPhi = phi + Math.PI;
    const armSwing = 22 * DEG * Math.sin(phi);

    // Keep the lowest foot on the ground: this also gives the body its step-by-step bob.
    const ground = Math.max(leg(nearPhi).ay, leg(farPhi).ay);
    const lift = -ground - 0.5;

    return (
        <g transform={`translate(${f(x)} ${y}) scale(${dir} 1)`}>
            <ellipse className="rb-shadow" cx="0" cy="0.3" rx="4" ry="0.9" />
            <g transform={`translate(0 ${f(lift)})`}>
                {/* far side limbs, behind the body */}
                <Arm swing={armSwing} near={false} />
                <Leg phi={farPhi} near={false} />

                {/* pelvis with round hip motor */}
                <rect className="rb-dark" x="-1.4" y={HIP_Y - 1} width="2.8" height="1.6" rx="0.6" />
                {/* slim torso with silver chest plate */}
                <path className="rb-body" d="M-1.5 -10.8H1.5L1.1 -6.8H-1.1Z" />
                <path className="rb-light" d="M-0.5 -10.4H1.3L1 -8.2H-0.3Z" />
                <circle className="rb-joint" cx="0" cy={HIP_Y} r="0.85" />

                {/* neck + dome head with a dark face window, no features */}
                <rect className="rb-joint" x="-0.4" y="-11.6" width="0.8" height="1" />
                <path className="rb-light" d="M-1.5 -11.3Q-1.6 -14 0 -14Q1.6 -14 1.6 -12.2Q1.6 -11.3 0.8 -11.3Z" />
                <path className="rb-dark" d="M0.3 -13.1Q1.4 -13.1 1.45 -12.3Q1.4 -11.7 0.4 -11.8Z" />

                {/* near side limbs, in front */}
                <Leg phi={nearPhi} near />
                <Arm swing={-armSwing} near />
                <circle className="rb-joint" cx="0" cy={SHOULDER_Y} r="0.7" />
            </g>
            <rect className="robot-hit" x="-4.5" y="-16" width="9" height="17.5" />
        </g>
    );
}
