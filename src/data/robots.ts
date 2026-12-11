import sosImage from "@/assets/projects/sos.webp";
import rwrImage from "@/assets/projects/rwr.webp";

// The robots roaming the landscape; each opens /projects/<id> with one or more project sections.
export type RobotId = "g1" | "spot" | "rivr" | "mimic" | "fizzy" | "a2yam";

export type ProjectLink = { label: string; href: string };

export type ProjectSection = {
    title: string;
    /** Small line above the title, e.g. "Publication · 2025" or "Course project · ETH Zurich". */
    kicker?: string;
    authors?: string;
    description?: string;
    topics?: string[];
    image?: { src: string; alt: string };
    links?: ProjectLink[];
    /** Not written up yet: rendered as a quiet "coming soon" block. */
    placeholder?: boolean;
};

export type Robot = {
    id: RobotId;
    label: string;
    project: string;
    sections: ProjectSection[];
};

const comingSoon = (title: string): ProjectSection => ({ title, placeholder: true });

export const robots: Robot[] = [
    {
        id: "mimic",
        label: "Bimanual dexterous manipulation",
        project: "Dexterous manipulation",
        sections: [
            {
                kicker: "Project class · ETH Zurich",
                title: "Real World Robotics – a hands-on project class",
                description:
                    "One diverse team, one semester. Goal: build an anthropomorphic, dexterous robotic hand from scratch, teleoperate it and teach it how to sort cubes. The result: a 16-DOF robot hand with a wrist joint, tactile sensing, many sorted cubes and a lot of fun!",
                topics: ["Imitation Learning", "Robotic hands", "Tactile Sensing", "3D-printing"],
                image: { src: rwrImage, alt: "The 16-DOF robotic hand built in Real World Robotics" },
            },
            // second part: working student at mimic robotics (to be written)
            comingSoon("Working student at mimic"),
        ],
    },
    { id: "g1", label: "Unitree G1", project: "Humanoid locomotion", sections: [comingSoon("Humanoid locomotion")] },
    {
        id: "spot",
        label: "Boston Dynamics Spot",
        project: "Sight over Site",
        sections: [
            {
                kicker: "Publication · arXiv 2025",
                title: "Sight Over Site: Perception-Aware Reinforcement Learning for Efficient Robotic Inspection",
                authors:
                    "Richard Kuhlmann, Jakob Wolfram, Boyang Sun, Jiaxu Xing, Davide Scaramuzza, Marc Pollefeys, Cesar Cadena",
                description: "A reinforcement learning pipeline for efficient robotic inspection tasks.",
                topics: ["Robotic Inspection", "Reinforcement Learning", "Vision-Based Navigation", "Habitat Simulator"],
                image: { src: sosImage, alt: "Sight over Site: perception-aware inspection" },
                links: [
                    { label: "Project page", href: "https://sight-over-site.github.io/" },
                    { label: "Paper (arXiv)", href: "https://arxiv.org/pdf/2509.17877" },
                ],
            },
        ],
    },
    { id: "rivr", label: "RIVR", project: "Legged-wheeled delivery", sections: [comingSoon("Legged-wheeled delivery")] },
    { id: "fizzy", label: "Fizzy", project: "Fizzy, the ball robot", sections: [comingSoon("Fizzy, the ball robot (RWTH IRT)")] },
    { id: "a2yam", label: "Unitree A2 + YAM", project: "Legged mobile manipulation", sections: [comingSoon("Legged mobile manipulation")] },
];
