import { jsPDF } from "jspdf";
import {
  ehEstadoSimples,
  FATOR_ESTADO_SIMPLES,
  JUSTIFICATIVA_ESTADO_SIMPLES,
  LETRAS_ESTADO_SIMPLES,
  ORDEM_ESTADOS_SIMPLES,
  ROTULO_ESTADO_SIMPLES,
} from "../avaliacao/depreciacao-simples";
import { descricaoFonteCub, FONTE_CUB } from "../avaliacao/cub";
import type { ResultadoAvaliacaoUrbana } from "../avaliacao/tipos";

const moeda = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const fator = (n: number, casas = 3) => n.toFixed(casas).replace(".", ",");

// Página A4, margens generosas
const M = 22;
const LARGURA = 210;
const ALTURA = 297;
const UTIL = LARGURA - M * 2;
const LIMITE_Y = ALTURA - 24;

// Paleta contida: grafite, cinza, verde-musgo
const TINTA: [number, number, number] = [32, 36, 34];
const CINZA: [number, number, number] = [128, 132, 130];
const LINHA: [number, number, number] = [214, 217, 214];
const VERDE: [number, number, number] = [63, 90, 68];
const FUNDO: [number, number, number] = [246, 247, 245];

export interface DadosLaudo {
  avaliadorNome: string;
  avaliadorMasp: string | null;
  protocolo: string | null;
  proprietarioNome: string | null;
  cidadeNome: string;
  endereco: string | null;
  dataAvaliacao: string;
  fotoBase64: string | null;
  terreno: {
    area_m2: number;
    categoria: string;
    padrao: string;
  };
  construcao: {
    area_m2: number;
    padraoNome: string;
    tipoNome: string;
    idade_anos?: number;
    estado_conservacao: string;
  } | null;
  iptu?: { terreno?: number; construcao?: number; anexado: boolean };
  resultado: ResultadoAvaliacaoUrbana;
}

class Pagina {
  doc: jsPDF;
  y = M;

  constructor(doc: jsPDF) {
    this.doc = doc;
  }

  garantir(altura: number) {
    if (this.y + altura > LIMITE_Y) {
      this.doc.addPage();
      this.y = M;
    }
  }

  cor(c: [number, number, number]) {
    this.doc.setTextColor(c[0], c[1], c[2]);
  }

  fio(cor = LINHA, largura = 0.2, x1 = M, x2 = LARGURA - M) {
    this.doc.setDrawColor(cor[0], cor[1], cor[2]);
    this.doc.setLineWidth(largura);
    this.doc.line(x1, this.y, x2, this.y);
  }

  /** Texto pequeno em caixa-alta com espaçamento entre letras. */
  rotuloMaiusculo(texto: string, x: number, y: number, tamanho = 6.5, cor = CINZA) {
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(tamanho);
    this.cor(cor);
    this.doc.text(texto.toUpperCase(), x, y, { charSpace: 0.45 });
  }

  /** Título de seção: serifado, com fio fino logo abaixo. */
  secao(numero: string, texto: string) {
    this.garantir(18);
    this.y += 9;
    this.rotuloMaiusculo(numero, M, this.y - 4.2, 6.5, VERDE);
    this.doc.setFont("times", "normal");
    this.doc.setFontSize(14);
    this.cor(TINTA);
    this.doc.text(texto, M, this.y + 1);
    this.y += 4.5;
    this.fio(LINHA, 0.2);
    this.y += 5;
  }

  /** Linha de livro-caixa: rótulo à esquerda, valor alinhado à direita. */
  linha(rotulo: string, valor: string, destaque = false) {
    this.garantir(7);
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(8.5);
    this.cor(CINZA);
    this.doc.text(rotulo, M, this.y);
    this.doc.setFont("helvetica", destaque ? "bold" : "normal");
    this.cor(destaque ? VERDE : TINTA);
    this.doc.text(valor, LARGURA - M, this.y, { align: "right" });
    this.y += 5.6;
  }

  paragrafo(texto: string, tamanho = 8, cor = CINZA, largura = UTIL) {
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(tamanho);
    this.cor(cor);
    const linhas = this.doc.splitTextToSize(texto, largura) as string[];
    const alturaLinha = tamanho * 0.5;
    this.garantir(linhas.length * alturaLinha + 2);
    this.doc.text(linhas, M, this.y);
    this.y += linhas.length * alturaLinha + 2;
  }
}

