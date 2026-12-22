"use client";

import { useState } from "react";
import type {
  Cidade,
  EstadoConservacao,
  FatorRossHeidecke,
  PadraoConstrutivo,
  ParametroTerreno,
  TipoConstrucao,
} from "@/lib/avaliacao/tipos";
import { ROTULO_CATEGORIA_TERRENO } from "@/lib/avaliacao/tipos";
import {
  DATA_LEVANTAMENTO_CONDOMINIOS,
  REFERENCIAS_CONDOMINIO_ALTO,
  REFERENCIAS_CONDOMINIO_MEDIO,
  mediaPorM2,
  type ReferenciaCondominio,
} from "@/lib/avaliacao/referencias-condominios";
import {
  DATA_LEVANTAMENTO_TERRENOS,
  REFERENCIAS_TERRENO_CENTRAL,
  REFERENCIAS_TERRENO_PERIFERICA,
  REFERENCIAS_TERRENO_PERIMETRAL,
  type ReferenciaTerreno,
} from "@/lib/avaliacao/referencias-terrenos";

import {
  DATA_LEVANTAMENTO_ESCARPAS,
  REFERENCIAS_ESCARPAS_MAXIMO,
  REFERENCIAS_ESCARPAS_MEDIO,
} from "@/lib/avaliacao/referencias-escarpas";

const ABAS = ["Cidades", "Terreno", "CUB (construção)", "Vida útil", "Ross-Heidecke"] as const;
type Aba = (typeof ABAS)[number];

const ESTADOS: EstadoConservacao[] = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];

const DESCRICAO_ESTADOS: Partial<Record<EstadoConservacao, string>> = {
  A: "Novo",
  B: "Entre novo e regular",
  C: "Regular",
  D: "Entre regular e reparos simples",
  E: "Reparos simples",
  F: "Entre reparos simples e importantes",
  G: "Reparos importantes",
  H: "Entre reparos importantes e sem valor",
  I: "Sem valor (demolição) — sem viabilidade econômica de recuperação",
};

const FONTES: Record<Aba, string> = {
  Cidades:
    "Índices aplicados sobre os valores-base de Passos/MG, calculados a partir de PIB municipal 2023, população estimada 2026, empregos formais 2025 (RAIS/MTE) e salário médio 2024 (IBGE). Índice = 0,5 + 0,5 × raiz da nota composta em relação a Passos, arredondado de 0,05 em 0,05. Detalhes no Manual do Avaliador.",
  Terreno:
    "Valores-base do m² de terreno para Passos/MG: pesquisa de mercado de dezembro/2026 em classificados e imobiliárias (36 anúncios de terrenos fora de condomínio). Em cada área (central, perimetral, periférica): máxima = maior R$/m² encontrado, média = média simples do R$/m², mínima = menor R$/m². Lista com links logo abaixo da tabela. Condomínio padrão alto e médio: média simples do R$/m² de anúncios levantados em 14/12/2026 (lista com links logo abaixo da tabela). Escarpas do Lago (Capitólio): anúncios de 22/12/2026, sem índice do município.",
  "CUB (construção)":
    "Custo Unitário Básico (CUB/m²) por padrão construtivo, extraído do SINDUSCON-MG de novembro de 2026 (mão de obra com encargos sociais onerados), calculado conforme a ABNT NBR 12.721:2006. Cada padrão usa a média simples dos projetos-padrão da tabela (ex.: Residencial Normal = R-1, PP-4, R-8 e R-16).",
  "Vida útil":
    "Vida útil estimada por tipo de construção, conforme Tabela Bureau of Internal Revenue — referência usada para calcular a idade em % da vida útil de cada imóvel.",
  "Ross-Heidecke":
    "Tabela oficial de fatores de depreciação Ross-Heidecke (fatores diretos, resíduo 0%), com uma linha para cada 1% de idade da vida útil (0 a 100) e estados de conservação de A a I.",
};

const DESCRICAO_CONDOMINIO: Record<string, string> = {
  condominio_alto: "Vale Verde e Condomínio das Nações",
  condominio_medio: "Monte Belo e Vale Verde II",
  escarpas_maximo: "Capitólio, frente ou vista para o lago",
  escarpas_medio: "Capitólio, demais lotes",
};

const FONTE_ROSS_HEIDECKE_URL =
  "https://oficialavaliador.com.br/wp-content/uploads/2022/09/Tabela-de-fatores-de-depreciacao-Ross-Heidecke.pdf";

interface Props {
  cidadesIniciais: Cidade[];
  parametrosTerrenoIniciais: ParametroTerreno[];
  padroesConstrutivosIniciais: PadraoConstrutivo[];
  tiposConstrucaoIniciais: TipoConstrucao[];
  fatoresRossHeideckeIniciais: FatorRossHeidecke[];
}

