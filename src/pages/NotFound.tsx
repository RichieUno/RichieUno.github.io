import { Link } from "react-router";
import Stars from "@/components/Stars";

export default function NotFound() {
    return (
        <main className="page sky">
            <Stars />
            <div className="page-content">
                <h1>Lost at sea</h1>
                <p className="muted">
                    This page doesn't exist. <Link to="/">Back to shore</Link>
                </p>
            </div>
        </main>
    );
}
