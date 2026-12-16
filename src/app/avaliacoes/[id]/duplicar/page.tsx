import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { NavHeader } from "@/components/NavHeader";
import { NovaAvaliacaoClient } from "@/components/NovaAvaliacaoClient";

export default async function DuplicarAvaliacaoPage({ params }: { params: { id: string } }) {
  const supabase = createClient();

  const { data: avaliacao } = await supabase.from("avaliacoes").select("*").eq("id", params.id).single();
  if (!avaliacao) notFound();

  const [{ data: cidades }, { data: parametrosTerreno }, { data: padroesConstrutivos }, { data: tiposConstrucao }, { data: fatoresRossHeidecke }] =
    await Promise.all([
      supabase.from("cidades").select("id, nome, indice").order("nome"),
      supabase.from("parametros_terreno").select("*"),
      supabase.from("padroes_construtivos").select("*").order("nome"),
      supabase.from("tipos_construcao").select("*").order("nome"),
      supabase.from("ross_heidecke_fatores").select("*"),
    ]);

  // Foto e arquivo do IPTU são do imóvel original: a cópia começa sem eles.
  const { anexo_path: _a, anexo_nome: _n, ...iptuSemAnexo } = (avaliacao.dados?.iptu ?? {}) as any;
  const modelo = {
    ...avaliacao,
    foto_url: null,
    dados: { ...avaliacao.dados, ...(avaliacao.dados?.iptu ? { iptu: iptuSemAnexo } : {}) },
  };

  return (
    <>
      <NavHeader />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <a href={`/avaliacoes/${avaliacao.id}`} className="mb-6 inline-block text-sm text-ink/50 hover:text-ink">
          ← Cancelar
        </a>
        <h1 className="mb-1 text-3xl">Duplicar avaliação</h1>
        <p className="mb-8 text-sm text-ink/60">
          Os dados foram copiados. Troque a rua (e o que mais mudar) e salve: vira uma avaliação nova e a original não é alterada. Foto e arquivo do IPTU não são copiados.
        </p>

        <NovaAvaliacaoClient
          cidades={cidades ?? []}
          parametrosTerreno={parametrosTerreno ?? []}
          padroesConstrutivos={padroesConstrutivos ?? []}
          tiposConstrucao={tiposConstrucao ?? []}
          fatoresRossHeidecke={fatoresRossHeidecke ?? []}
          avaliacaoExistente={modelo}
          duplicando
        />
      </main>
    </>
  );
}