const moeda = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function ParametrosClient({
  cidadesIniciais,
  parametrosTerrenoIniciais,
  padroesConstrutivosIniciais,
  tiposConstrucaoIniciais,
  fatoresRossHeideckeIniciais,
}: Props) {
  const [aba, setAba] = useState<Aba>("Cidades");

  const idadesUnicas = Array.from(
    new Set(fatoresRossHeideckeIniciais.map((f) => f.idade_pct))
  ).sort((a, b) => a - b);

  return (
    <div>
      <div className="mb-6 flex items-start gap-3 rounded-lg border border-terra/20 bg-terra/5 px-4 py-3">
        <span className="mt-0.5 text-terra">🔒</span>
        <p className="text-sm text-ink/70">
          Estes valores são padronizados e não podem ser alterados pelo avaliador, para manter o mesmo
          critério de análise entre todos os laudos.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-1 rounded-lg bg-ink/5 p-1">
        {ABAS.map((a) => (
          <button
            key={a}
            onClick={() => setAba(a)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              aba === a ? "bg-white shadow-sm" : "text-ink/50"
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      <p className="mb-4 text-xs leading-relaxed text-ink/50">
        <span className="font-medium text-ink/60">Fonte: </span>
        {FONTES[aba]}
        {aba === "Ross-Heidecke" && (
          <>
            {" "}
            <a
              href={FONTE_ROSS_HEIDECKE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-field underline"
            >
              Ver tabela original (PDF)
            </a>
          </>
        )}
      </p>

      {aba === "Cidades" && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink/5 text-left text-xs uppercase tracking-wide text-ink/50">
              <tr>
                <th className="px-4 py-3">Município</th>
                <th className="px-4 py-3">Índice sobre Passos/MG</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/8">
              {cidadesIniciais.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-2.5">{c.nome}</td>
                  <td className="px-4 py-2.5">{c.indice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {aba === "Terreno" && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink/5 text-left text-xs uppercase tracking-wide text-ink/50">
              <tr>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Padrão</th>
                <th className="px-4 py-3">Valor do m² (base Passos/MG; Escarpas em Capitólio)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/8">
              {parametrosTerrenoIniciais.map((p) => (
                <tr key={`${p.categoria}-${p.padrao}`}>
                  <td className="px-4 py-2.5 capitalize">
                    {ROTULO_CATEGORIA_TERRENO[p.categoria] ?? p.categoria}
                    {DESCRICAO_CONDOMINIO[p.categoria] && (
                      <span className="ml-2 text-xs normal-case text-ink/50">
                        {DESCRICAO_CONDOMINIO[p.categoria]}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 capitalize">{p.padrao}</td>
                  <td className="px-4 py-2.5">{moeda(p.valor_m2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="space-y-8 border-t border-ink/10 p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-ink/60">
              Pesquisa de mercado — terrenos fora de condomínio ({DATA_LEVANTAMENTO_TERRENOS})
            </h3>
            <TabelaReferencias titulo="Área central" refs={REFERENCIAS_TERRENO_CENTRAL} rotulo="Bairro / local" faixa />
            <TabelaReferencias titulo="Área perimetral" refs={REFERENCIAS_TERRENO_PERIMETRAL} rotulo="Bairro / local" faixa />
            <TabelaReferencias titulo="Área periférica" refs={REFERENCIAS_TERRENO_PERIFERICA} rotulo="Bairro / local" faixa />
            <p className="text-xs text-ink/50">
              São preços pedidos (oferta), não de venda fechada. Valores-base adotados, arredondados para o real:
              máxima = maior R$/m², média = média simples, mínima = menor R$/m² de cada área. Confirme sempre preço e
              disponibilidade na imobiliária.
            </p>
            <h3 className="pt-4 text-sm font-semibold uppercase tracking-wide text-ink/60">Condomínios fechados</h3>
            <TabelaReferencias
              titulo="Condomínio padrão alto — Vale Verde e das Nações"
              refs={REFERENCIAS_CONDOMINIO_ALTO}
            />
            <TabelaReferencias
              titulo="Condomínio padrão médio — Monte Belo e Vale Verde II"
              refs={REFERENCIAS_CONDOMINIO_MEDIO}
            />
            <p className="text-xs text-ink/50">
              Levantamento de {DATA_LEVANTAMENTO_CONDOMINIOS}. São preços pedidos (oferta), não de venda fechada. Cada
              anúncio foi aberto e conferido; anúncios idênticos do mesmo lote em mais de uma imobiliária entram uma vez.
              Confirme sempre preço e disponibilidade na imobiliária.
            </p>
            <h3 className="pt-4 text-sm font-semibold uppercase tracking-wide text-ink/60">
              Escarpas do Lago — Capitólio ({DATA_LEVANTAMENTO_ESCARPAS})
            </h3>
            <TabelaReferencias titulo="Máximo — R$ 1.000/m² ou mais (frente ou vista para o lago, marina)" refs={REFERENCIAS_ESCARPAS_MAXIMO} rotulo="Rua / lote" />
            <TabelaReferencias titulo="Médio — abaixo de R$ 1.000/m²" refs={REFERENCIAS_ESCARPAS_MEDIO} rotulo="Rua / lote" />
            <p className="text-xs text-ink/50">
              Preços pedidos (oferta), não de venda fechada. Valor adotado = média simples do R$/m². Fora da conta:
              anúncios vendidos, repetidos, sem rua ou descrição, de outro condomínio, com área divergente e abaixo de
              R$ 300/m². Não se aplica o índice do município.
            </p>
          </div>
        </div>
      )}

      {aba === "CUB (construção)" && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink/5 text-left text-xs uppercase tracking-wide text-ink/50">
              <tr>
                <th className="px-4 py-3">Padrão construtivo</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Valor do m² (CUB)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/8">
              {padroesConstrutivosIniciais.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-2.5">{p.nome}</td>
                  <td className="px-4 py-2.5 capitalize">{p.tipo}</td>
                  <td className="px-4 py-2.5">{moeda(p.valor_m2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {aba === "Vida útil" && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink/5 text-left text-xs uppercase tracking-wide text-ink/50">
              <tr>
                <th className="px-4 py-3">Tipo de construção</th>
                <th className="px-4 py-3">Vida útil (anos)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/8">
              {tiposConstrucaoIniciais.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-2.5">{t.nome}</td>
                  <td className="px-4 py-2.5">{t.vida_util_anos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {aba === "Ross-Heidecke" && (
        <div className="flex flex-col gap-4">
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-ink/5 text-left text-xs uppercase tracking-wide text-ink/50">
                <tr>
                  <th className="px-4 py-2.5">Código</th>
                  <th className="px-4 py-2.5">Estado de conservação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/8">
                {ESTADOS.map((e) => (
                  <tr key={e}>
                    <td className="px-4 py-2 font-medium">{e}</td>
                    <td className="px-4 py-2">{DESCRICAO_ESTADOS[e]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card overflow-x-auto">
          <p className="px-4 pt-4 text-xs text-ink/50">
            Fator de depreciação por % de vida consumida (linhas) × estado de conservação (colunas, ver
            legenda acima).
          </p>
          <table className="w-full text-sm">
            <thead className="bg-ink/5 text-left text-xs uppercase tracking-wide text-ink/50">
              <tr>
                <th className="px-3 py-3">% vida</th>
                {ESTADOS.map((e) => (
                  <th key={e} className="px-2 py-3 text-center">
                    {e}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/8">
              {idadesUnicas.map((idade) => (
                <tr key={idade}>
                  <td className="px-3 py-1.5 font-medium">{idade}%</td>
                  {ESTADOS.map((estado) => {
                    const fator = fatoresRossHeideckeIniciais.find(
                      (f) => f.idade_pct === idade && f.estado_conservacao === estado
                    );
                    return (
                      <td key={estado} className="px-2 py-1.5 text-center text-xs">
                        {fator ? fator.fator.toFixed(4) : "—"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}
    </div>
  );
}


function TabelaReferencias({
  titulo,
  refs,
  rotulo = "Condomínio",
  faixa = false,
}: {
  titulo: string;
  refs: ReferenciaTerreno[];
  rotulo?: string;
  faixa?: boolean;
}) {
  const porM2 = refs.map((r) => r.valor / r.area_m2);
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold">{titulo}</h3>
      <table className="w-full text-sm">
        <thead className="text-left text-xs uppercase tracking-wide text-ink/50">
          <tr>
            <th className="py-2 pr-3">{rotulo}</th>
            <th className="py-2 pr-3">Imobiliária (link)</th>
            <th className="py-2 pr-3">Área</th>
            <th className="py-2 pr-3">Valor pedido</th>
            <th className="py-2">R$/m²</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/8">
          {refs.map((r, i) => (
            <tr key={`${r.url}-${i}`}>
              <td className="py-2 pr-3">
                {r.condominio}
                {r.obs && <span className="block text-xs text-amber-700">{r.obs}</span>}
              </td>
              <td className="py-2 pr-3">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">
                  {r.imobiliaria}
                </a>
              </td>
              <td className="py-2 pr-3">{r.area_m2.toLocaleString("pt-BR")} m²</td>
              <td className="py-2 pr-3">{moeda(r.valor)}</td>
              <td className="py-2">{moeda(r.valor / r.area_m2)}</td>
            </tr>
          ))}
          <tr className="font-semibold">
            <td className="py-2 pr-3" colSpan={4}>
              Média simples do R$/m² ({refs.length} anúncios)
            </td>
            <td className="py-2">{moeda(mediaPorM2(refs))}</td>
          </tr>
          {faixa && (
            <>
              <tr className="font-semibold">
                <td className="py-2 pr-3" colSpan={4}>Maior R$/m² (máxima)</td>
                <td className="py-2">{moeda(Math.max(...porM2))}</td>
              </tr>
              <tr className="font-semibold">
                <td className="py-2 pr-3" colSpan={4}>Menor R$/m² (mínima)</td>
                <td className="py-2">{moeda(Math.min(...porM2))}</td>
              </tr>
            </>
          )}
        </tbody>
      </table>
    </div>
  );
}
