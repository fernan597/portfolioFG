import { useEffect, useState } from "react";

import ContactModal from "./components/contact-modal";
import Footer from "./components/footer";
import LenisScroll from "./components/lenis";
import Navbar from "./components/navbar";
import AboutSection from "./sections/about-section";
import ContactSection from "./sections/contact-section";
import EducationSection from "./sections/education-section";
import ExperienceSection from "./sections/experience-section";
import HeroSection from "./sections/hero-section";
import ProjectsSection from "./sections/projects-section";
import SkillsSection from "./sections/skills-section";

function getInitialDarkMode(): boolean {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("theme") !== "light";
}

export default function App() {
    const [darkMode, setDarkMode] = useState<boolean>(getInitialDarkMode);
    const [contactOpen, setContactOpen] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    const toggleTheme = () => setDarkMode((prev) => !prev);

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
            <LenisScroll />

            <Navbar
                darkMode={darkMode}
                onToggleTheme={toggleTheme}
                onOpenContact={() => setContactOpen(true)}
            />

            <main>
                <HeroSection onOpenContact={() => setContactOpen(true)} />
                <AboutSection />
                <ProjectsSection />
                <ExperienceSection />
                <EducationSection />
                <SkillsSection />
                <ContactSection onOpenContact={() => setContactOpen(true)} />
            </main>

            <Footer />

            <ContactModal
                open={contactOpen}
                onClose={() => setContactOpen(false)}
            />
        </div>
    );
}