function rodape(doc: jsPDF) {
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setDrawColor(LINHA[0], LINHA[1], LINHA[2]);
    doc.setLineWidth(0.2);
    doc.line(M, ALTURA - 15, LARGURA - M, ALTURA - 15);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(CINZA[0], CINZA[1], CINZA[2]);
    doc.text("PARECER DE AVALIAÇÃO IMOBILIÁRIA", M, ALTURA - 10.5, { charSpace: 0.4 });
    doc.text(`${i} / ${total}`, LARGURA - M, ALTURA - 10.5, { align: "right" });
  }
}

export function gerarLaudoPdf(dados: DadosLaudo): jsPDF {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const p = new Pagina(doc);

  // ── Cabeçalho ───────────────────────────────────────────────
  p.y = M + 2;
  p.rotuloMaiusculo("Método Evolutivo", M, p.y, 6.8, VERDE);
  p.y += 9;
  doc.setFont("times", "normal");
  doc.setFontSize(23);
  p.cor(TINTA);
  doc.text("Parecer de Avaliação Imobiliária", M, p.y);
  p.y += 6.5;
  p.fio(VERDE, 0.5, M, M + 14);
  p.y += 9;

  // ── Identificação em duas colunas ───────────────────────────
  const col2 = M + UTIL / 2 + 4;
  const campo = (rotulo: string, valor: string, x: number, y: number, largura: number) => {
    p.rotuloMaiusculo(rotulo, x, y, 6.2);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    p.cor(TINTA);
    const linhas = doc.splitTextToSize(valor, largura) as string[];
    doc.text(linhas, x, y + 4.6);
    return linhas.length;
  };
  const l1 = campo("Data da avaliação", dados.dataAvaliacao, M, p.y, UTIL / 2 - 6);
  const l2 = campo("Município", dados.cidadeNome, col2, p.y, UTIL / 2 - 4);
  p.y += 9.5 + Math.max(l1, l2 - 1) * 4.2;
  const l3 = campo("Proprietário", dados.proprietarioNome ?? "—", M, p.y, UTIL / 2 - 6);
  const l4 = campo("Protocolo ITCD", dados.protocolo ?? "—", col2, p.y, UTIL / 2 - 4);
  p.y += 9.5 + Math.max(l3, l4 - 1) * 4.2;
  const l5 = campo("Endereço", dados.endereco ?? "—", M, p.y, UTIL);
  p.y += 9.5 + (l5 - 1) * 4.2;

  if (dados.fotoBase64) {
    const w = 78;
    const h = 52;
    p.garantir(h + 6);
    try {
      doc.addImage(dados.fotoBase64, "JPEG", M, p.y, w, h, undefined, "FAST");
      doc.setDrawColor(LINHA[0], LINHA[1], LINHA[2]);
      doc.setLineWidth(0.2);
      doc.rect(M, p.y, w, h);
    } catch {
      // formato de imagem não suportado — segue sem a foto no PDF
    }
    p.y += h + 4;
  }

  // ── 1. Terreno ──────────────────────────────────────────────
  p.secao("01", "Terreno");
  p.linha("Área do terreno", `${dados.terreno.area_m2.toLocaleString("pt-BR")} m²`);
  p.linha("Categoria", rotuloTerreno(dados.terreno.categoria));
  p.linha("Padrão", rotuloTerreno(dados.terreno.padrao));
  p.linha(
    "Valor-base do m² × índice do município",
    `${moeda(dados.resultado.valor_m2_terreno_base)} × ${dados.resultado.indice_cidade}`
  );
  const iptuT = dados.resultado.iptu_valor_terreno;
  if (iptuT != null) {
    p.linha("Valor do terreno (avaliação)", moeda(dados.resultado.valor_terreno));
    p.linha("Valor venal do terreno no IPTU", moeda(iptuT));
    p.linha(
      `Valor adotado (${dados.resultado.origem_terreno === "iptu" ? "IPTU" : "avaliação"})`,
      moeda(dados.resultado.valor_terreno_adotado ?? dados.resultado.valor_terreno),
      true
    );
  } else {
    p.linha("Valor do terreno", moeda(dados.resultado.valor_terreno), true);
  }

  // ── 2. Construção ───────────────────────────────────────────
  if (dados.construcao) {
    const estado = dados.construcao.estado_conservacao;
    p.secao("02", "Construção");
    p.linha("Área construída", `${dados.construcao.area_m2.toLocaleString("pt-BR")} m²`);
    p.linha("Padrão construtivo", dados.construcao.padraoNome);
    p.linha("Valor de reprodução (bruto)", moeda(dados.resultado.valor_construcao_bruto));
    p.paragrafo(`Fonte do custo de reprodução: ${descricaoFonteCub(dados.construcao.padraoNome)}`, 7, CINZA);

    if (ehEstadoSimples(estado)) {
      p.linha("Estado de conservação", ROTULO_ESTADO_SIMPLES[estado]);
      p.linha("Fator de depreciação", fator(FATOR_ESTADO_SIMPLES[estado]));
    } else {
      p.linha("Tipo de construção", dados.construcao.tipoNome);
      p.linha("Idade", `${dados.construcao.idade_anos ?? 0} anos`);
      p.linha("Estado de conservação", `${estado} — ${descricaoEstado(estado)}`);
      p.linha(
        "Idade em % da vida útil",
        `${dados.resultado.idade_pct_calculada}% (arredondado para ${dados.resultado.idade_pct_arredondada}%)`
      );
      p.linha("Fator de depreciação (Ross-Heidecke)", fator(dados.resultado.fator_depreciacao, 4));
    }
    const iptuC = dados.resultado.iptu_valor_construcao;
    if (iptuC != null) {
      p.linha("Valor depreciado da construção (avaliação)", moeda(dados.resultado.valor_construcao_depreciado));
      p.linha("Valor venal da construção no IPTU", moeda(iptuC));
      p.linha(
        `Valor adotado (${dados.resultado.origem_construcao === "iptu" ? "IPTU" : "avaliação"})`,
        moeda(dados.resultado.valor_construcao_adotada ?? dados.resultado.valor_construcao_depreciado),
        true
      );
    } else {
      p.linha("Valor depreciado da construção", moeda(dados.resultado.valor_construcao_depreciado), true);
    }

    // ── 3. Fundamentação da depreciação ───────────────────────
    p.garantir(ehEstadoSimples(estado) ? 78 : 30); // mantém título, texto e tabela juntos
    p.secao("03", "Fundamentação da depreciação");
    if (ehEstadoSimples(estado)) {
      p.paragrafo(
        "A depreciação da construção considera apenas o estado de conservação do imóvel. " +
          "Cada estado corresponde a uma faixa da tabela de Ross-Heidecke, e o fator aplicado é a " +
          "média simples dos fatores das letras da faixa, nas idades de 0% a 50% da vida útil (primeira metade da vida útil do imóvel).",
        8,
        CINZA
      );
      p.y += 1.5;
      tabelaFaixas(p, estado);
      p.y += 2;
      p.paragrafo(
        `Estado adotado: ${ROTULO_ESTADO_SIMPLES[estado]}, fator ${fator(FATOR_ESTADO_SIMPLES[estado])}. ` +
          `Justificativa: ${JUSTIFICATIVA_ESTADO_SIMPLES[estado]}`,
        8,
        TINTA
      );
    } else {
      p.paragrafo(
        "A depreciação da construção foi obtida pela tabela de Ross-Heidecke, cruzando a idade do " +
          "imóvel, em percentual da vida útil do tipo de construção, com o seu estado de conservação.",
        8,
        CINZA
      );
    }
  }

  // ── Valor total ─────────────────────────────────────────────
  p.garantir(34);
  p.y += 6;
  doc.setFillColor(FUNDO[0], FUNDO[1], FUNDO[2]);
  doc.rect(M, p.y, UTIL, 24, "F");
  doc.setFillColor(VERDE[0], VERDE[1], VERDE[2]);
  doc.rect(M, p.y, 0.9, 24, "F");
  p.rotuloMaiusculo("Valor total estimado do imóvel", M + 7, p.y + 8.5, 6.5, VERDE);
  doc.setFont("times", "normal");
  doc.setFontSize(21);
  p.cor(TINTA);
  doc.text(moeda(dados.resultado.valor_total), M + 7, p.y + 18.5);
  p.y += 24 + 8;

  p.paragrafo(
    "Avaliação elaborada pelo Método Evolutivo: valor do terreno obtido por comparação a valores-padrão " +
      `de mercado da região e valor da construção obtido pelo Custo Unitário Básico (${FONTE_CUB}), depreciado`+
      " conforme o estado de conservação" +
      (dados.construcao && ehEstadoSimples(dados.construcao.estado_conservacao)
        ? ", com fatores derivados da tabela de Ross-Heidecke."
        : ", pela tabela de Ross-Heidecke.") +
      (dados.resultado.iptu_valor_terreno != null || dados.resultado.iptu_valor_construcao != null
        ? " Foi apresentado o IPTU do imóvel: para o terreno e para a construção, separadamente, adotou-se o maior valor entre a avaliação e o valor venal constante no IPTU" +
          (dados.iptu?.anexado ? ", cuja cópia está anexada ao processo." : ".")
        : ""),
    7.2,
    CINZA
  );

  // ── Assinatura ──────────────────────────────────────────────
  p.garantir(28);
  p.y += 14;
  p.fio(TINTA, 0.25, M, M + 62);
  p.y += 5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  p.cor(TINTA);
  doc.text(dados.avaliadorNome, M, p.y);
  p.y += 4.4;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  p.cor(CINZA);
  if (dados.avaliadorMasp) {
    doc.text(`MASP ${dados.avaliadorMasp}`, M, p.y);
    p.y += 4;
  }
  doc.text("Avaliador responsável", M, p.y);

  rodape(doc);
  return doc;
}

