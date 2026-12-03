import type { ReactNode } from "react";

interface SectionProps {
    id: string;
    eyebrow: string;
    title: string;
    subtitle?: string;
    children: ReactNode;
}

export default function Section({
    id,
    eyebrow,
    title,
    subtitle,
    children,
}: SectionProps) {
    return (
        <section
            id={id}
            className="scroll-mt-24 mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-16"
        >
            <div className="mb-8 flex flex-col gap-2">
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                    {eyebrow}
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                    {title}
                </h2>
                {subtitle && (
                    <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
                        {subtitle}
                    </p>
                )}
            </div>
            {children}
        </section>
    );
}
