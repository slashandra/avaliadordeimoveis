import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { caminhoDaFoto } from "@/lib/arquivos";
import { NavHeader } from "@/components/NavHeader";
import { AvaliacaoDetalheClient } from "@/components/AvaliacaoDetalheClient";

export default async function AvaliacaoDetalhePage({ params }: { params: { id: string } }) {
  const supabase = createClient();

  const { data: avaliacao } = await supabase
    .from("avaliacoes")
    .select("*, cidades(nome), avaliadores(nome, masp)")
    .eq("id", params.id)
    .single();

  if (!avaliacao) notFound();

  const [{ data: padroesConstrutivos }, { data: tiposConstrucao }] = await Promise.all([
    supabase.from("padroes_construtivos").select("*"),
    supabase.from("tipos_construcao").select("*"),
  ]);

  const caminhoFoto = caminhoDaFoto(avaliacao.foto_url);
  const fotoLink = caminhoFoto
    ? (await supabase.storage.from("fotos-imoveis").createSignedUrl(caminhoFoto, 8 * 3600)).data?.signedUrl ?? null
    : null;

  return (
    <>
      <NavHeader />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <AvaliacaoDetalheClient
          avaliacao={avaliacao}
          fotoLink={fotoLink}
          padroesConstrutivos={padroesConstrutivos ?? []}
          tiposConstrucao={tiposConstrucao ?? []}
        />
      </main>
    </>
  );
}
