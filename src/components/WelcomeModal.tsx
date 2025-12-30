"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { events } from "@/data/events";

const STORAGE_KEY = "biomed_welcome_dismissed_v1";

function formatDatePT(iso?: string) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;

  const date = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(d);

  const time = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);

  return `${date} às ${time}`;
}

export default function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const nextEvent = useMemo(() => {
    // pega o primeiro evento como “próximo” (se quiser, depois ordenamos por data)
    return events?.[0];
  }, []);

  const nextEventDate = useMemo(() => formatDatePT(nextEvent?.dataISO), [nextEvent]);

  useEffect(() => {
    // abre só 1 vez por sessão
    const dismissed = sessionStorage.getItem(STORAGE_KEY);
    if (!dismissed) setOpen(true);
  }, []);

  useEffect(() => {
    // trava scroll quando o modal está aberto
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) handleClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function handleClose() {
    setOpen(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  }

  function goToSection(id: string) {
    handleClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Aqui você pode integrar com e-mail/planilha/Firestore depois.
    // Por enquanto, só confirma e fecha.
    setSent(true);

    // (opcional) guardar no localStorage só pra você ver
    try {
      const key = "biomed_leads_v1";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.push({ nome, email, createdAt: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev));
    } catch {}

    setTimeout(() => {
      handleClose();
      setSent(false);
      setNome("");
      setEmail("");
      // leva o usuário para a lista, se quiser:
      setTimeout(() => {
        const el = document.getElementById("lista");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }, 900);
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop (escurece + blur) */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950/45 shadow-[0_30px_110px_rgba(0,0,0,0.75)]"
            role="dialog"
            aria-modal="true"
            aria-label="Boas-vindas"
          >
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-400/15 blur-3xl" />
              <div className="absolute -bottom-40 right-10 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />
            </div>

            {/* Header */}
            <div className="relative flex items-start justify-between gap-4 p-6 pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300/80">
                  BioMed • Workshops & Palestras
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Seja bem-vindo(a)! ✨
                </h2>
                <p className="mt-2 text-sm text-zinc-300/90">
                  Antes de começar, olha o que vem aí — e se quiser, já garanta prioridade pra próxima turma.
                </p>
              </div>

              <button
                onClick={handleClose}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                aria-label="Fechar"
                title="Fechar"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="relative grid gap-4 p-6 pt-3 md:grid-cols-2">
              {/* Próximo evento */}
              <div className="rounded-3xl border border-emerald-500/15 bg-emerald-500/5 p-5">
                <p className="text-sm font-semibold text-white">Próxima apresentação 🎤</p>

                <div className="mt-3 space-y-2 text-sm text-zinc-200/90">
                  <p className="text-base font-semibold text-emerald-200">
                    {nextEvent?.titulo ?? "Em breve"}
                  </p>

                  {nextEventDate ? (
                    <p className="text-zinc-200/85">
                      <span className="text-zinc-400">Data:</span> {nextEventDate}
                    </p>
                  ) : null}

                  {nextEvent?.local ? (
                    <p className="text-zinc-200/85">
                      <span className="text-zinc-400">Local:</span> {nextEvent.local}
                    </p>
                  ) : null}

                  {typeof nextEvent?.vagas === "number" ? (
                    <p className="text-zinc-200/85">
                      <span className="text-zinc-400">Vagas:</span> {nextEvent.vagas}
                    </p>
                  ) : null}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => goToSection("eventos")}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
                  >
                    Ver agenda
                  </button>

                  <button
                    onClick={() => goToSection("lista")}
                    className="rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
                  >
                    Quero prioridade
                  </button>
                </div>

                <p className="mt-4 text-xs text-emerald-100/85">
                  🔒 Sem spam. Só avisos de datas, turmas e abertura de vagas.
                </p>
              </div>

              {/* Form */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">Quer se inscrever agora? 🚀</p>
                <p className="mt-2 text-xs text-zinc-300/85">
                  Preencha rapidinho pra entrar na lista VIP e receber o aviso primeiro.
                </p>

                <form onSubmit={onSubmit} className="mt-4 space-y-3">
                  <input
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Seu nome"
                    className="h-12 w-full rounded-2xl border border-white/10 bg-zinc-950/40 px-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-emerald-400/40"
                    required
                    disabled={sent}
                  />

                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Seu e-mail"
                    type="email"
                    className="h-12 w-full rounded-2xl border border-white/10 bg-zinc-950/40 px-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-emerald-400/40"
                    required
                    disabled={sent}
                  />

                  <button
                    type="submit"
                    disabled={sent}
                    className="h-12 w-full rounded-2xl bg-emerald-500 text-sm font-semibold text-zinc-950 shadow-[0_16px_40px_rgba(16,185,129,0.25)] transition hover:bg-emerald-400 disabled:opacity-70"
                  >
                    {sent ? "Enviado ✅" : "Quero me inscrever"}
                  </button>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Agora não, quero ver o site
                  </button>
                </form>
              </div>
            </div>

            {/* Footerzinho */}
            <div className="relative border-t border-white/10 p-5 text-center text-xs text-zinc-400">
              Dica: você pode fechar com <span className="text-zinc-200">ESC</span>.
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
