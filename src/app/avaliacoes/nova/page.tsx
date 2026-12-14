import { createClient } from "@/lib/supabase/server";
import { NavHeader } from "@/components/NavHeader";
import { NovaAvaliacaoClient } from "@/components/NovaAvaliacaoClient";

const POWER_BI_URL =
  "https://app.powerbi.com/groups/me/reports/ad53a89f-3270-41b4-b295-6e6fa7c390b3/ReportSectiond6459f9bfa531c60b030?ctid=4c86fd71-d016-4231-a160-57311d68b951&openReportSource=ReportInvitation&experience=power-bi";

export default async function NovaAvaliacaoPage() {
  const supabase = createClient();

  const [{ data: cidades }, { data: parametrosTerreno }, { data: padroesConstrutivos }, { data: tiposConstrucao }, { data: fatoresRossHeidecke }] =
    await Promise.all([
      supabase.from("cidades").select("id, nome, indice").order("nome"),
      supabase.from("parametros_terreno").select("*"),
      supabase.from("padroes_construtivos").select("*").order("nome"),
      supabase.from("tipos_construcao").select("*").order("nome"),
      supabase.from("ross_heidecke_fatores").select("*"),
    ]);

  return (
    <>
      <NavHeader />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <a
          href={POWER_BI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary mb-8 inline-flex items-center gap-2"
        >
          <span aria-hidden>📊</span>
          POWER BI (AVALIAÇÕES JÁ REALIZADAS)
        </a>

        <h1 className="mb-1 text-3xl">Nova avaliação</h1>
        <p className="mb-8 text-sm text-ink/60">Método Evolutivo — terreno + construção</p>

        <NovaAvaliacaoClient
          cidades={cidades ?? []}
          parametrosTerreno={parametrosTerreno ?? []}
          padroesConstrutivos={padroesConstrutivos ?? []}
          tiposConstrucao={tiposConstrucao ?? []}
          fatoresRossHeidecke={fatoresRossHeidecke ?? []}
        />
      </main>
    </>
  );
}
