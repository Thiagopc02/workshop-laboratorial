"use client";

import Image from "next/image";
import Link from "next/link";

const LOGO_SRC = "/icon.png"; // /public/icon.png

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-white/10 bg-zinc-950">
      <div className="mx-auto w-full max-w-screen-xl px-4 py-14">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <Link href="/#topo" className="inline-flex items-center gap-5">
              {/* ✅ Logo GRANDE + fundo branco (igual cabeçalho) */}
              <div className="relative h-24 w-24 overflow-hidden rounded-3xl bg-white shadow-sm">
                <Image
                  src={LOGO_SRC}
                  alt="BioMed"
                  fill
                  className="object-contain p-3"
                  sizes="96px"
                  priority
                />
              </div>

              <div className="leading-tight">
                <p className="text-xl font-semibold">BioMed</p>
                <p className="text-base text-zinc-400">Workshops &amp; Palestras</p>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-sm text-zinc-400">
              Conteúdo aplicado, didático e direto ao ponto para biomédicos e estudantes.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-base font-semibold">Navegação</p>
            <div className="mt-4 space-y-2 text-sm">
              <Link href="/#eventos" className="block text-zinc-400 hover:text-white">
                Próximos eventos
              </Link>
              <Link href="/#inscricao" className="block text-zinc-400 hover:text-white">
                Lista de interesse
              </Link>
              <Link href="/#topo" className="block text-zinc-400 hover:text-white">
                Voltar ao topo
              </Link>
            </div>
          </div>

          {/* Contato */}
          <div>
            <p className="text-base font-semibold">Contato</p>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <p>WhatsApp: (00) 00000-0000</p>
              <p>E-mail: contato@seudominio.com</p>
              <p>Atendimento: Seg–Sex, 08h–18h</p>
            </div>
          </div>

          {/* Aviso */}
          <div>
            <p className="text-base font-semibold">Aviso</p>
            <p className="mt-4 text-sm text-zinc-400">
              Datas e vagas podem mudar. Entre na lista para receber atualizações em primeira mão.
            </p>

            <Link
              href="/#inscricao"
              className="mt-5 inline-flex rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90"
            >
              Entrar na lista
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} BioMed Workshops. Todos os direitos reservados.</p>
          <p className="text-zinc-600">Feito com Next.js + Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
