import { useMemo } from "react";
import type { Patrol } from "./types";
import { useTime } from "./useTime";

/*
 * Unitree A2 quadruped carrying an I2RT YAM arm. It tidies up three small objects forever:
 * walk to one, crouch, grasp, carry it to a pseudo-random spot, put it down, repeat.
 * Everything is a pure function of time: a seeded, cyclic task schedule is built once
 * (the last tasks put every object back to its start spot, so the loop closes seamlessly).
 */

const f = (n: number) => n.toFixed(2);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => k * k * (3 - 2 * k);

// --- geometry (local coords: facing right, origin on the ground under the body centre) ---
const HIP_Y = -6.2; // hip height when standing
const LEG = 3.4; // thigh = shin length
const SHOULDER = { x: 3, y: -10 }; // arm base on the back, toward the front
const ARM = 4.8; // upper arm = forearm length
const REACH_X = 10.5; // object x (local) when the robot stands ready to grab it
const CROUCH = 1.8;
const SPEED = 8; // units / s
const STRIDE = 3.2;
const OBJ_Y = -0.9; // object centre on the ground
const HOLD = 1.9; // wrist → held object centre

// arm poses in polar form around the shoulder: radius, angle, gripper angle
type ArmPose = { r: number; a: number; g: number };
const STOW: ArmPose = { r: 6.05, a: -3.01, g: Math.PI };
const CARRY: ArmPose = { r: 6, a: -1.85, g: Math.PI / 2 }; // held above the body centre, so turning around is seamless
const REACH: ArmPose = (() => {
    const dx = REACH_X - SHOULDER.x;
    const dy = OBJ_Y - HOLD - (SHOULDER.y + CROUCH);
    return { r: Math.hypot(dx, dy), a: Math.atan2(dy, dx), g: Math.PI / 2 };
})();
const mixArm = (p: ArmPose, q: ArmPose, k: number): ArmPose => ({
    r: lerp(p.r, q.r, k),
    a: lerp(p.a, q.a, k),
    g: lerp(p.g, q.g, k),
});

// --- schedule ---
type Task = {
    obj: number;
    from: number;
    to: number;
    x0: number;
    d1: number;
    xa: number;
    d2: number;
    xb: number;
};
const PH = {
    idle: 0.6,
    reach: 1.1,
    grasp: 0.4,
    lift: 0.9,
    place: 1.0,
    release: 0.4,
    retract: 0.9,
};
const walkTime = (dx: number) => Math.max(0.4, Math.abs(dx) / SPEED);
const taskTime = (k: Task) =>
    PH.idle +
    walkTime(k.xa - k.x0) +
    PH.reach +
    PH.grasp +
    PH.lift +
    walkTime(k.xb - k.xa) +
    PH.place +
    PH.release +
    PH.retract;

function buildSchedule(x0: number, x1: number) {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const lo = x0 + 8;
    const hi = x1 - 8;
    const start = [lo + 0.1 * (hi - lo), lo + 0.5 * (hi - lo), lo + 0.9 * (hi - lo)];
    const pos = [...start];
    const moves: { obj: number; from: number; to: number }[] = [];
    let last = -1;
    for (let n = 0; n < 24; n++) {
        let obj = Math.floor(rnd() * 3);
        if (obj === last) obj = (obj + 1) % 3;
        let to = pos[obj];
        for (let tries = 0; tries < 50; tries++) {
            const c = lo + rnd() * (hi - lo);
            const clear = [0, 1, 2].every((j) => j === obj || (Math.abs(c - pos[j]) > 6 && Math.abs(c - start[j]) > 6));
            if (clear && Math.abs(c - pos[obj]) > 25) {
                to = c;
                break;
            }
        }
        moves.push({ obj, from: pos[obj], to });
        pos[obj] = to;
        last = obj;
    }
    // close the loop: every object back home (random targets never block another's home)
    for (let obj = 0; obj < 3; obj++) if (pos[obj] !== start[obj]) moves.push({ obj, from: pos[obj], to: start[obj] });

    // robot stance x for handling an object at ox when arriving from rx
    const stance = (rx: number, ox: number) => {
        let dir = rx <= ox ? 1 : -1;
        if (ox - dir * REACH_X < x0 - 2) dir = -1;
        if (ox - dir * REACH_X > x1 + 2) dir = 1;
        return ox - dir * REACH_X;
    };
    // robot starts each loop where the last task ended (approximated by a second pass)
    let rx = start[0];
    let tasks: Task[] = [];
    for (let pass = 0; pass < 2; pass++) {
        tasks = moves.map((m) => {
            const xa = stance(rx, m.from);
            const xb = stance(xa, m.to);
            const k = {
                ...m,
                x0: rx,
                xa,
                xb,
                d1: Math.sign(m.from - xa),
                d2: Math.sign(m.to - xb),
            };
            rx = xb;
            return k;
        });
    }
    tasks[0].x0 = rx; // exact closure
    const total = tasks.reduce((s, k) => s + taskTime(k), 0);
    return { tasks, start, total };
}

