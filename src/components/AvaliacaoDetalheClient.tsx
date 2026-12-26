"use client";

import { caminhoDaFoto } from "@/lib/arquivos";
import { useState } from "react";
import { ehEstadoSimples, ROTULO_ESTADO_SIMPLES } from "@/lib/avaliacao/depreciacao-simples";
import { useRouter } from "next/navigation";
import { gerarLaudoPdf } from "@/lib/pdf/laudo";
import { createClient } from "@/lib/supabase/client";
import type { CategoriaTerreno, PadraoConstrutivo, TipoConstrucao } from "@/lib/avaliacao/tipos";
import { ehCondominio, ROTULO_CATEGORIA_TERRENO } from "@/lib/avaliacao/tipos";

const moeda = (n: number) =>
  Number(n ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

interface Props {
  avaliacao: any;
  /** Link temporário da foto (o depósito de fotos é privado). */
  fotoLink: string | null;
  padroesConstrutivos: PadraoConstrutivo[];
  tiposConstrucao: TipoConstrucao[];
}

async function fotoParaBase64(url: string): Promise<string | null> {
  try {
    const resposta = await fetch(url);
    if (!resposta.ok) return null;
    const blob = await resposta.blob();
    return await new Promise((resolve) => {
      const leitor = new FileReader();
      leitor.onloadend = () => resolve(leitor.result as string);
      leitor.onerror = () => resolve(null);
      leitor.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

const dataHora = (iso: string) =>
  new Date(iso)
    .toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
    .replace(",", " às");

// Nome do PDF: avaliação_nomedarua e número_cidade.pdf
function nomeArquivoLaudo(endereco?: string | null, cidade?: string | null, id?: string): string {
  const limpar = (s?: string | null) =>
    (s ?? "").replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim();
  const partes = ["avaliação", limpar(endereco), limpar(cidade)].filter(Boolean);
  if (partes.length === 1) partes.push((id ?? "").slice(0, 8));
  return `${partes.join("_")}.pdf`;
}

export function AvaliacaoDetalheClient({ avaliacao, fotoLink, padroesConstrutivos, tiposConstrucao }: Props) {
  const router = useRouter();
  const [excluindo, setExcluindo] = useState(false);
  const resultado = avaliacao.resultado ?? {};
  const dados = avaliacao.dados ?? {};
  // updated_at só muda quando a avaliação é editada.
  const foiRevisada = new Date(avaliacao.updated_at).getTime() > new Date(avaliacao.created_at).getTime();

  async function excluirAvaliacao() {
    if (!confirm("Excluir esta avaliação? Essa ação não pode ser desfeita.")) return;
    setExcluindo(true);
    const supabase = createClient();
    const { error } = await supabase.from("avaliacoes").delete().eq("id", avaliacao.id);
    setExcluindo(false);

    if (error) {
      alert("Não foi possível excluir a avaliação.");
      return;
    }

    // Apaga também a foto e o IPTU, que de outro modo ficariam ocupando espaço.
    const fotoPath = caminhoDaFoto(avaliacao.foto_url);
    if (fotoPath) await supabase.storage.from("fotos-imoveis").remove([fotoPath]);
    if (dados.iptu?.anexo_path) await supabase.storage.from("iptu-anexos").remove([dados.iptu.anexo_path]);

    router.push("/avaliacoes");
    router.refresh();
  }

  async function abrirIptu() {
    if (!dados.iptu?.anexo_path) return;
    const supabase = createClient();
    const { data, error } = await supabase.storage
      .from("iptu-anexos")
      .createSignedUrl(dados.iptu.anexo_path, 300);
    if (error || !data) {
      alert("Não foi possível abrir o arquivo do IPTU.");
      return;
    }
    window.open(data.signedUrl, "_blank");
  }

  async function baixarPdf() {
    const padrao = padroesConstrutivos.find((p) => p.id === dados.construcao?.padrao_construtivo_id);
    const tipo = tiposConstrucao.find((t) => t.id === dados.construcao?.tipo_construcao_id);
    const fotoBase64 = fotoLink ? await fotoParaBase64(fotoLink) : null;

    if (avaliacao.foto_url && !fotoBase64) {
      if (!confirm("Não foi possível carregar a foto do imóvel. Recarregue a página para tentar de novo, ou clique em OK para baixar o laudo sem a foto.")) return;
    }

    const doc = gerarLaudoPdf({
      avaliadorNome: avaliacao.avaliadores?.nome ?? "—",
      avaliadorMasp: avaliacao.avaliadores?.masp ?? null,
      protocolo: avaliacao.protocolo ?? null,
      proprietarioNome: avaliacao.proprietario_nome ?? null,
      cidadeNome: avaliacao.cidades?.nome ?? "—",
      endereco: avaliacao.endereco,
      dataAvaliacao: new Date(avaliacao.created_at).toLocaleDateString("pt-BR"),
      dataHoraAvaliacao: dataHora(avaliacao.created_at),
      dataHoraRevisao: foiRevisada ? dataHora(avaliacao.updated_at) : undefined,
      fotoBase64,
      terreno: dados.terreno,
      construcao: dados.construcao
        ? {
            area_m2: dados.construcao.area_m2,
            padraoNome: padrao?.nome ?? "—",
            tipoNome: tipo?.nome ?? "—",
            idade_anos: dados.construcao.idade_anos ?? undefined,
            estado_conservacao: dados.construcao.estado_conservacao,
          }
        : null,
      iptu: dados.iptu
        ? {
            terreno: dados.iptu.valor_venal_terreno,
            construcao: dados.iptu.valor_venal_construcao,
            anexado: Boolean(dados.iptu.anexo_path),
            semIptu: Boolean(dados.iptu.sem_iptu),
          }
        : undefined,
      resultado,
    });

    doc.save(nomeArquivoLaudo(avaliacao.endereco, avaliacao.cidades?.nome, avaliacao.id));
  }

  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <h1 className="text-3xl">{avaliacao.proprietario_nome ?? "Sem proprietário informado"}</h1>
            <span
              className={`badge ${avaliacao.status === "concluida" ? "badge-concluida" : "badge-rascunho"}`}
            >
              {avaliacao.status === "concluida" ? "Concluída" : "Rascunho"}
            </span>
          </div>
          <p className="text-sm text-ink/60">
            {avaliacao.tipo === "urbano" ? "Imóvel urbano" : "Imóvel rural"} · {avaliacao.cidades?.nome}
            {avaliacao.protocolo ? ` · Protocolo ${avaliacao.protocolo}` : ""}
            {avaliacao.endereco ? ` · ${avaliacao.endereco}` : ""}
          </p>
          <p className="mt-1 text-xs text-ink/50" suppressHydrationWarning>
            Criada em {dataHora(avaliacao.created_at)}
            {foiRevisada ? ` · Revisada em ${dataHora(avaliacao.updated_at)}` : ""}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {avaliacao.tipo === "urbano" && resultado.valor_total ? (
            <button onClick={baixarPdf} className="btn-primary">
              Baixar laudo (PDF)
            </button>
          ) : null}
          {avaliacao.tipo === "urbano" && (
            <a href={`/avaliacoes/${avaliacao.id}/editar`} className="btn-secondary">
              Editar
            </a>
          )}
          {avaliacao.tipo === "urbano" && (
            <a href={`/avaliacoes/${avaliacao.id}/duplicar`} className="btn-secondary">
              Duplicar
            </a>
          )}
          <button
            onClick={excluirAvaliacao}
            disabled={excluindo}
            className="rounded-lg px-3 py-2 text-sm font-medium text-ink/40 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
          >
            {excluindo ? "Excluindo..." : "Excluir"}
          </button>
        </div>
      </div>

      {fotoLink && (
        <div className="card mb-6 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={fotoLink}
            alt="Foto do imóvel avaliado"
            className="max-h-80 w-full object-cover"
          />
        </div>
      )}

      {avaliacao.tipo === "urbano" && resultado.valor_total ? (
        <div className="flex flex-col gap-6">
          <div className="card p-6">
            <h2 className="mb-4 text-lg">Terreno</h2>
            <dl className="grid grid-cols-2 gap-y-2 text-sm sm:grid-cols-4">
              <dt className="text-ink/50">Área</dt>
              <dd>{dados.terreno?.area_m2} m²</dd>
              <dt className="text-ink/50">Categoria / padrão</dt>
              <dd className="capitalize">
                {dados.terreno && ehCondominio(dados.terreno.categoria)
                  ? ROTULO_CATEGORIA_TERRENO[dados.terreno.categoria as CategoriaTerreno]
                  : `${dados.terreno?.categoria} / ${dados.terreno?.padrao}`}
              </dd>
              <dt className="text-ink/50">Valor-base × índice</dt>
              <dd>
                {moeda(resultado.valor_m2_terreno_base)} × {resultado.indice_cidade}
              </dd>
              <dt className="text-ink/50">Valor do terreno (avaliação)</dt>
              <dd className="font-medium text-field">{moeda(resultado.valor_terreno)}</dd>
              {resultado.iptu_valor_terreno != null && (
                <>
                  <dt className="text-ink/50">Valor venal no IPTU</dt>
                  <dd>{moeda(resultado.iptu_valor_terreno)}</dd>
                  <dt className="text-ink/50">Valor adotado</dt>
                  <dd className="font-medium text-field">
                    {moeda(resultado.valor_terreno_adotado)} ({rotuloOrigem(resultado.origem_terreno)})
                  </dd>
                </>
              )}
            </dl>
          </div>

          {dados.construcao && (
            <div className="card p-6">
              <h2 className="mb-4 text-lg">Construção</h2>
              <dl className="grid grid-cols-2 gap-y-2 text-sm sm:grid-cols-4">
                <dt className="text-ink/50">Área construída</dt>
                <dd>{dados.construcao.area_m2} m²</dd>
                {dados.construcao.idade_anos != null && (
                  <>
                    <dt className="text-ink/50">Idade</dt>
                    <dd>{dados.construcao.idade_anos} anos</dd>
                  </>
                )}
                <dt className="text-ink/50">Valor bruto</dt>
                <dd>{moeda(resultado.valor_construcao_bruto)}</dd>
                <dt className="text-ink/50">Estado de conservação</dt>
                <dd>{rotuloEstado(dados.construcao.estado_conservacao)}</dd>
                {!ehEstadoSimples(dados.construcao.estado_conservacao) && (
                  <>
                    <dt className="text-ink/50">% vida consumida</dt>
                    <dd>
                      {resultado.idade_pct_calculada}% → {resultado.idade_pct_arredondada}%
                    </dd>
                  </>
                )}
                <dt className="text-ink/50">Fator de depreciação</dt>
                <dd>{Number(resultado.fator_depreciacao).toFixed(4)}</dd>
                <dt className="text-ink/50">Valor depreciado (avaliação)</dt>
                <dd className="font-medium text-field">
                  {moeda(resultado.valor_construcao_depreciado)}
                </dd>
                {resultado.iptu_valor_construcao != null && (
                  <>
                    <dt className="text-ink/50">Valor venal no IPTU</dt>
                    <dd>{moeda(resultado.iptu_valor_construcao)}</dd>
                    <dt className="text-ink/50">Valor adotado</dt>
                    <dd className="font-medium text-field">
                      {moeda(resultado.valor_construcao_adotada)} ({rotuloOrigem(resultado.origem_construcao)})
                    </dd>
                  </>
                )}
              </dl>
            </div>
          )}

          {dados.iptu?.sem_iptu && (
            <div className="card p-4 text-sm text-ink/60">
              Avaliação realizada <strong>sem IPTU</strong> (opção marcada pelo analista).
            </div>
          )}

          {dados.iptu?.anexo_path && (
            <div className="card flex items-center justify-between p-4 text-sm">
              <span className="text-ink/60">IPTU anexado: {dados.iptu.anexo_nome ?? "arquivo"}</span>
              <button onClick={abrirIptu} className="font-medium text-field hover:underline">
                Abrir arquivo
              </button>
            </div>
          )}

          <div className="card border-field/20 bg-field/5 p-6">
            <p className="eyebrow mb-2">Valor total estimado</p>
            <p className="text-3xl font-medium text-field">{moeda(resultado.valor_total)}</p>
          </div>
        </div>
      ) : (
        <div className="card p-6 text-sm text-ink/60">
          <p>
            {avaliacao.tipo === "rural"
              ? "Avaliação rural registrada como rascunho — cálculo automático ainda não disponível."
              : "Avaliação incompleta — faltam dados para o cálculo."}
          </p>
          {avaliacao.dados?.area_m2 && (
            <p className="mt-2">Área informada: {avaliacao.dados.area_m2} ha</p>
          )}
          {avaliacao.dados?.observacoes && (
            <p className="mt-2">Observações: {avaliacao.dados.observacoes}</p>
          )}
        </div>
      )}
    </div>
  );
}

function rotuloEstado(codigo: string): string {
  return ehEstadoSimples(codigo) ? ROTULO_ESTADO_SIMPLES[codigo] : codigo;
}

function rotuloOrigem(origem?: string): string {
  return origem === "iptu" ? "prevaleceu o IPTU" : "prevaleceu a nossa avaliação";
}
