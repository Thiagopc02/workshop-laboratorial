"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type Doutor = {
  nome: string;
  area: string;
  foto: string; // /doutores/...
  descricao: string;
  destaque?: string; // frase curta opcional
  tags?: string[]; // opcionais
};

const doutores: Doutor[] = [
  {
    nome: "Dra. Ana Souza",
    area: "Hematologia",
    foto: "/doutores/dr1.png",
    descricao:
      "Especialista em análises clínicas, interpretação de exames e controle de qualidade em laboratório.",
    destaque: "Interpretação segura + rotina mais eficiente.",
    tags: ["Interpretação", "Qualidade", "Rotina", "Boas práticas"],
  },
  {
    nome: "Dr. Lucas Almeida",
    area: "Microbiologia",
    foto: "/doutores/dr2.png",
    descricao:
      "Experiência com rotina microbiológica, cultura, identificação e boas práticas para reduzir erros.",
    destaque: "Do básico ao avançado sem enrolação.",
    tags: ["Cultura", "Identificação", "Padronização", "Redução de erros"],
  },
  {
    nome: "Dra. Marina Costa",
    area: "Imunologia",
    foto: "/doutores/dr3.png",
    descricao:
      "Atuação em imunologia aplicada, marcadores laboratoriais e conteúdo direto ao ponto para o dia a dia.",
    destaque: "Aplicação prática com visão clínica.",
    tags: ["Marcadores", "Protocolos", "Aplicação", "Dia a dia"],
  },
];

function splitBio(text: string) {
  const s = text.trim().replace(/\s+/g, " ");
  if (s.length <= 92) return { a: s, b: "" };

  const mid = Math.min(s.length, 115);
  let cut = s.lastIndexOf(",", mid);
  if (cut < 55) cut = s.lastIndexOf(".", mid);
  if (cut < 55) cut = s.lastIndexOf(" ", mid);
  if (cut < 55) cut = mid;

  return {
    a: s.slice(0, cut + 1).trim(),
    b: s.slice(cut + 1).trim(),
  };
}

function DoutorCard({ d, idx }: { d: Doutor; idx: number }) {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;
  const { a, b } = splitBio(d.descricao);

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={reduce ? undefined : { duration: 0.7, ease, delay: idx * 0.08 }}
      className="group relative overflow-hidden rounded-[28px] p-[1px]"
    >
      {/* Borda premium em degradê */}
      <div className="absolute inset-0 rounded-[28px] bg-gradient-to-b from-emerald-400/25 via-white/10 to-emerald-400/10 opacity-70" />

      {/* Card */}
      <div className="relative rounded-[27px] border border-white/10 bg-gradient-to-b from-zinc-950/70 via-zinc-950/45 to-zinc-950/35 p-6 shadow-[0_0_0_1px_rgba(16,185,129,0.06),0_22px_70px_rgba(0,0,0,0.55)] backdrop-blur">
        {/* Glow no hover */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-emerald-400/12 blur-3xl" />
          <div className="absolute -bottom-28 right-10 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl" />
        </div>

        {/* IMAGEM */}
        <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          {/* Moldura + brilho */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[170%] w-[170%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/40 blur-3xl mix-blend-screen opacity-70" />
            <div className="absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300/25 blur-2xl mix-blend-screen opacity-60" />
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(10px)" }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.35 }}
            transition={reduce ? undefined : { duration: 0.85, ease, delay: idx * 0.08 + 0.05 }}
            className="relative h-64 w-full sm:h-72"
          >
            <Image
              src={d.foto}
              alt={d.nome}
              fill
              className="object-contain p-4"
              sizes="(max-width: 640px) 85vw, 33vw"
              priority={idx === 0}
            />
          </motion.div>

          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-emerald-400/18" />
        </div>

        {/* TEXTO PREMIUM */}
        <div className="text-center">
          {/* Nome com destaque */}
          <h3 className="text-xl font-semibold tracking-tight text-white">
            {d.nome}
          </h3>

          {/* Área com badge mais bonito */}
          <div className="mt-2 flex justify-center gap-2">
            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[12px] font-medium text-emerald-200">
              {d.area}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px] text-zinc-200">
              Palestrante convidado
            </span>
          </div>

          {/* Destaque */}
          {d.destaque ? (
            <p className="mt-3 text-sm text-zinc-200/90">
              <span className="mr-2 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[12px] text-zinc-200">
                ✨ Em foco
              </span>
              <span className="text-zinc-300">{d.destaque}</span>
            </p>
          ) : null}

          {/* Descrição em “apresentação” */}
          <div className="mt-4 space-y-2">
            <p className="text-sm leading-relaxed text-zinc-200/90">{a}</p>
            {b ? (
              <p className="text-sm leading-relaxed text-zinc-200/70">{b}</p>
            ) : null}
          </div>

          {/* Tags */}
          {d.tags?.length ? (
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {d.tags.slice(0, 6).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px] text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}

          {/* Linha final */}
          <div className="mt-6 rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-4">
            <p className="text-sm text-emerald-100/90">
              ✅ Conteúdo prático, com boas práticas e orientações aplicáveis no dia a dia.
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function EquipeDoutores() {
  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300/80">
            Equipe convidada
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Palestrantes
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-300/85">
            Conheça quem vai conduzir o conteúdo com prática real, clareza e foco em resultado.
          </p>
        </div>

        <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 sm:inline-flex">
          Atualize em: <span className="ml-1 text-emerald-200">/public/doutores</span>
        </span>
      </div>

      {/* MOBILE */}
      <div className="sm:hidden">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]">
          {doutores.map((d, idx) => (
            <div key={d.foto} className="snap-center min-w-[85%]">
              <DoutorCard d={d} idx={idx} />
            </div>
          ))}
        </div>

        <p className="mt-2 text-center text-xs text-zinc-400">
          Arraste para o lado para ver mais palestrantes
        </p>
      </div>

      {/* DESKTOP/TABLET */}
      <div className="hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3">
        {doutores.map((d, idx) => (
          <DoutorCard key={d.foto} d={d} idx={idx} />
        ))}
      </div>
    </div>
  );
}
