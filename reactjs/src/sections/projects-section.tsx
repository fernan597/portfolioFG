import {
    ArrowUpRight,
    Briefcase,
    ExternalLink,
    FolderGit2,
    GraduationCap,
    Lock,
} from "lucide-react";
import { useState } from "react";
import ProjectPreview from "../components/project-preview";
import Section from "../components/section";
import { featuredProjects, otherProjects, profile } from "../data/portfolio";
import type { ProjectCategory, ProjectItem } from "../data/portfolio";

type ProjectFilter = "todos" | ProjectCategory;

interface ProjectCardProps {
    project: ProjectItem;
    horizontal?: boolean;
}

function ProjectCard({ project, horizontal = false }: ProjectCardProps) {
    const isProduction = project.category === "produccion";
    const footerBadge = project.githubUrl
        ? "GitHub Repo"
        : isProduction
          ? "Producción"
          : "Académico";

    return (
        <article
            className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:bg-zinc-900/60 ${
                isProduction
                    ? "border-emerald-500/25 hover:border-emerald-500/50 hover:shadow-emerald-500/5 dark:border-emerald-500/20 dark:hover:border-emerald-500/50"
                    : "border-zinc-200 hover:border-indigo-500/50 hover:shadow-indigo-500/5 dark:border-zinc-800/90 dark:hover:border-indigo-500/50"
            } ${horizontal ? "md:col-span-2 md:flex-row" : ""}`}
        >
            <ProjectPreview
                title={project.title}
                image={project.image}
                variant={project.previewVariant}
                footerBadge={footerBadge}
                horizontal={horizontal}
            />

            <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                                {project.title}
                            </h4>
                            {project.period && (
                                <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                                    {project.period}
                                </span>
                            )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {project.subtitle}
                        </p>
                    </div>
                    <span
                        className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${
                            isProduction
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                : "border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                        }`}
                    >
                        {project.role}
                    </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                            <span
                                className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                                    isProduction ? "bg-emerald-500" : "bg-indigo-500"
                                }`}
                            />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>

                {/* Pills de stack */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Acciones */}
                <div className="mt-auto pt-5">
                    <div className="flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                        {project.githubUrl ? (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800 transition hover:text-indigo-600 dark:text-zinc-200 dark:hover:text-indigo-400"
                            >
                                <FolderGit2 className="size-4" />
                                Ver código
                                <ArrowUpRight className="size-3.5" />
                            </a>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                                <Lock className="size-3.5" />
                                {project.accessLabel ?? "Repositorio privado"}
                            </span>
                        )}

                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-indigo-500"
                            >
                                <ExternalLink className="size-3.5" />
                                Demo en vivo
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}

export default function ProjectsSection() {
    const [activeFilter, setActiveFilter] = useState<ProjectFilter>("todos");

    const productionProjects = featuredProjects.filter(
        (project) => project.category === "produccion"
    );
    const academicProjects = featuredProjects.filter(
        (project) => project.category === "academico"
    );

    const showProduction =
        activeFilter === "todos" || activeFilter === "produccion";
    const showAcademic =
        activeFilter === "todos" || activeFilter === "academico";

    const filterTabs: { id: ProjectFilter; label: string; count: number }[] = [
        { id: "todos", label: "Todos", count: featuredProjects.length },
        {
            id: "produccion",
            label: "Producción & Clientes",
            count: productionProjects.length,
        },
        {
            id: "academico",
            label: "Académicos",
            count: academicProjects.length,
        },
    ];

    return (
        <Section
            id="proyectos"
            eyebrow="02 // Proyectos"
            title="Proyectos destacados"
            subtitle="Divididos entre sistemas desarrollados para clientes y en producción, y proyectos académicos orientados a arquitectura MVC, APIs REST, POO y estructuras de datos."
        >
            {/* Filtros de categoría */}
            <div
                role="tablist"
                aria-label="Filtrar proyectos por categoría"
                className="mb-8 flex flex-wrap items-center gap-2"
            >
                {filterTabs.map((tab) => {
                    const isActive = activeFilter === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveFilter(tab.id)}
                            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                                isActive
                                    ? "border-indigo-500 bg-indigo-600 text-white shadow-sm shadow-indigo-500/20"
                                    : "border-zinc-200 bg-white text-zinc-700 hover:border-indigo-500/40 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-white"
                            }`}
                        >
                            <span>{tab.label}</span>
                            <span
                                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                                    isActive
                                        ? "bg-white/20 text-white"
                                        : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                                }`}
                            >
                                {tab.count}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="space-y-12">
                {/* Grupo 1: Producción & Clientes */}
                {showProduction && (
                    <div>
                        <div className="mb-5 flex flex-col justify-between gap-2 border-b border-zinc-200/80 pb-3 sm:flex-row sm:items-end dark:border-zinc-800/80">
                            <div className="flex items-center gap-2.5">
                                <span className="flex size-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                    <Briefcase className="size-4" />
                                </span>
                                <div>
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                                        Producción &amp; Clientes
                                    </h3>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                        Sistemas full-stack diseñados para uso real, despliegue en la nube y trabajo en equipo.
                                    </p>
                                </div>
                            </div>
                            <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                                {productionProjects.length} proyectos
                            </span>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            {productionProjects.map((project, index) => (
                                <ProjectCard
                                    key={project.title}
                                    project={project}
                                    horizontal={
                                        productionProjects.length % 2 === 1 &&
                                        index === productionProjects.length - 1
                                    }
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Grupo 2: Proyectos Académicos */}
                {showAcademic && (
                    <div>
                        <div className="mb-5 flex flex-col justify-between gap-2 border-b border-zinc-200/80 pb-3 sm:flex-row sm:items-end dark:border-zinc-800/80">
                            <div className="flex items-center gap-2.5">
                                <span className="flex size-8 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                                    <GraduationCap className="size-4" />
                                </span>
                                <div>
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                                        Proyectos Académicos
                                    </h3>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                        Trabajos prácticos e integradores de la Tecnicatura Universitaria en Desarrollo Web (UNSL).
                                    </p>
                                </div>
                            </div>
                            <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                                {academicProjects.length} proyectos
                            </span>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            {academicProjects.map((project, index) => (
                                <ProjectCard
                                    key={project.title}
                                    project={project}
                                    horizontal={
                                        academicProjects.length % 2 === 1 &&
                                        index === academicProjects.length - 1
                                    }
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Bloque compacto de otros repositorios */}
            {showAcademic && (
                <div className="mt-10 rounded-2xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800/90 dark:bg-zinc-900/40">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            Otros repositorios relevantes
                        </h3>
                        <a
                            href={profile.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                            Ver todo en GitHub
                            <ArrowUpRight className="size-3.5" />
                        </a>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {otherProjects.map((repo) => (
                            <a
                                key={repo.title}
                                href={repo.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 transition hover:border-indigo-500/40 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900/80"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400">
                                            {repo.title}
                                        </span>
                                        <ArrowUpRight className="size-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500" />
                                    </div>
                                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                        {repo.description}
                                    </p>
                                </div>
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {repo.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </Section>
    );
}
