import { BookOpen, Code2, Headset, MapPin } from "lucide-react";
import Section from "../components/section";
import { experienceList } from "../data/portfolio";
import type { ExperienceItem } from "../data/portfolio";

function ExperienceIcon({ type }: { type: ExperienceItem["icon"] }) {
    if (type === "code") return <Code2 className="size-5 text-indigo-500" />;
    if (type === "teaching") return <BookOpen className="size-5 text-emerald-500" />;
    return <Headset className="size-5 text-cyan-500" />;
}

export default function ExperienceSection() {
    return (
        <Section
            id="experiencia"
            eyebrow="03 // Experiencia"
            title="Trayectoria profesional"
            subtitle="Desarrollo Full Stack end-to-end para clientes reales, docencia en programación y matemática, y experiencia laboral remota resolviendo incidencias técnicas."
        >
            <div className="space-y-4">
                {experienceList.map((item) => (
                    <article
                        key={`${item.title}-${item.company}`}
                        className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-indigo-500/40 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40"
                    >
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                            <div className="flex items-start gap-4">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                                    <ExperienceIcon type={item.icon} />
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                                            {item.title}
                                        </h3>
                                        <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                                            {item.badge}
                                        </span>
                                    </div>
                                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                                        <span className="font-medium text-zinc-700 dark:text-zinc-300">
                                            {item.company}
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            <MapPin className="size-3.5" />
                                            {item.location}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <span className="shrink-0 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                                {item.period}
                            </span>
                        </div>

                        <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-sm text-zinc-600 dark:border-zinc-800/80 dark:text-zinc-300">
                            {item.bullets.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2.5">
                                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo-500" />
                                    <span>{bullet}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </Section>
    );
}
