// The stations along the river, left to right.
// Set `to` (a route like "/projects/zurich") later to make a place clickable.
export type PlaceId = "zurich" | "stuttgart" | "cologne" | "aachen" | "korea" | "sf";

export type Place = {
    id: PlaceId;
    label: string;
    /** What I did there (subtitle on the projects page). */
    role: string;
    years?: string;
    to?: string;
};

export const places: Place[] = [
    { id: "zurich", label: "Zürich", role: "M.Sc. Robotics, Systems and Control", years: "2024 – 2026" },
    { id: "stuttgart", label: "Stuttgart", role: "Mechanical Engineering Internship · TRUMPF", years: "2023 – 2024" },
    { id: "cologne", label: "Cologne · Leverkusen", role: "High school" },
    { id: "aachen", label: "Aachen", role: "B.Sc. in Mechanical Engineering", years: "2020 – 2024" },
    { id: "korea", label: "Daejeon · KAIST", role: "Student exchange", years: "2022" },
    { id: "sf", label: "San Francisco · Stanford", role: "Visiting research stay · Master thesis" },
];

// The same places in the order I lived there, for the CV timeline.
export const timeline: PlaceId[] = ["cologne", "aachen", "korea", "stuttgart", "zurich", "sf"];
