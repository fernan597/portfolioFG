import { profile } from "../data/portfolio";

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-zinc-200 bg-zinc-50/70 transition-colors duration-300 dark:border-zinc-800/80 dark:bg-zinc-950/70">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6 dark:text-zinc-400">
                <p>
                    © {new Date().getFullYear()}{" "}
                    <span className="font-medium text-zinc-700 dark:text-zinc-200">
                        {profile.name}
                    </span>
                    . Todos los derechos reservados.
                </p>

                <div className="flex items-center gap-5">
                    <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                        GitHub
                    </a>
                    <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                        LinkedIn
                    </a>
                    <a
                        href={`mailto:${profile.email}`}
                        className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
}