/** Mini-tabela com as 5 faixas; a usada fica em destaque. */
function tabelaFaixas(p: Pagina, usado: keyof typeof FATOR_ESTADO_SIMPLES) {
  const { doc } = p;
  const colEstado = M;
  const colLetras = M + 62;
  const colFator = LARGURA - M;

  p.garantir(40);
  p.rotuloMaiusculo("Estado", colEstado, p.y, 6, CINZA);
  p.rotuloMaiusculo("Letras de Ross-Heidecke", colLetras, p.y, 6, CINZA);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6);
  p.cor(CINZA);
  doc.text("FATOR", colFator, p.y, { align: "right", charSpace: 0.45 });
  p.y += 2.6;
  p.fio(LINHA, 0.2);
  p.y += 4.6;

  for (const e of ORDEM_ESTADOS_SIMPLES) {
    const atual = e === usado;
    if (atual) {
      doc.setFillColor(FUNDO[0], FUNDO[1], FUNDO[2]);
      doc.rect(M - 1.5, p.y - 3.8, UTIL + 3, 5.8, "F");
    }
    doc.setFont("helvetica", atual ? "bold" : "normal");
    doc.setFontSize(8.5);
    p.cor(atual ? VERDE : TINTA);
    doc.text(ROTULO_ESTADO_SIMPLES[e], colEstado, p.y);
    doc.text(LETRAS_ESTADO_SIMPLES[e], colLetras, p.y);
    doc.text(fator(FATOR_ESTADO_SIMPLES[e]), colFator, p.y, { align: "right" });
    p.y += 5.8;
  }
  p.fio(LINHA, 0.2);
}

function rotuloTerreno(s: string) {
  const mapa: Record<string, string> = {
    central: "Central",
    perimetral: "Perimetral",
    periferica: "Periférica",
    maxima: "Máxima",
    media: "Média",
    minima: "Mínima",
  };
  return mapa[s] ?? s.charAt(0).toUpperCase() + s.slice(1);
}

function descricaoEstado(codigo: string): string {
  const mapa: Record<string, string> = {
    A: "Novo",
    B: "Entre novo e regular",
    C: "Regular",
    D: "Entre regular e reparos simples",
    E: "Reparos simples",
    F: "Entre reparos simples e importantes",
    G: "Reparos importantes",
    H: "Entre reparos importantes e sem valor",
    I: "Sem valor (demolição)",
  };
  return mapa[codigo] ?? "";
}
