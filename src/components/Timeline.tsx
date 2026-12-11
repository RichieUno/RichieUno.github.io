import { Link } from "react-router";
import { places, timeline } from "@/data/places";
import { entries, projectHref } from "@/data/projects";

// Where I have been, in order, with what I did there and the projects from that time.
export default function Timeline() {
    return (
        <ol className="stations">
            {timeline
                .map((id) => places.find((p) => p.id === id)!)
                .map((p) => {
                    const own = entries.filter((e) => e.place === p.id);
                    return (
                        <li key={p.id}>
                            <h2>
                                {p.label}
                                {p.years && <span className="station-years">{p.years}</span>}
                            </h2>
                            <p className="station-role">{p.role}</p>
                            {own.length > 0 && (
                                <ul className="station-projects">
                                    {own.map((e) => (
                                        <li key={e.label}>
                                            <Link to={projectHref(e.project, e.section)}>{e.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    );
                })}
        </ol>
    );
}
