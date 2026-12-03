import emailjs from "@emailjs/browser";
import { AlertCircle, CheckCircle2, Loader2, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

interface ContactModalProps {
    open: boolean;
    onClose: () => void;
}

type SubmitStatus = "idle" | "sending" | "success" | "error";

const EMAILJS_SERVICE_ID =
    import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_1md87gq";
const EMAILJS_TEMPLATE_ID =
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_frtag44";
const EMAILJS_PUBLIC_KEY =
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "hbLtqka9o9yJjG6vh";

export default function ContactModal({ open, onClose }: ContactModalProps) {
    const formRef = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<SubmitStatus>("idle");

    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open, onClose]);

    if (!open) return null;

    const handleClose = () => {
        setStatus("idle");
        onClose();
    };

    const sendEmail = async (e: FormEvent) => {
        e.preventDefault();
        if (!formRef.current || status === "sending") return;

        setStatus("sending");

        try {
            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                formRef.current,
                EMAILJS_PUBLIC_KEY
            );
            setStatus("success");
            formRef.current.reset();
        } catch {
            setStatus("error");
        }
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h3
                            id="contact-modal-title"
                            className="text-lg font-bold text-zinc-900 dark:text-zinc-50"
                        >
                            Enviame un mensaje
                        </h3>
                        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            Te respondo a la brevedad por email.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Cerrar ventana de contacto"
                        className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                    >
                        <X className="size-4" />
                    </button>
                </div>

                {status === "success" && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                        <div>
                            <p className="font-semibold">¡Mensaje enviado con éxito!</p>
                            <p className="mt-0.5 opacity-90">
                                Gracias por contactarte. Te responderé pronto.
                            </p>
                        </div>
                    </div>
                )}

                {status === "error" && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                        <div>
                            <p className="font-semibold">No se pudo enviar el mensaje</p>
                            <p className="mt-0.5 opacity-90">
                                Probá nuevamente o escribime directo a{" "}
                                <a
                                    href="mailto:fistoda97@gmail.com"
                                    className="underline"
                                >
                                    fistoda97@gmail.com
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                )}

                <form ref={formRef} onSubmit={sendEmail} className="mt-5 space-y-4">
                    <div>
                        <label
                            htmlFor="user_name"
                            className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                            Nombre
                        </label>
                        <input
                            id="user_name"
                            type="text"
                            name="user_name"
                            placeholder="Tu nombre o empresa"
                            required
                            className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="user_email"
                            className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                            Email
                        </label>
                        <input
                            id="user_email"
                            type="email"
                            name="user_email"
                            placeholder="nombre@empresa.com"
                            required
                            className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="message"
                            className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                            Mensaje
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Contame sobre la propuesta, rol o proyecto..."
                            rows={4}
                            required
                            className="w-full resize-none rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                        />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="rounded-xl border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                            Cerrar
                        </button>
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {status === "sending" ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" />
                                    Enviando...
                                </>
                            ) : (
                                <>
                                    <Send className="size-4" />
                                    Enviar mensaje
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
