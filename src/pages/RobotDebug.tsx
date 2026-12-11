import { useParams } from "react-router";
import Robots, { PLACEMENT } from "@/components/robots";
import type { RobotId } from "@/data/robots";

// Dev only: /#/debug/robot/<id> shows one robot zoomed in on a plain ground, for previews.
export default function RobotDebug() {
    const { id } = useParams() as { id: RobotId };
    const p = PLACEMENT[id] as { x?: number; x0?: number; x1?: number; y: number };
    const x0 = (p.x0 ?? p.x!) - 25;
    const x1 = (p.x1 ?? p.x!) + 25;
    const box = `${x0} ${p.y - 45} ${x1 - x0} 60`;
    return (
        <svg
            className="landscape debug-robot"
            viewBox={box}
            style={{ background: "#0b1530", width: "100vw", height: "100vh" }}
        >
            <rect x={x0} y={p.y} width={x1 - x0} height="20" fill="#101f42" />
            <Robots only={id} />
        </svg>
    );
}
