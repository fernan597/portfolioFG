import {
    ArrowUpRight,
    Check,
    Copy,
    Mail,
    MessageCircle,
    Send,
} from "lucide-react";
import { useState } from "react";
import Section from "../components/section";
import { profile } from "../data/portfolio";

interface ContactSectionProps {
    onOpenContact: () => void;
}

export default function ContactSection({ onOpenContact }: ContactSectionProps) {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <Section
            id="contacto"
            eyebrow="06 // Contacto"
            title="¿Buscás un Desarrollador Full Stack Jr.?"
            subtitle="Busco mi primer rol en un equipo de desarrollo donde aportar en Full Stack y seguir creciendo en arquitectura backend."
        >
            <div className="grid gap-4 lg:grid-cols-5">
                {/* Tarjeta CTA principal */}
                <div className="relative overflow-hidden rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-600/10 via-white to-cyan-500/10 p-6 lg:col-span-3 dark:from-indigo-500/15 dark:via-zinc-900/90 dark:to-cyan-500/10">
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                        Hablemos de tu próximo equipo o proyecto
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        Podés escribirme directamente por el formulario, coordinar una
                        charla por WhatsApp o descargar mi CV actualizado.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={onOpenContact}
                            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:bg-indigo-500"
                        >
                            <Send className="size-4" />
                            Enviar mensaje
                        </button>

                        <a
                            href={profile.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                        >
                            <MessageCircle className="size-4" />
                            WhatsApp
                        </a>
                    </div>
                </div>

                {/* Accesos directos de contacto */}
                <div className="flex flex-col gap-3 lg:col-span-2">
                    <div className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/90 dark:bg-zinc-900/60">
                        <a
                            href={`mailto:${profile.email}`}
                            className="flex min-w-0 items-center gap-3"
                        >
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-indigo-400">
                                <Mail className="size-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                                    Email
                                </p>
                                <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    {profile.email}
                                </p>
                            </div>
                        </a>

                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label="Copiar dirección de email"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                            {copied ? (
                                <>
                                    <Check className="size-3.5 text-emerald-500" />
                                    Copiado
                                </>
                            ) : (
                                <>
                                    <Copy className="size-3.5" />
                                    Copiar
                                </>
                            )}
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <a
                            href={profile.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/40 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40"
                        >
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                                    Perfil
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    LinkedIn
                                </p>
                            </div>
                            <ArrowUpRight className="size-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500" />
                        </a>

                        <a
                            href={profile.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500/40 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40"
                        >
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                                    Código
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    GitHub
                                </p>
                            </div>
                            <ArrowUpRight className="size-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500" />
                        </a>
                    </div>
                </div>
            </div>
        </Section>
    );
}