type Pose = {
    x: number;
    dir: number;
    drop: number;
    gait: number;
    amp: number;
    arm: ArmPose;
    open: number;
    carried: number;
    objs: number[];
};

function poseAt(s: ReturnType<typeof buildSchedule>, t: number): Pose {
    let tt = ((t % s.total) + s.total) % s.total;
    const objs = [...s.start];
    let i = 0;
    for (; i < s.tasks.length - 1; i++) {
        const d = taskTime(s.tasks[i]);
        if (tt < d) break;
        tt -= d;
        objs[s.tasks[i].obj] = s.tasks[i].to;
    }
    const k = s.tasks[i];
    const prev = s.tasks[(i + s.tasks.length - 1) % s.tasks.length];
    const p: Pose = {
        x: k.x0,
        dir: prev.d2 || 1,
        drop: 0,
        gait: 0,
        amp: 0,
        arm: STOW,
        open: 1,
        carried: -1,
        objs,
    };
    const walk = (xa: number, xb: number, dur: number, u: number) => {
        const d = u * dur;
        const dist = (Math.abs(xb - xa) * d) / dur;
        p.x = xa + Math.sign(xb - xa) * dist;
        if (xb !== xa) p.dir = Math.sign(xb - xa);
        p.gait = dist / (2 * STRIDE);
        p.amp = Math.min(1, d / 0.3, (dur - d) / 0.3);
    };
    const w1 = walkTime(k.xa - k.x0);
    const w2 = walkTime(k.xb - k.xa);
    const seq: [number, (u: number) => void][] = [
        [PH.idle, () => {}],
        [w1, (u) => walk(k.x0, k.xa, w1, u)],
        [
            PH.reach,
            (u) => {
                p.drop = CROUCH * ease(u);
                p.arm = mixArm(STOW, REACH, ease(u));
            },
        ],
        [
            PH.grasp,
            (u) => {
                p.drop = CROUCH;
                p.arm = REACH;
                p.open = 1 - u;
            },
        ],
        [
            PH.lift,
            (u) => {
                p.drop = CROUCH * (1 - ease(u));
                p.arm = mixArm(REACH, CARRY, ease(u));
                p.open = 0;
                p.carried = k.obj;
            },
        ],
        [
            w2,
            (u) => {
                walk(k.xa, k.xb, w2, u);
                p.arm = CARRY;
                p.open = 0;
                p.carried = k.obj;
            },
        ],
        [
            PH.place,
            (u) => {
                p.drop = CROUCH * ease(u);
                p.arm = mixArm(CARRY, REACH, ease(u));
                p.open = 0;
                p.carried = k.obj;
            },
        ],
        [
            PH.release,
            (u) => {
                p.drop = CROUCH;
                p.arm = REACH;
                p.open = u;
            },
        ],
        [
            PH.retract,
            (u) => {
                p.drop = CROUCH * (1 - ease(u));
                p.arm = mixArm(REACH, STOW, ease(u));
            },
        ],
    ];
    for (let j = 0; j < seq.length; j++) {
        // standing spot per phase: pickup stance for reach…lift, drop-off stance afterwards
        if (j >= 2) {
            p.x = j < 5 ? k.xa : k.xb;
            p.dir = (j < 5 ? k.d1 : k.d2) || p.dir;
        }
        if (j === 5) p.x = k.xa;
        if (j >= 7) objs[k.obj] = k.to; // released at its new spot
        const [dur, apply] = seq[j];
        if (tt < dur || j === seq.length - 1) {
            apply(Math.min(1, tt / dur));
            break;
        }
        tt -= dur;
    }
    return p;
}

