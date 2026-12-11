// The robots roaming the landscape; each opens /projects/<id>. Fill in `project`/`blurb` as projects are written up.
export type RobotId = "g1" | "spot" | "rivr" | "mimic" | "fizzy" | "a2yam";

export type Robot = {
    id: RobotId;
    label: string;
    project: string;
    blurb: string;
};

export const robots: Robot[] = [
    { id: "mimic", label: "Bimanual dexterous manipulation", project: "Dexterous bimanual manipulation", blurb: "Coming soon." },
    { id: "g1", label: "Unitree G1", project: "Humanoid locomotion", blurb: "Coming soon." },
    { id: "spot", label: "Boston Dynamics Spot", project: "Mobile manipulation with Spot", blurb: "Coming soon." },
    { id: "rivr", label: "RIVR", project: "Legged-wheeled delivery", blurb: "Coming soon." },
    { id: "fizzy", label: "Fizzy", project: "Fizzy, the ball robot (RWTH IRT)", blurb: "Coming soon." },
    { id: "a2yam", label: "Unitree A2 + YAM", project: "Legged mobile manipulation", blurb: "Coming soon." },
];
