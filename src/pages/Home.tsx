import { Link } from "react-router";
import Landscape from "@/components/Landscape";
import Stars from "@/components/Stars";
import { profile } from "@/data/profile";

export default function Home() {
    return (
        <main className="home sky">
            <Stars />
            <section className="intro">
                <img className="avatar" src={profile.photo} alt={profile.name} />
                <h1>{profile.name}</h1>
                <p>{profile.tagline}</p>
                <div className="intro-about">
                    {profile.about.map((para) => (
                        <p key={para}>{para}</p>
                    ))}
                    <p className="intro-cta">
                        <Link to="/projects">Check out my projects →</Link>
                    </p>
                </div>
            </section>
            <Landscape />
        </main>
    );
}
