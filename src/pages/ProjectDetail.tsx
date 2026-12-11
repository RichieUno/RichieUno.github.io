import { useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import Stars from "@/components/Stars";
import MediaView from "@/components/MediaView";
import { projects, type ProjectSection } from "@/data/projects";
import NotFound from "@/pages/NotFound";

function Section({ s }: { s: ProjectSection }) {
    if (s.placeholder) {
        return (
            <section id={s.id} className="project project--soon">
                <h2>{s.title}</h2>
                <p className="muted">Coming soon.</p>
            </section>
        );
    }
    return (
        <section id={s.id} className="project">
            {s.media?.map((m) => (
                <MediaView key={m.src} m={m} className="project-image" />
            ))}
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
    const [params] = useSearchParams();
    const section = params.get("s");
    const project = projects.find((p) => p.id === id);

    // Land on the requested section (e.g. ?s=mimic), otherwise at the top.
    useEffect(() => {
        // (scroll the window itself: scrollIntoView would also scroll the overflow-hidden sky)
        const el = section && document.getElementById(section);
        window.scrollTo(0, el ? el.getBoundingClientRect().top + window.scrollY - 24 : 0);
    }, [id, section]);

    if (!project) return <NotFound />;
    return (
        <main className="page sky">
            <Stars />
            <div className="page-content">
                <p className="muted">
                    <Link to="/projects">← All projects</Link>
                </p>
                <h1>{project.title}</h1>
                {project.sections.map((s) => (
                    <Section key={s.id} s={s} />
                ))}
            </div>
        </main>
    );
}