// --- drawing helpers ---
/** 2-link IK joint between a and b (equal links L), on the side accepted by `pick`. */
function knee(ax: number, ay: number, bx: number, by: number, L: number, pick: (nx: number, ny: number) => boolean) {
    let dx = bx - ax;
    let dy = by - ay;
    const d = Math.max(0.3, Math.min(Math.hypot(dx, dy), 2 * L - 0.01));
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const h = Math.sqrt(L * L - (d / 2) ** 2);
    let nx = -dy;
    let ny = dx;
    if (!pick(nx, ny)) {
        nx = -nx;
        ny = -ny;
    }
    return { x: ax + (dx * d) / 2 + nx * h, y: ay + (dy * d) / 2 + ny * h };
}

function Leg({ hx, hy, fx, fy, far }: { hx: number; hy: number; fx: number; fy: number; far?: boolean }) {
    const k = knee(hx, hy, fx, fy, LEG, (nx) => nx < 0); // knees point backward
    return (
        <g>
            <path
                className={far ? "rb-limb-dark" : "rb-limb"}
                strokeWidth={far ? 1.1 : 1.3}
                d={`M${f(hx)} ${f(hy)}L${f(k.x)} ${f(k.y)}L${f(fx)} ${f(fy)}`}
            />
            <circle className={far ? "rb-dark" : "rb-joint"} cx={f(hx)} cy={f(hy)} r="1.2" />
            <circle className="rb-joint" cx={f(k.x)} cy={f(k.y)} r="0.6" />
            <circle className="rb-dark" cx={f(fx)} cy={f(fy - 0.4)} r="0.5" />
        </g>
    );
}

function Obj({ i, x, y }: { i: number; x: number; y: number }) {
    return i === 1 ? (
        <circle className="rb-accent" cx={f(x)} cy={f(y)} r="0.95" />
    ) : (
        <rect
            className={i === 0 ? "rb-object" : "rb-accent"}
            x={f(x - 0.9)}
            y={f(y - 0.9)}
            width="1.8"
            height="1.8"
            rx="0.25"
        />
    );
}

