// src/data/events.ts

export type WorkshopEvent = {
  id: string;
  titulo: string;

  // Texto curto logo abaixo do título (ex: "Da teoria ao que cai na prática")
  tema: string;

  // Se quiser um complemento opcional no futuro (pode deixar vazio)
  subtitulo?: string;

  dataISO: string; // ex: "2026-01-20T19:30:00-03:00"
  local: string;
  vagas?: number;

  inscricoesAbertas: boolean;

  // Badge opcional (ex: "Inscrições abertas", "Em breve", "Últimas vagas")
  badge?: string;
};

export const events: WorkshopEvent[] = [
  {
    id: "bioseguranca-01",
    titulo: "Workshop: Biossegurança e Boas Práticas",
    tema: "Rotina laboratorial + prevenção de erros",
    subtitulo: "Boas práticas e segurança no dia a dia do laboratório.",
    dataISO: "2026-01-20T19:30:00-03:00",
    local: "Online (ao vivo)",
    vagas: 200,
    inscricoesAbertas: true,
    badge: "Inscrições abertas",
  },
  {
    id: "imuno-02",
    titulo: "Imunologia aplicada",
    tema: "Da teoria ao que cai na prática",
    subtitulo: "Marcadores, interpretação e aplicações clínicas.",
    dataISO: "2026-02-05T19:30:00-03:00",
    local: "Presencial",
    vagas: 80,
    inscricoesAbertas: false,
    badge: "Em breve",
  },
];
