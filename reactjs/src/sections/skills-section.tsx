import { Database, Layout, Server, Wrench } from "lucide-react";
import Section from "../components/section";
import { skillCategories } from "../data/portfolio";
import type { SkillCategory } from "../data/portfolio";

function CategoryIcon({ id }: { id: SkillCategory["id"] }) {
    if (id === "frontend") return <Layout className="size-4 text-indigo-500" />;
    if (id === "backend") return <Server className="size-4 text-cyan-500" />;
    if (id === "database") return <Database className="size-4 text-emerald-500" />;
    return <Wrench className="size-4 text-amber-500" />;
}

export default function SkillsSection() {
    return (
        <Section
            id="skills"
            eyebrow="05 // Stack técnico"
            title="Tecnologías y herramientas"
            subtitle="Stack organizado por capa de desarrollo, respaldado por sistemas en producción y proyectos universitarios."
        >
            <div className="grid gap-4 sm:grid-cols-2">
                {skillCategories.map((category) => (
                    <div
                        key={category.id}
                        className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-indigo-500/40 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40"
                    >
                        <div className="flex items-center gap-2.5">
                            <div className="flex size-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                                <CategoryIcon id={category.id} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                                    {category.title}
                                </h3>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    {category.subtitle}
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {category.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-700 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-300"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
