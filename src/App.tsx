import { HashRouter, Routes, Route, Outlet } from "react-router";

import Menu from "@/components/Menu";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import CV from "@/pages/CV";
import NotFound from "@/pages/NotFound";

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
                    <Route path="cv" element={<CV />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </HashRouter>
    );
}