export default function A2Yam({ x0, x1, y }: Patrol) {
    const t = useTime();
    const sched = useMemo(() => buildSchedule(x0, x1), [x0, x1]);
    const p = poseAt(sched, t);

    const bob = p.amp * 0.3 * Math.abs(Math.sin(2 * Math.PI * p.gait));
    const by = p.drop + bob; // body offset (down = +)
    // trot: diagonal pairs (near-front + far-hind) and (far-front + near-hind)
    const foot = (hip: number, ph: number) => {
        const q = ((ph % 1) + 1) % 1;
        const off = q < 0.5 ? STRIDE / 2 - STRIDE * (q / 0.5) : -STRIDE / 2 + STRIDE * ((q - 0.5) / 0.5);
        const lift = q < 0.5 ? 0 : Math.sin((Math.PI * (q - 0.5)) / 0.5) * 1.2;
        return { x: hip + off * p.amp, y: -lift * p.amp };
    };
    const legs = [
        { hip: 4.8, ph: p.gait, far: false },
        { hip: -4.8, ph: p.gait, far: true },
        { hip: 4.8, ph: p.gait + 0.5, far: true },
        { hip: -4.8, ph: p.gait + 0.5, far: false },
    ];
    const sh = { x: SHOULDER.x, y: SHOULDER.y + by };
    const wr = {
        x: sh.x + p.arm.r * Math.cos(p.arm.a),
        y: sh.y + p.arm.r * Math.sin(p.arm.a),
    };
    const el = knee(sh.x, sh.y, wr.x, wr.y, ARM, (_, ny) => ny < 0); // elbow up
    const gx = Math.cos(p.arm.g);
    const gy = Math.sin(p.arm.g);
    const spread = 0.95 + 0.45 * p.open;
    const finger = (s: number) => {
        const bx = wr.x + gx * 0.9 - gy * s * spread;
        const bY = wr.y + gy * 0.9 + gx * s * spread;
        return `M${f(bx)} ${f(bY)}l${f(gx * 1.4)} ${f(gy * 1.4)}`;
    };

    return (
        <g>
            {p.objs.map((ox, i) =>
                i === p.carried ? null : (
                    <g key={i}>
                        <ellipse className="rb-shadow" cx={f(ox)} cy={y} rx="1.4" ry="0.4" />
                        <Obj i={i} x={ox} y={y + OBJ_Y} />
                    </g>
                ),
            )}
            <g transform={`translate(${f(p.x)} ${y}) scale(${p.dir} 1)`}>
                <ellipse className="rb-shadow" cx="0.5" cy="0" rx="9" ry="1" />
                {legs
                    .filter((l) => l.far)
                    .map((l, i) => {
                        const ft = foot(l.hip, l.ph);
                        return <Leg key={i} far hx={l.hip + 0.5} hy={HIP_Y + by - 0.3} fx={ft.x + 0.5} fy={ft.y} />;
                    })}
                {/* body + sensor head */}
                <rect className="rb-body" x="-7.5" y={f(-9.2 + by)} width="15" height="2.9" rx="1.1" />
                <rect className="rb-light" x="-6.5" y={f(-9.2 + by)} width="12" height="0.9" rx="0.45" />
                <rect className="rb-dark" x="7" y={f(-9 + by)} width="2.4" height="1.9" rx="0.7" />
                <circle className="rb-led" cx="8.7" cy={f(-8.1 + by)} r="0.32" />
                {/* YAM arm: pedestal, two links, wrist, parallel gripper */}
                <rect className="rb-dark" x="1.9" y={f(-10 + by)} width="2.2" height="1" rx="0.3" />
                <path
                    className="rb-limb-dark"
                    strokeWidth="1"
                    d={`M${f(sh.x)} ${f(sh.y)}L${f(el.x)} ${f(el.y)}L${f(wr.x)} ${f(wr.y)}`}
                />
                <circle className="rb-light" cx={f(el.x)} cy={f(el.y)} r="0.55" />
                <circle className="rb-dark" cx={f(sh.x)} cy={f(sh.y)} r="0.7" />
                <path
                    className="rb-limb-dark"
                    strokeWidth="1.2"
                    d={`M${f(wr.x)} ${f(wr.y)}l${f(gx * 0.9)} ${f(gy * 0.9)}`}
                />
                <path
                    className="rb-limb"
                    strokeWidth="0.45"
                    d={
                        `M${f(wr.x + gx * 0.9 - gy * spread)} ${f(wr.y + gy * 0.9 + gx * spread)}l${f(2 * gy * spread)} ${f(-2 * gx * spread)}` +
                        finger(1) +
                        finger(-1)
                    }
                />
                {p.carried >= 0 && <Obj i={p.carried} x={wr.x + gx * HOLD} y={wr.y + gy * HOLD} />}
                {legs
                    .filter((l) => !l.far)
                    .map((l, i) => {
                        const ft = foot(l.hip, l.ph);
                        return <Leg key={i} hx={l.hip} hy={HIP_Y + by} fx={ft.x} fy={ft.y} />;
                    })}
                <rect className="robot-hit" x="-10" y="-20" width="22" height="21" />
            </g>
        </g>
    );
}
