import { Link, useParams } from "react-router";
import Stars from "@/components/Stars";
import { robots, type ProjectSection } from "@/data/robots";
import NotFound from "@/pages/NotFound";

function Section({ s }: { s: ProjectSection }) {
    if (s.placeholder) {
        return (
            <section className="project project--soon">
                <h2>{s.title}</h2>
                <p className="muted">Coming soon.</p>
            </section>
        );
    }
    return (
        <section className="project">
            {s.image && <img className="project-image" src={s.image.src} alt={s.image.alt} loading="lazy" />}
            {s.kicker && <p className="project-kicker">{s.kicker}</p>}
            <h2>{s.title}</h2>
            {s.authors && <p className="project-authors muted">{s.authors}</p>}
            {s.description && <p>{s.description}</p>}
            {s.topics && (
                <ul className="project-topics">
                    {s.topics.map((t) => (
                        <li key={t}>{t}</li>
                    ))}
                </ul>
            )}
            {s.links && (
                <p className="project-links">
                    {s.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                            {l.label} ↗
                        </a>
                    ))}
                </p>
            )}
        </section>
    );
}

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
                {robot.sections.map((s) => (
                    <Section key={s.title} s={s} />
                ))}
            </div>
        </main>
    );
}
