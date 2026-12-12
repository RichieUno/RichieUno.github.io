import profileImage from "@/assets/profilePic.jpeg";
import resumePdf from "@/assets/CV_RichardKuhlmann.pdf";

export const profile = {
    name: "Richard Kuhlmann",
    photo: profileImage,
    cv: resumePdf,
    // Short line shown under the name on the landing page.
    tagline: "Robotics · Reinforcement Learning · Dexterous Manipulation",
    // Short introduction under the tagline on the landing page (one entry per paragraph).
    about: [
        "Hi, nice to meet you! I am Richard, and currently pursuing a MS in Robotics, Systems and Control at ETH Zürich. I have worked on dexterous manipulation, locomotion, and loco-manipulation. My current focus is Reinforcement Learning, with previous projects in mechanical engineering for dexterous anthropomorphic hands and Imitation Learning. Right now, I am pursuing my Master Thesis at Stanford's Autonomous Systems Lab.",
        "Except for robotics, I enjoy being in nature – running, hiking, and sometimes taking an ice bath!",
    ],
    links: [
        { name: "GitHub", url: "https://github.com/RichieUno" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/richard-kuhlmann-7b6936210" },
    ],
};
