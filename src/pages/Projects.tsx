import { Link } from "react-router";
import Stars from "@/components/Stars";
import { MediaRow } from "@/components/MediaView";
import { places } from "@/data/places";
import { entries, highlights, projectHref } from "@/data/projects";

const placeLabel = (id: string) => places.find((p) => p.id === id)!.label;

export default function Projects() {
    return (
        <main className="page sky">
            <Stars />
            <div className="page-content page-content--full">
                <h1>Projects</h1>
                <p className="muted">A few highlights, and everything else below.</p>

                <div className="highlights">
                    {highlights.map((h, i) => (
                        <article key={h.title} className={`highlight${i % 2 ? " highlight--flip" : ""}`}>
                            <Link className="highlight-media" to={projectHref(h.project, h.section)} tabIndex={-1}>
                                {h.media.length > 0 ? (
                                    <MediaRow media={h.media} />
                                ) : (
                                    <div className="media-soon">Pictures and videos coming soon</div>
                                )}
                            </Link>
                            <div className="highlight-text">
                                <p className="project-kicker">{h.kicker}</p>
                                <h2>{h.title}</h2>
                                {h.text.split("\n\n").map((para) => (
                                    <p key={para}>{para}</p>
                                ))}
                                <p>
                                    <Link to={projectHref(h.project, h.section)}>Read more →</Link>
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <h2 className="all-projects-title">All projects</h2>
                <ul className="project-cards">
                    {entries.map((e) => (
                        <li key={e.label}>
                            <Link className="project-card" to={projectHref(e.project, e.section)}>
                                <span className="project-kicker">
                                    {placeLabel(e.place)}
                                    {e.years && ` · ${e.years}`}
                                </span>
                                <span className="project-card-title">{e.label}</span>
                                <span className="muted">{e.summary}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}
