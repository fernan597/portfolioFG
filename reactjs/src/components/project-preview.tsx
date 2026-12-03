import type { ProjectPreviewVariant } from "../data/portfolio";

interface ProjectPreviewProps {
    title: string;
    image?: string;
    variant: ProjectPreviewVariant;
    footerBadge?: string;
    horizontal?: boolean;
}

const glowByVariant: Record<ProjectPreviewVariant, string> = {
    despensa: "bg-emerald-500/25",
    inmobiliario: "bg-violet-500/25",
    vehiculos: "bg-sky-500/25",
    artesanos: "bg-indigo-500/25",
    noticias: "bg-cyan-500/25",
    jardin: "bg-emerald-500/20",
    hospital: "bg-amber-500/20",
};

const headerLabelByVariant: Record<ProjectPreviewVariant, string> = {
    despensa: "api.laravel · Docker + Sanctum",
    inmobiliario: "backend.node · DAO / Repository",
    vehiculos: "reservas.mvc · CodeIgniter 4",
    artesanos: "api-rest · PHP + React + MySQL",
    noticias: "cms.mvc · CodeIgniter 4",
    jardin: "institucion.java · POO",
    hospital: "turnos.c · Estructuras",
};

export default function ProjectPreview({
    title,
    image,
    variant,
    footerBadge = "GitHub Repo",
    horizontal = false,
}: ProjectPreviewProps) {
    const containerSizeClass = horizontal
        ? "h-48 w-full border-b md:h-auto md:w-2/5 md:shrink-0 md:border-b-0 md:border-r"
        : "h-48 w-full border-b";

    if (image) {
        return (
            <div
                className={`relative overflow-hidden border-zinc-200 dark:border-zinc-800 ${containerSizeClass}`}
            >
                <img
                    src={image}
                    alt={`Captura del proyecto ${title}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
        );
    }

    return (
        <div
            className={`relative flex flex-col justify-between overflow-hidden border-zinc-200 bg-zinc-900 p-4 font-mono text-[11px] text-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 ${containerSizeClass}`}
        >
            {/* Glow ambiental según el tipo de proyecto */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-12 -right-12 size-44 rounded-full blur-2xl ${glowByVariant[variant]}`}
            />

            {/* Barra superior tipo ventana / terminal */}
            <div className="relative z-10 flex items-center justify-between border-b border-zinc-800 pb-2">
                <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-rose-500/80" />
                    <span className="size-2 rounded-full bg-amber-400/80" />
                    <span className="size-2 rounded-full bg-emerald-400/80" />
                </div>
                <span className="truncate pl-2 text-[10px] text-zinc-500">
                    {headerLabelByVariant[variant]}
                </span>
            </div>

            {/* Contenido visual a medida por proyecto */}
            {variant === "despensa" && (
                <div className="relative z-10 mt-3 space-y-2">
                    <div className="flex items-center justify-between rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5">
                        <span className="text-emerald-200">
                            POST /api/ventas · Contado / Crédito
                        </span>
                        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300">
                            201 OK
                        </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <div className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
                            <span className="text-indigo-300">Sanctum</span>
                            <span className="ml-1.5 text-zinc-400">+ PHPUnit</span>
                        </div>
                        <div className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
                            <span className="text-cyan-300">Docker</span>
                            <span className="ml-1.5 text-zinc-400">Render · Vercel</span>
                        </div>
                    </div>
                </div>
            )}

            {variant === "inmobiliario" && (
                <div className="relative z-10 mt-3 space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5 rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-1.5 text-[10px]">
                        <span className="text-violet-300">Routes</span>
                        <span className="text-zinc-500">→</span>
                        <span className="text-indigo-300">Controller</span>
                        <span className="text-zinc-500">→</span>
                        <span className="text-cyan-300">Service</span>
                        <span className="text-zinc-500">→</span>
                        <span className="text-emerald-300">DAO</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <div className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
                            <span className="text-amber-300">JWT Auth</span>
                            <span className="ml-1.5 text-zinc-400">· 4 roles</span>
                        </div>
                        <div className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
                            <span className="text-sky-300">PostgreSQL</span>
                            <span className="ml-1.5 text-zinc-400">+ React</span>
                        </div>
                    </div>
                </div>
            )}

            {variant === "vehiculos" && (
                <div className="relative z-10 mt-3 space-y-2">
                    <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
                        <span className="text-zinc-200">Flota #08 · 12/05 → 18/05</span>
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] text-emerald-300">
                            Disponible
                        </span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
                        <span className="text-zinc-300">Flota #14 · 14/05 → 20/05</span>
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-300">
                            Reservado
                        </span>
                    </div>
                </div>
            )}

            {variant === "artesanos" && (
                <div className="relative z-10 mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-2">
                        <p className="font-semibold text-indigo-300">React UI</p>
                        <p className="mt-1 text-[10px] text-zinc-400">Catálogo</p>
                        <p className="text-[10px] text-zinc-500">carrito · perfil</p>
                    </div>
                    <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-2">
                        <p className="font-semibold text-cyan-300">API REST</p>
                        <p className="mt-1 text-[10px] text-zinc-400">PHP JSON</p>
                        <p className="text-[10px] text-zinc-500">desacoplada</p>
                    </div>
                    <div className="rounded-lg border border-zinc-700 bg-zinc-900/90 p-2">
                        <p className="font-semibold text-zinc-200">MySQL</p>
                        <p className="mt-1 text-[10px] text-emerald-400">JOIN SQL</p>
                        <p className="text-[10px] text-zinc-500">obras · ventas</p>
                    </div>
                </div>
            )}

            {variant === "noticias" && (
                <div className="relative z-10 mt-3 space-y-2">
                    <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
                        <span className="text-zinc-200">Artículo #142 · Tecnología</span>
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] text-emerald-300">
                            Publicado
                        </span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5">
                        <span className="text-zinc-300">Artículo #143 · Economía</span>
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-300">
                            En revisión
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                        <span className="text-cyan-400">Editor</span>
                        <span>→</span>
                        <span className="text-indigo-400">Validador</span>
                        <span>→</span>
                        <span className="text-emerald-400">Portal Público</span>
                    </div>
                </div>
            )}

            {variant === "jardin" && (
                <div className="relative z-10 mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5">
                        <p className="text-[10px] text-emerald-300">class Alumno</p>
                        <p className="mt-1 text-[10px] text-zinc-400">+ legajo: String</p>
                        <p className="text-[10px] text-zinc-400">+ registrarAsistencia()</p>
                    </div>
                    <div className="rounded-lg border border-zinc-700 bg-zinc-900/90 p-2.5">
                        <p className="text-[10px] text-indigo-300">class Docente</p>
                        <p className="mt-1 text-[10px] text-zinc-400">+ salaAsignada: Sala</p>
                        <p className="text-[10px] text-zinc-400">+ consultarLegajos()</p>
                    </div>
                </div>
            )}

            {variant === "hospital" && (
                <div className="relative z-10 mt-3 space-y-1.5 rounded-lg border border-zinc-800 bg-zinc-900/80 p-2.5 text-[10px]">
                    <p className="text-amber-300">$ ./gestor_turnos --cola-prioridad</p>
                    <p className="text-zinc-400">
                        [OK] Paciente #084 asignado → Guardia{" "}
                        <span className="text-emerald-400">(Prioridad 1)</span>
                    </p>
                    <p className="text-zinc-400">
                        [OK] Paciente #085 en cola → Clínica{" "}
                        <span className="text-cyan-400">(O(log n))</span>
                    </p>
                </div>
            )}

            <div className="relative z-10 mt-2 flex items-center justify-between text-[10px] text-zinc-500">
                <span>Vista técnica del sistema</span>
                <span className="text-zinc-400">{footerBadge}</span>
            </div>
        </div>
    );
}
