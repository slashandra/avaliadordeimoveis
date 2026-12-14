"use client";

import { usePathname } from "next/navigation";

/**
 * Atalho discreto para o mapa de zonas de Passos: um círculo claro com
 * pegadas (a cidade é "Passos") no canto inferior esquerdo, no fim da página.
 * Fica no fluxo do documento (não é fixo): só aparece quando a pessoa rola
 * até o final.
 */
export default function PegadasPassos() {
  const pathname = usePathname() ?? "";
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/cadastro") ||
    pathname.startsWith("/manual")
  ) {
    return null;
  }

  return (
    <footer className="px-5 pb-6 pt-10 print:hidden">
      <a
        href="/mapa-passos.html"
        target="_blank"
        rel="noopener"
        aria-label="Mapa de Passos"
        title="Mapa de Passos"
        className="inline-block rounded-full transition-transform duration-200 hover:scale-110 focus-visible:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-field"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/pegadas-passos.png"
          alt=""
          width={56}
          height={56}
          className="block h-14 w-14"
        />
      </a>
    </footer>
  );
}
