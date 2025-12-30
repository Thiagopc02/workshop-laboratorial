"use client";

import type { WorkshopEvent } from "@/data/events";

function formatPtBrDate(iso: string) {
  const d = new Date(iso);

  // Ex: "terça-feira, 20 de janeiro de 2026 às 19:30"
  const data = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(d);

  const hora = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);

  return `${data} às ${hora}`;
}

export default function WorkshopCard({ ev }: { ev: WorkshopEvent }) {
  const statusLabel = ev.inscricoesAbertas ? "Inscrições abertas" : "Em breve";
  const dataTexto = formatPtBrDate(ev.dataISO);

  return (
    <article className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur transition hover:bg-white/[0.07]">
      {/* TOPO: título + badge */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm text-zinc-300">
            {ev.inscricoesAbertas ? "Workshop:" : "Evento:"}
          </p>

          <h3 className="mt-1 text-xl font-semibold leading-tight tracking-tight">
            {ev.titulo}
          </h3>

          {ev.tema ? (
            <p className="mt-2 text-sm text-zinc-300">{ev.tema}</p>
          ) : null}
        </div>

        <span
          className={[
            "shrink-0 rounded-full border px-3 py-1 text-xs",
            ev.inscricoesAbertas
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
              : "border-white/10 bg-white/5 text-zinc-300",
          ].join(" ")}
        >
          {statusLabel}
        </span>
      </div>

      {/* DIVISÓRIA */}
      <div className="my-5 h-px w-full bg-white/10" />

      {/* INFOS */}
      <ul className="space-y-3 text-sm">
        <li className="flex gap-2">
          <span className="w-12 shrink-0 text-zinc-400">Data:</span>
          <span className="text-zinc-200">{dataTexto}</span>
        </li>
        <li className="flex gap-2">
          <span className="w-12 shrink-0 text-zinc-400">Local:</span>
          <span className="text-zinc-200">{ev.local}</span>
        </li>
        <li className="flex gap-2">
          <span className="w-12 shrink-0 text-zinc-400">Vagas:</span>
          <span className="text-zinc-200">{ev.vagas ?? "—"}</span>
        </li>
      </ul>

      {/* FOOTER: CTA */}
      <div className="mt-6">
        {ev.inscricoesAbertas ? (
          <button
            type="button"
            className={[
              "group/btn relative w-full overflow-hidden rounded-2xl px-4 py-3",
              "bg-gradient-to-r from-emerald-400 to-emerald-600 text-black",
              "shadow-[0_0_0_1px_rgba(16,185,129,0.35),0_18px_45px_rgba(16,185,129,0.18)]",
              "transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-emerald-400/40",
            ].join(" ")}
          >
            {/* brilho em cima do gradiente */}
            <span className="pointer-events-none absolute inset-0 opacity-0 transition group-hover/btn:opacity-100 bg-[radial-gradient(70%_70%_at_50%_0%,rgba(255,255,255,.55),transparent_60%)]" />

            <span className="relative z-10 flex flex-col items-center leading-tight">
              <span className="text-base font-extrabold">
                Garantir minha vaga
              </span>
              <span className="mt-0.5 text-xs font-medium text-black/70">
                Inscrição rápida • confirmação por e-mail
              </span>
            </span>
          </button>
        ) : (
          <button
            type="button"
            className={[
              "group/btn relative w-full overflow-hidden rounded-2xl px-4 py-3",
              "border border-emerald-400/30 bg-emerald-400/10 text-emerald-50",
              "shadow-[0_0_0_1px_rgba(16,185,129,0.18)]",
              "transition hover:bg-emerald-400/15 focus:outline-none focus:ring-2 focus:ring-emerald-400/30",
            ].join(" ")}
          >
            <span className="relative z-10 flex flex-col items-center leading-tight">
              <span className="text-base font-semibold">Quero ser avisado</span>
              <span className="mt-0.5 text-xs text-emerald-100/80">
                Entrar na lista e receber o aviso quando abrir
              </span>
            </span>
          </button>
        )}

        {/* texto de apoio (mais “explicativo”) */}
        <p className="mt-3 text-center text-xs text-zinc-400">
          {ev.inscricoesAbertas
            ? "Vagas limitadas — ao clicar você inicia a inscrição."
            : "Sem spam: você recebe apenas o aviso de abertura e novas datas."}
        </p>
      </div>
    </article>
  );
}
