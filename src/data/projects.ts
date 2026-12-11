import sosImage from "@/assets/projects/sos.webp";
import rwrImage from "@/assets/projects/rwr.webp";
import type { PlaceId } from "@/data/places";

/*
 * All projects. Each project has its own page (/projects/<id>) made of one or more sections;
 * `entries` lists them for the CV timeline and the "all projects" overview — one entry can
 * point at a single section, so several entries may share a page (e.g. RWR and mimic).
 */

export type ProjectId =
    "fizzy" | "trumpf" | "sight-over-site" | "g1-locomotion" | "dexterous-manipulation" | "rivr" | "loco-manipulation";

export type Media = { kind: "image" | "video"; src: string; poster?: string; alt: string };
export type ProjectLink = { label: string; href: string };

export type ProjectSection = {
    /** Anchor for links straight to this section (/projects/<id>?s=<section id>). */
    id: string;
    title: string;
    /** Small line above the title, e.g. "Publication · arXiv 2025". */
    kicker?: string;
    authors?: string;
    description?: string;
    topics?: string[];
    media?: Media[];
    links?: ProjectLink[];
    /** Not written up yet: rendered as a quiet "coming soon" block. */
    placeholder?: boolean;
};

export type Project = { id: ProjectId; title: string; sections: ProjectSection[] };

export type ProjectEntry = {
    label: string;
    project: ProjectId;
    section?: string;
    place: PlaceId;
    years?: string;
    summary: string;
};

export type Highlight = {
    project: ProjectId;
    section?: string;
    kicker: string;
    title: string;
    text: string;
    media: Media[];
};

const soon = (id: string, title: string): ProjectSection => ({ id, title, placeholder: true });

export const projects: Project[] = [
    { id: "fizzy", title: "Fizzy, the ball robot", sections: [soon("fizzy", "Fizzy, the ball robot (RWTH IRT)")] },
    {
        id: "trumpf",
        title: "Mechanical Engineering Internship",
        sections: [soon("trumpf", "Mechanical Engineering Internship at TRUMPF")],
    },
    {
        id: "sight-over-site",
        title: "Sight over Site",
        sections: [
            {
                id: "paper",
                kicker: "Publication · arXiv 2025",
                title: "Sight Over Site: Perception-Aware Reinforcement Learning for Efficient Robotic Inspection",
                authors:
                    "Richard Kuhlmann, Jakob Wolfram, Boyang Sun, Jiaxu Xing, Davide Scaramuzza, Marc Pollefeys, Cesar Cadena",
                description: "A reinforcement learning pipeline for efficient robotic inspection tasks.",
                topics: [
                    "Robotic Inspection",
                    "Reinforcement Learning",
                    "Vision-Based Navigation",
                    "Habitat Simulator",
                ],
                media: [{ kind: "image", src: sosImage, alt: "Sight over Site: perception-aware inspection" }],
                links: [
                    { label: "Project page", href: "https://sight-over-site.github.io/" },
                    { label: "Paper (arXiv)", href: "https://arxiv.org/pdf/2509.17877" },
                ],
            },
        ],
    },
    { id: "g1-locomotion", title: "G1 locomotion", sections: [soon("g1", "Humanoid locomotion with the Unitree G1")] },
    {
        id: "dexterous-manipulation",
        title: "Dexterous manipulation",
        sections: [
            {
                id: "rwr",
                kicker: "Project class · ETH Zurich",
                title: "Real World Robotics – a hands-on project class",
                description:
                    "One diverse team, one semester. Goal: build an anthropomorphic, dexterous robotic hand from scratch, teleoperate it and teach it how to sort cubes. The result: a 16-DOF robot hand with a wrist joint, tactile sensing, many sorted cubes and a lot of fun!",
                topics: ["Imitation Learning", "Robotic hands", "Tactile Sensing", "3D-printing"],
                media: [{ kind: "image", src: rwrImage, alt: "The 16-DOF robotic hand built in Real World Robotics" }],
            },
            soon("mimic", "Mechanical Engineering Working Student at mimic robotics"),
        ],
    },
    { id: "rivr", title: "RIVR", sections: [soon("rivr", "Legged-wheeled delivery with RIVR")] },
    {
        id: "loco-manipulation",
        title: "Master thesis: Loco-manipulation",
        sections: [soon("thesis", "Master thesis: Loco-manipulation (Stanford Autonomous Systems Lab)")],
    },
];

// Chronological. Drives the CV timeline and the "all projects" list.
export const entries: ProjectEntry[] = [
    {
        label: "Fizzy",
        project: "fizzy",
        place: "aachen",
        summary: "A ball robot from RWTH Aachen's Institute of Automatic Control.",
    },
    {
        label: "Mechanical Engineering Internship",
        project: "trumpf",
        place: "stuttgart",
        years: "2023 – 2024",
        summary: "Mechanical engineering internship at TRUMPF.",
    },
    {
        label: "Sight over Site",
        project: "sight-over-site",
        place: "zurich",
        years: "2025",
        summary: "Perception-aware reinforcement learning for efficient robotic inspection with Spot.",
    },
    {
        label: "G1 locomotion",
        project: "g1-locomotion",
        place: "zurich",
        summary: "Humanoid locomotion with the Unitree G1.",
    },
    {
        label: "Real World Robotics",
        project: "dexterous-manipulation",
        section: "rwr",
        place: "zurich",
        summary: "A 16-DOF dexterous robot hand built from scratch, teleoperated and taught to sort cubes.",
    },
    {
        label: "mimic robotics",
        project: "dexterous-manipulation",
        section: "mimic",
        place: "zurich",
        years: "2025 – present",
        summary: "Mechanical engineering working student at mimic robotics.",
    },
    { label: "Amazon RIVR", project: "rivr", place: "zurich", summary: "Legged-wheeled delivery robots." },
    {
        label: "Master thesis: Loco-manipulation",
        project: "loco-manipulation",
        place: "sf",
        summary: "Loco-manipulation at Stanford's Autonomous Systems Lab.",
    },
];

// The three full-width highlights on top of the projects page.
export const highlights: Highlight[] = [
    {
        project: "loco-manipulation",
        kicker: "Master thesis · Stanford",
        title: "Loco-manipulation",
        text: "My master thesis at Stanford's Autonomous Systems Lab, on legged robots that walk and manipulate at the same time.",
        media: [],
    },
    {
        project: "sight-over-site",
        kicker: "Publication · arXiv 2025",
        title: "Sight over Site",
        text: "Perception-aware reinforcement learning for efficient robotic inspection: instead of driving to a goal point, the robot learns to get the target into sight — trained in simulation and deployed on Spot.",
        media: [{ kind: "image", src: sosImage, alt: "Sight over Site overview" }],
    },
    {
        project: "dexterous-manipulation",
        section: "rwr",
        kicker: "Project class · ETH Zurich",
        title: "Real World Robotics",
        text: "One diverse team, one semester: an anthropomorphic, 16-DOF robotic hand with a wrist joint and tactile sensing, built from scratch, teleoperated and taught to sort cubes.",
        media: [{ kind: "image", src: rwrImage, alt: "The Real World Robotics hand" }],
    },
];

export const projectHref = (project: ProjectId, section?: string) =>
    `/projects/${project}${section ? `?s=${section}` : ""}`;
