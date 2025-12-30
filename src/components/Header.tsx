// src/components/Header.tsx
"use client";

import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-screen-xl items-center justify-between gap-6 px-4 py-5 sm:py-6">
        {/* Marca */}
        <Link href="#topo" className="flex items-center gap-4">
          {/* LOGO BEM MAIOR + FUNDO BRANCO + ZOOM */}
          <span className="relative grid h-20 w-20 overflow-hidden rounded-2xl border border-white/10 bg-white shadow-sm sm:h-28 sm:w-28 lg:h-32 lg:w-32">
            <Image
              src="/icon.png"
              alt="BioMed"
              fill
              priority
              className="object-cover p-0"
            />
          </span>

          <div className="leading-tight">
            <p className="text-xl font-semibold sm:text-2xl lg:text-3xl">BioMed</p>
            <p className="text-sm text-zinc-300 sm:text-base lg:text-lg">
              Workshops &amp; Palestras
            </p>
          </div>
        </Link>

        {/* Navegação */}
        <nav className="hidden items-center gap-10 lg:flex">
          <a
            href="#eventos"
            className="text-base font-semibold text-zinc-200 hover:text-white"
          >
            Próximos eventos
          </a>
          <a
            href="#inscricao"
            className="text-base font-semibold text-zinc-200 hover:text-white"
          >
            Lista de interesse
          </a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#inscricao"
            className="rounded-2xl bg-white px-6 py-3 text-base font-semibold text-black hover:opacity-90 sm:px-7 sm:py-3.5"
          >
            Inscrever-se
          </a>
        </div>
      </div>
    </header>
  );
}
