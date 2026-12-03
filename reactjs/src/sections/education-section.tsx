import { Award, CheckCircle2 } from "lucide-react";
import Section from "../components/section";
import { educationList } from "../data/portfolio";

export default function EducationSection() {
    return (
        <Section
            id="educacion"
            eyebrow="04 // Educación"
            title="Formación académica y complementaria"
        >
            <div className="grid gap-4 md:grid-cols-2">
                {educationList.map((edu) => (
                    <article
                        key={edu.title}
                        className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-indigo-500/40 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40"
                    >
                        <div>
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-3.5">
                                    {edu.logo ? (
                                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700">
                                            <img
                                                src={edu.logo}
                                                alt={`Escudo de ${edu.institution}`}
                                                className="size-8 object-contain"
                                            />
                                        </div>
                                    ) : (
                                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                                            <Award className="size-6" />
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="text-base font-bold leading-snug text-zinc-900 dark:text-zinc-50">
                                            {edu.title}
                                        </h3>
                                        <p className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                            {edu.institution}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                                {edu.description}
                            </p>

                            {edu.courses && edu.courses.length > 0 && (
                                <ul className="mt-4 space-y-2">
                                    {edu.courses.map((course) => (
                                        <li
                                            key={course}
                                            className="flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300"
                                        >
                                            <CheckCircle2 className="size-3.5 shrink-0 text-emerald-500" />
                                            <span>{course}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                                {edu.period}
                            </span>
                            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                {edu.status}
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
}
