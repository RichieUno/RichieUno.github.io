import { HashRouter, Routes, Route, Outlet } from "react-router";

import Menu from "@/components/Menu";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import CV from "@/pages/CV";
import NotFound from "@/pages/NotFound";
import Debug from "@/pages/Debug";
import RobotDebug from "@/pages/RobotDebug";
import ProjectDetail from "@/pages/ProjectDetail";

function Layout() {
    return (
        <>
            <Menu />
            <Outlet />
        </>
    );
}

export default function App() {
    return (
        <HashRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="projects/:id" element={<ProjectDetail />} />
                    <Route path="cv" element={<CV />} />
                    {import.meta.env.DEV && <Route path="debug/:id" element={<Debug />} />}
                    {import.meta.env.DEV && <Route path="debug/robot/:id" element={<RobotDebug />} />}
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </HashRouter>
    );
}
