"use client";

import { useMemo, useState } from "react";
import { events } from "@/data/events";

const STORAGE_KEY = "biomed_modal_dismissed_v1";

export default function ModalInscricao() {
  const eventosAbertos = useMemo(
    () => events.filter((e) => e.inscricoesAbertas),
    []
  );

  // Inicializa de forma segura no client (lazy initializer)
  const [open, setOpen] = useState(() => {
    if (eventosAbertos.length === 0) return false;

    // Se estiver rodando no servidor, não renderiza nada (evita mismatch)
    if (typeof window === "undefined") return false;

    try {
      const dismissed = window.localStorage.getItem(STORAGE_KEY) === "1";
      return !dismissed;
    } catch {
      return true;
    }
  });

  function close() {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-zinc-950 p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">Inscrições iniciais</h2>
            <p className="mt-1 text-sm text-zinc-300">
              Garanta sua vaga e receba as próximas datas (várias áreas da biomedicina).
            </p>
          </div>

          <button
            aria-label="Fechar"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-200 hover:bg-white/10"
            onClick={close}
          >
            ✕
          </button>
        </div>

        <form
          className="mt-4 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Inscrição enviada! (depois ligamos com um formulário real)");
            close();
          }}
        >
          <input
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-white/20"
            placeholder="Seu nome"
            required
          />

          <input
            type="email"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-white/20"
            placeholder="Seu e-mail"
            required
          />

          <input
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-white/20"
            placeholder="WhatsApp (com DDD)"
            required
          />

          <select
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-white/20"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Selecione o workshop
            </option>
            {eventosAbertos.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.titulo}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black hover:opacity-90"
          >
            Enviar inscrição
          </button>

          <button
            type="button"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
            onClick={close}
          >
            Agora não
          </button>
        </form>
      </div>
    </div>
  );
}
