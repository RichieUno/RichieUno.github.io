import Stars from "@/components/Stars";
import { places } from "@/data/places";

export default function Projects() {
    return (
        <main className="page sky">
            <Stars />
            <div className="page-content">
                <h1>Projects</h1>
                <p className="muted">Following the river, from the Alps to the Bay.</p>
                <ol className="stations">
                    {places.map((p) => (
                        <li key={p.id}>
                            <h2>{p.label}</h2>
                            <p className="muted">Coming soon.</p>
                        </li>
                    ))}
                </ol>
            </div>
        </main>
    );
}
