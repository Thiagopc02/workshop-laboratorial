'use client';

import { useState } from 'react';
import WelcomeModal from '@/components/WelcomeModal';
import EquipeDoutores from '@/components/EquipeDoutores';
import WorkshopCard from '@/components/WorkshopCard';
import { events } from '@/data/events';

export default function Page() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [okMsg, setOkMsg] = useState<string | null>(null);

  function onSubmitLista(e: React.FormEvent) {
    e.preventDefault();
    setOkMsg('✅ Perfeito! Você entrou na lista VIP. (Integração do envio podemos ligar depois)');
    setNome('');
    setEmail('');
    setTimeout(() => setOkMsg(null), 3500);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* ======= MODAL BOAS-VINDAS (ABRE AO CARREGAR) ======= */}
      <WelcomeModal />

      {/* ======= PALESTRANTES ======= */}
      <section id="palestrantes" className="mx-auto w-full max-w-6xl px-4 pb-10 pt-10">
        <EquipeDoutores />
      </section>

      {/* ======= PRÓXIMOS EVENTOS ======= */}
      <section id="eventos" className="mx-auto w-full max-w-6xl px-4 pb-10 pt-4">
        <div className="mb-6 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300/80">
              Próximos eventos
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Agenda
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-300/85">
              Atualize os eventos em <span className="text-emerald-200">src/data/events.ts</span>.
            </p>
          </div>

          <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 sm:inline-flex">
            Atualize em: <span className="ml-1 text-emerald-200">src/data/events.ts</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events?.map((ev) => (
            <WorkshopCard key={ev.id} ev={ev} />
          ))}
        </div>
      </section>

      {/* ======= LISTA DE INTERESSE ======= */}
      <section id="lista" className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6">
        <div className="rounded-3xl border border-emerald-500/15 bg-gradient-to-b from-emerald-500/8 via-white/[0.05] to-white/[0.03] p-6 shadow-[0_18px_70px_rgba(0,0,0,0.55)] backdrop-blur">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300/80">
                🔔 Lista VIP • avisos e prioridade
              </p>

              <h3 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Lista de interesse ✨
              </h3>

              <p className="mt-2 max-w-xl text-sm text-zinc-300/90">
                Entre pra receber datas novas, abertura de vagas e conteúdos extras em primeira mão.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                  Datas novas primeiro
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                  Prioridade em vagas
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                  Materiais + bônus
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                  Sem spam
                </span>
              </div>

              <form onSubmit={onSubmitLista} className="mt-6 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
                <input
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-emerald-400/40"
                  required
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu e-mail"
                  type="email"
                  className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-emerald-400/40"
                  required
                />
                <button
                  type="submit"
                  className="h-12 rounded-2xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 shadow-[0_16px_40px_rgba(16,185,129,0.25)] transition hover:bg-emerald-400"
                >
                  Entrar na lista 🚀
                </button>
              </form>

              <div className="mt-3 flex flex-col gap-2">
                <p className="text-xs text-zinc-400">✅ Sem spam. Só avisos de novas turmas, datas e vagas.</p>
                {okMsg ? (
                  <p className="text-sm text-emerald-200">{okMsg}</p>
                ) : (
                  <p className="text-xs text-zinc-400">
                    🎁 Bônus: você pode receber materiais/links exclusivos quando tiver.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-500/15 bg-zinc-950/40 p-5">
              <p className="text-sm font-semibold text-white">Como funciona? 🧾</p>

              <div className="mt-4 space-y-3 text-sm text-zinc-200/90">
                <div className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
                    1
                  </span>
                  <p>Preencha seu nome e e-mail 📩</p>
                </div>

                <div className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
                    2
                  </span>
                  <p>Você entra na lista VIP ⭐</p>
                </div>

                <div className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-200">
                    3
                  </span>
                  <p>Recebe avisos quando abrir vaga 🔥</p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-4 text-xs text-emerald-100/90">
                🔒 Seus dados ficam seguros — usamos só para avisos do BioMed.
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
