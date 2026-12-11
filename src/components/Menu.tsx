import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { profile } from "@/data/profile";

const pages = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Projects" },
    { to: "/cv", label: "CV" },
];

export default function Menu() {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const location = useLocation();

    useEffect(() => setOpen(false), [location.pathname]);

    useEffect(() => {
        if (!open) return;
        const onClick = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    return (
        <div className="menu" ref={ref}>
            <button
                className={`menu-button${open ? " is-open" : ""}`}
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
            >
                <span />
                <span />
                <span />
            </button>
            {open && (
                <nav className="menu-panel">
                    {pages.map((p) => (
                        <NavLink key={p.to} to={p.to} end>
                            {p.label}
                        </NavLink>
                    ))}
                    <hr />
                    {profile.links.map((l) => (
                        <a key={l.name} href={l.url} target="_blank" rel="noreferrer">
                            {l.name} ↗
                        </a>
                    ))}
                </nav>
            )}
        </div>
    );
}
