import { Briefcase, GraduationCap, Languages, MapPin } from "lucide-react";
import Section from "../components/section";
import { profile } from "../data/portfolio";

const highlights = [
    {
        icon: GraduationCap,
        label: "Formación",
        value: profile.educationShort,
        detail: "03/2023 – 11/2026 egresado",
    },
    {
        icon: Briefcase,
        label: "Modalidad",
        value: profile.modality,
        detail: "Buscando primer rol en equipo IT",
    },
    {
        icon: MapPin,
        label: "Ubicación",
        value: profile.location,
        detail: "Zona horaria UTC-3",
    },
    {
        icon: Languages,
        label: "Idiomas",
        value: profile.englishLevel,
        detail: "Español nativo · Inglés A2 finalizado",
    },
];

export default function AboutSection() {
    return (
        <Section
            id="sobre-mi"
            eyebrow="01 // Sobre mí"
            title="Perfil enfocado en desarrollo Full Stack y arquitectura backend"
        >
            <div className="grid gap-4 lg:grid-cols-5">
                {/* Bio principal */}
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-3 dark:border-zinc-800/90 dark:bg-zinc-900/60">
                    <p className="text-sm leading-7 text-zinc-700 sm:text-[15px] dark:text-zinc-300">
                        Soy <strong className="font-semibold text-zinc-950 dark:text-white">Fernando García</strong>, egresado de la{" "}
                        <strong className="font-semibold text-zinc-950 dark:text-white">
                            Tecnicatura Universitaria en Desarrollo Web
                        </strong>{" "}
                        en la Universidad Nacional de San Luis (UNSL, 2026). Tengo experiencia
                        en desarrollo backend con{" "}
                        <strong className="font-semibold text-zinc-950 dark:text-white">
                            Laravel y Express.js
                        </strong>
                        , diseño de bases de datos relacionales (PostgreSQL, MySQL) y despliegue
                        en producción con Docker.
                    </p>
                    <p className="mt-4 text-sm leading-7 text-zinc-700 sm:text-[15px] dark:text-zinc-300">
                        Vengo construyendo tanto sistemas en producción para clientes y en
                        equipo como proyectos universitarios con{" "}
                        <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                            Laravel, Node.js, Express.js, React, CodeIgniter 4, PostgreSQL, MySQL y Docker
                        </span>
                        . Busco mi primer rol en un equipo de desarrollo donde aportar valor
                        desde el primer día y seguir creciendo en arquitectura backend.
                    </p>
                </div>

                {/* Tarjetas Bento de datos clave */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-2">
                    {highlights.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/40 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40"
                            >
                                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                                    <Icon className="size-4" />
                                    <span className="font-mono text-[11px] uppercase tracking-wider">
                                        {item.label}
                                    </span>
                                </div>
                                <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    {item.value}
                                </p>
                                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                    {item.detail}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
}
