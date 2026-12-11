import { Link, useParams } from "react-router";
import Stars from "@/components/Stars";
import { robots } from "@/data/robots";
import NotFound from "@/pages/NotFound";

export default function ProjectDetail() {
    const { id } = useParams();
    const robot = robots.find((r) => r.id === id);
    if (!robot) return <NotFound />;
    return (
        <main className="page sky">
            <Stars />
            <div className="page-content">
                <p className="muted">
                    <Link to="/">← Back to the landscape</Link>
                </p>
                <h1>{robot.project}</h1>
                <p className="muted">{robot.label}</p>
                <p>{robot.blurb}</p>
            </div>
        </main>
    );
}
