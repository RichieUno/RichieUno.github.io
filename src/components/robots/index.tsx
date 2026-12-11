import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { robots, type RobotId } from "@/data/robots";
import { projects, projectHref } from "@/data/projects";
import G1 from "./G1";
import Spot from "./Spot";
import RIVR from "./RIVR";
import Mimic from "./Mimic";
import Fizzy from "./Fizzy";
import A2Yam from "./A2Yam";

/*
 * Little robots roaming the foreground. Each robot file draws itself in scene coordinates
 * inside the area it is given here and animates with the shared clock (useTime.ts).
 * Clicking one opens its project page.
 *
 * Free foreground (in front of the river): left of the Neckar x 40–480, y 380–470;
 * in front of Aachen x 870–1050, y 380–440; in front of Stanford x 1440–1590, y 370–420.
 */
export const PLACEMENT = {
    mimic: { x: 112, y: 424 },
    g1: { x0: 180, x1: 300, y: 398 },
    spot: { x0: 270, x1: 350, y: 446 },
    rivr: { x0: 380, x1: 450, y: 412 },
    fizzy: { x0: 930, x1: 1010, y: 404 },
    a2yam: { x0: 1450, x1: 1585, y: 396 },
} as const;

/** All robots are drawn a bit larger than their files' native size. */
const SCALE = 1.6;

/**
 * Scales a robot about the middle of its ground line. The patrol range handed to the robot
 * is shrunk by the same factor, so after scaling it still roams exactly the PLACEMENT range.
 */
function scaled<P extends { x?: number; x0?: number; x1?: number; y: number }>(p: P) {
    const cx = p.x ?? (p.x0! + p.x1!) / 2;
    const inner = (v: number) => cx + (v - cx) / SCALE;
    const props = p.x !== undefined ? { ...p } : { ...p, x0: inner(p.x0!), x1: inner(p.x1!) };
    const transform = `translate(${cx} ${p.y}) scale(${SCALE}) translate(${-cx} ${-p.y})`;
    return { props, transform };
}

function RobotLink({ id, children }: { id: RobotId; children: ReactNode }) {
    const navigate = useNavigate();
    const robot = robots.find((r) => r.id === id)!;
    const project = projects.find((p) => p.id === robot.project)!;
    const go = () => navigate(projectHref(robot.project, robot.section));
    return (
        <g
            className="robot"
            role="link"
            tabIndex={0}
            aria-label={`${robot.label}: ${project.title}`}
            onClick={go}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && go()}
        >
            <title>{`${robot.label} — ${project.title}`}</title>
            <g transform={scaled(PLACEMENT[id]).transform}>{children}</g>
        </g>
    );
}

export default function Robots({ only }: { only?: RobotId }) {
    const show = (id: RobotId) => !only || only === id;
    return (
        <g className="robots">
            {show("mimic") && (
                <RobotLink id="mimic">
                    <Mimic {...scaled(PLACEMENT.mimic).props} />
                </RobotLink>
            )}
            {show("g1") && (
                <RobotLink id="g1">
                    <G1 {...scaled(PLACEMENT.g1).props} />
                </RobotLink>
            )}
            {show("rivr") && (
                <RobotLink id="rivr">
                    <RIVR {...scaled(PLACEMENT.rivr).props} />
                </RobotLink>
            )}
            {show("spot") && (
                <RobotLink id="spot">
                    <Spot {...scaled(PLACEMENT.spot).props} />
                </RobotLink>
            )}
            {show("fizzy") && (
                <RobotLink id="fizzy">
                    <Fizzy {...scaled(PLACEMENT.fizzy).props} />
                </RobotLink>
            )}
            {show("a2yam") && (
                <RobotLink id="a2yam">
                    <A2Yam {...scaled(PLACEMENT.a2yam).props} />
                </RobotLink>
            )}
        </g>
    );
}
