import Stars from "@/components/Stars";
import { profile } from "@/data/profile";

export default function CV() {
    return (
        <main className="page sky">
            <Stars />
            <div className="page-content page-content--wide">
                <h1>CV</h1>
                <p className="muted">
                    <a href={profile.cv} target="_blank" rel="noreferrer">Open the PDF ↗</a>
                </p>
                <iframe className="cv-frame" src={profile.cv} title="CV" />
            </div>
        </main>
    );
}
