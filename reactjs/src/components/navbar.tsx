import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { navLinks, profile } from "../data/portfolio";

interface NavbarProps {
    darkMode: boolean;
    onToggleTheme: () => void;
    onOpenContact: () => void;
}

export default function Navbar({
    darkMode,
    onToggleTheme,
    onOpenContact,
}: NavbarProps) {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-zinc-50/80 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800/80 dark:bg-zinc-950/75">
            <nav
                aria-label="Navegación principal"
                className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6"
            >
                <a
                    href="#inicio"
                    className="group inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
                >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-bold text-white shadow-sm shadow-indigo-500/20">
                        {profile.shortBrand}
                    </span>
                    <span className="hidden sm:inline text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white transition-colors">
                        fernando.dev
                    </span>
                </a>

                {/* Links desktop */}
                <ul className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={onOpenContact}
                        className="hidden sm:inline-flex items-center rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-500"
                    >
                        Hablemos
                    </button>

                    <button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label={
                            darkMode
                                ? "Cambiar a modo claro"
                                : "Cambiar a modo oscuro"
                        }
                        title={
                            darkMode
                                ? "Cambiar a modo claro"
                                : "Cambiar a modo oscuro"
                        }
                        className="inline-flex size-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
                    >
                        {darkMode ? (
                            <Sun className="size-4 text-amber-400" />
                        ) : (
                            <Moon className="size-4 text-indigo-600" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label="Abrir menú de navegación"
                        aria-expanded={mobileOpen}
                        className="inline-flex size-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-100 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        {mobileOpen ? (
                            <X className="size-4" />
                        ) : (
                            <Menu className="size-4" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Menú móvil */}
            {mobileOpen && (
                <div className="border-t border-zinc-200 bg-zinc-50/95 px-4 py-3 md:hidden dark:border-zinc-800 dark:bg-zinc-950/95">
                    <ul className="flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-200/70 dark:text-zinc-300 dark:hover:bg-zinc-800/70"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <button
                        type="button"
                        onClick={() => {
                            setMobileOpen(false);
                            onOpenContact();
                        }}
                        className="mt-3 w-full rounded-lg bg-indigo-600 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-500"
                    >
                        Enviar mensaje
                    </button>
                </div>
            )}
        </header>
    );
}
