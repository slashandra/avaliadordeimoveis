import { jsPDF } from "jspdf";
import {
  ehEstadoSimples,
  FATOR_ESTADO_SIMPLES,
  JUSTIFICATIVA_ESTADO_SIMPLES,
  LETRAS_ESTADO_SIMPLES,
  ORDEM_ESTADOS_SIMPLES,
  ROTULO_ESTADO_SIMPLES,
} from "../avaliacao/depreciacao-simples";
import { referenciaCubSalva } from "../avaliacao/cub";
import type { ResultadoAvaliacaoUrbana } from "../avaliacao/tipos";

const moeda = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const fator = (n: number, casas = 3) => n.toFixed(casas).replace(".", ",");

// Página A4, margens generosas
const M = 20;
const TOPO = 17;
const LARGURA = 210;
const ALTURA = 297;
const UTIL = LARGURA - M * 2;
const LIMITE_Y = ALTURA - 20;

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
  dataHoraAvaliacao?: string;
  /** Preenchida quando a avaliação foi editada depois de criada. */
  dataHoraRevisao?: string;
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
  iptu?: { terreno?: number; construcao?: number; anexado: boolean; semIptu?: boolean };
  resultado: ResultadoAvaliacaoUrbana;
}

class Pagina {
  doc: jsPDF;
  y = TOPO;

  constructor(doc: jsPDF) {
    this.doc = doc;
  }

  garantir(altura: number) {
    if (this.y + altura > LIMITE_Y) {
      this.doc.addPage();
      this.y = TOPO;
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
    this.garantir(14);
    this.y += 6.5;
    this.rotuloMaiusculo(numero, M, this.y - 3.6, 6, VERDE);
    this.doc.setFont("times", "normal");
    this.doc.setFontSize(12.5);
    this.cor(TINTA);
    this.doc.text(texto, M, this.y + 0.6);
    this.y += 3;
    this.fio(LINHA, 0.2);
    this.y += 4.2;
  }

  /** Linha de livro-caixa: rótulo à esquerda, valor alinhado à direita. */
  linha(rotulo: string, valor: string, destaque = false) {
    this.garantir(5);
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(8);
    this.cor(CINZA);
    this.doc.text(rotulo, M, this.y);
    this.doc.setFont("helvetica", destaque ? "bold" : "normal");
    this.cor(destaque ? VERDE : TINTA);
    this.doc.text(valor, LARGURA - M, this.y, { align: "right" });
    this.y += 4.5;
  }

  paragrafo(texto: string, tamanho = 8, cor = CINZA, largura = UTIL) {
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(tamanho);
    this.cor(cor);
    const linhas = this.doc.splitTextToSize(texto, largura) as string[];
    const alturaLinha = tamanho * 0.45;
    this.garantir(linhas.length * alturaLinha + 1.5);
    this.doc.text(linhas, M, this.y);
    this.y += linhas.length * alturaLinha + 1.5;
  }
}

function rodape(doc: jsPDF) {
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setDrawColor(LINHA[0], LINHA[1], LINHA[2]);
    doc.setLineWidth(0.2);
    doc.line(M, ALTURA - 14, LARGURA - M, ALTURA - 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(CINZA[0], CINZA[1], CINZA[2]);
    doc.text("PARECER DE AVALIAÇÃO IMOBILIÁRIA", M, ALTURA - 9.5, { charSpace: 0.4 });
    if (total > 1) doc.text(`${i} / ${total}`, LARGURA - M, ALTURA - 9.5, { align: "right" });
  }
}

export function gerarLaudoPdf(dados: DadosLaudo): jsPDF {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const p = new Pagina(doc);

  // ── Cabeçalho ───────────────────────────────────────────────
  p.y = TOPO + 2;
  p.rotuloMaiusculo("Método Evolutivo", M, p.y, 6.5, VERDE);
  p.y += 8;
  doc.setFont("times", "normal");
  doc.setFontSize(21);
  p.cor(TINTA);
  doc.text("Parecer de Avaliação Imobiliária", M, p.y);
  p.y += 4.5;
  p.fio(VERDE, 0.5, M, M + 14);
  p.y += 6.5;

  // ── Identificação (foto, quando houver, à direita) ──────────
  const temFoto = Boolean(dados.fotoBase64);
  const FOTO_W = 46;
  const FOTO_H = 31;
  const larguraIdent = temFoto ? UTIL - FOTO_W - 8 : UTIL;
  const colB = M + larguraIdent / 2 + 3;
  const wCol = larguraIdent / 2 - 5;
  const topoIdent = p.y;
  const campo = (rotulo: string, valor: string, x: number, y: number, largura: number) => {
    p.rotuloMaiusculo(rotulo, x, y, 5.8);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    p.cor(TINTA);
    const linhas = doc.splitTextToSize(valor, largura) as string[];
    doc.text(linhas.slice(0, 2), x, y + 4);
    return Math.min(linhas.length, 2);
  };
  const l1 = campo("Data da avaliação", dados.dataHoraRevisao ? `${dados.dataAvaliacao} (revisada em ${dados.dataHoraRevisao.slice(0, 10)})` : dados.dataAvaliacao, M, p.y, wCol);
  const l2 = campo("Município", dados.cidadeNome, colB, p.y, wCol);
  p.y += 8.6 + (Math.max(l1, l2) - 1) * 3.8;
  const l3 = campo("Proprietário", dados.proprietarioNome ?? "—", M, p.y, wCol);
  const l4 = campo("Protocolo ITCD", dados.protocolo ?? "—", colB, p.y, wCol);
  p.y += 8.6 + (Math.max(l3, l4) - 1) * 3.8;
  const l5 = campo("Endereço", dados.endereco ?? "—", M, p.y, larguraIdent);
  p.y += 8.6 + (l5 - 1) * 3.8;

  if (dados.fotoBase64) {
    const x = LARGURA - M - FOTO_W;
    try {
      doc.addImage(dados.fotoBase64, "JPEG", x, topoIdent - 1, FOTO_W, FOTO_H, undefined, "FAST");
      doc.setDrawColor(LINHA[0], LINHA[1], LINHA[2]);
      doc.setLineWidth(0.2);
      doc.rect(x, topoIdent - 1, FOTO_W, FOTO_H);
    } catch {
      // formato de imagem não suportado — segue sem a foto no PDF
    }
    p.y = Math.max(p.y, topoIdent - 1 + FOTO_H + 2);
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
    if (dados.iptu?.semIptu) {
      p.linha("IPTU", "Avaliação realizada sem IPTU");
    }
  }

  // ── 2. Construção ───────────────────────────────────────────
  if (dados.construcao) {
    const estado = dados.construcao.estado_conservacao;
    p.secao("02", "Construção");
    p.linha("Área construída", `${dados.construcao.area_m2.toLocaleString("pt-BR")} m²`);
    p.linha("Padrão construtivo", dados.construcao.padraoNome);
    p.linha("Valor de reprodução (bruto)", moeda(dados.resultado.valor_construcao_bruto));
    p.paragrafo(`Fonte do custo de reprodução: ${referenciaCubSalva(dados.construcao.padraoNome, dados.construcao.area_m2, dados.resultado)}`, 7, CINZA);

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
    p.secao("03", "Fundamentação da depreciação");
    if (ehEstadoSimples(estado)) {
      p.paragrafo(
        "A depreciação considera apenas o estado de conservação. Cada estado corresponde a uma faixa da " +
          "tabela de Ross-Heidecke; o fator é a média simples dos fatores das letras da faixa, nas idades de " +
          "0% a 50% da vida útil (primeira metade da vida útil do imóvel).",
        7.5,
        CINZA
      );
      p.y += 1;
      tabelaFaixas(p, estado);
      p.y += 3.5;
      p.paragrafo(
        `Estado adotado: ${ROTULO_ESTADO_SIMPLES[estado]}, fator ${fator(FATOR_ESTADO_SIMPLES[estado])}. ` +
          `Justificativa: ${JUSTIFICATIVA_ESTADO_SIMPLES[estado]}`,
        7.5,
        TINTA
      );
    } else {
      p.paragrafo(
        "A depreciação da construção foi obtida pela tabela de Ross-Heidecke, cruzando a idade do " +
          "imóvel, em percentual da vida útil do tipo de construção, com o seu estado de conservação.",
        7.5,
        CINZA
      );
    }
  }

  // ── Valor total (à esquerda) e assinatura (à direita) ───────
  p.garantir(40);
  p.y += 5;
  const alturaCaixa = 19;
  const larguraCaixa = UTIL * 0.58;
  doc.setFillColor(FUNDO[0], FUNDO[1], FUNDO[2]);
  doc.rect(M, p.y, larguraCaixa, alturaCaixa, "F");
  doc.setFillColor(VERDE[0], VERDE[1], VERDE[2]);
  doc.rect(M, p.y, 0.9, alturaCaixa, "F");
  p.rotuloMaiusculo("Valor total estimado do imóvel", M + 6, p.y + 6.8, 6.2, VERDE);
  doc.setFont("times", "normal");
  doc.setFontSize(18);
  p.cor(TINTA);
  doc.text(moeda(dados.resultado.valor_total), M + 6, p.y + 14.8);

  const xAss = M + larguraCaixa + 12;
  const wAss = LARGURA - M - xAss;
  const yTopo = p.y + 4.5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.6);
  p.cor(CINZA);
  doc.text("EMITIDO POR", xAss, yTopo);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.6);
  p.cor(TINTA);
  const nomeLinhas = doc.splitTextToSize(dados.avaliadorNome, wAss) as string[];
  doc.text(nomeLinhas, xAss, yTopo + 4.2);
  let yAss = yTopo + 4.2 + nomeLinhas.length * 3.5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.2);
  p.cor(CINZA);
  doc.text(dados.avaliadorMasp ? `MASP ${dados.avaliadorMasp} · Avaliador responsável` : "Avaliador responsável", xAss, yAss);
  yAss += 3.6;
  doc.setFontSize(6.4);
  const obs = doc.splitTextToSize("Acesso ao APP com login e senha intransferíveis", wAss) as string[];
  doc.text(obs, xAss, yAss);
  if (dados.dataHoraAvaliacao) {
    yAss += obs.length * 2.9;
    doc.text(`Data e hora da avaliação: ${dados.dataHoraAvaliacao}`, xAss, yAss);
    if (dados.dataHoraRevisao) {
      yAss += 2.9;
      doc.text(`Revisada em: ${dados.dataHoraRevisao}`, xAss, yAss);
    }
  }
  doc.setDrawColor(VERDE[0], VERDE[1], VERDE[2]);
  doc.setLineWidth(0.6);
  doc.line(xAss - 3, p.y, xAss - 3, Math.max(p.y + alturaCaixa, yAss + 1));

  // nome longo ou data de revisão podem passar da altura da caixa
  p.y = Math.max(p.y + alturaCaixa, yAss + 1) + 5;

  p.paragrafo(
    "Avaliação elaborada pelo Método Evolutivo: valor do terreno obtido por comparação a valores-padrão " +
      "de mercado da região" +
      (dados.construcao
        ? " e valor da construção obtido pelo Custo Unitário Básico (CUB/m²) indicado na seção 02, depreciado conforme o estado de conservação" +
          (ehEstadoSimples(dados.construcao.estado_conservacao)
            ? ", com fatores derivados da tabela de Ross-Heidecke."
            : ", pela tabela de Ross-Heidecke.")
        : "; não há construção avaliada.") +
      (dados.resultado.iptu_valor_terreno != null || dados.resultado.iptu_valor_construcao != null
        ? " Foi apresentado o IPTU do imóvel: para o terreno e para a construção, separadamente, adotou-se o maior valor entre a avaliação e o valor venal constante no IPTU" +
          (dados.iptu?.anexado ? ", cuja cópia está anexada ao processo." : ".")
        : dados.iptu?.semIptu
          ? " A presente avaliação foi realizada SEM IPTU, por opção expressa do analista, por não haver IPTU a apresentar do imóvel; os valores são exclusivamente os da avaliação."
          : ""),
    6.6,
    CINZA
  );

  rodape(doc);
  return doc;
}

/** Mini-tabela horizontal com as 5 faixas; a usada fica em destaque. */
function tabelaFaixas(p: Pagina, usado: keyof typeof FATOR_ESTADO_SIMPLES) {
  const { doc } = p;
  const colW = UTIL / ORDEM_ESTADOS_SIMPLES.length;
  p.garantir(20);
  const topo = p.y;

  ORDEM_ESTADOS_SIMPLES.forEach((e, i) => {
    const x = M + i * colW;
    const atual = e === usado;
    if (atual) {
      doc.setFillColor(FUNDO[0], FUNDO[1], FUNDO[2]);
      doc.rect(x, topo - 3.6, colW, 17.6, "F");
    }
    const cx = x + colW / 2;
    // rótulo do estado
    doc.setFont("helvetica", "normal");
    doc.setFontSize(5.8);
    p.cor(atual ? VERDE : CINZA);
    doc.text(ROTULO_ESTADO_SIMPLES[e].toUpperCase(), cx, topo, { align: "center", charSpace: 0.3 });
    // letras
    doc.setFontSize(8);
    p.cor(atual ? VERDE : TINTA);
    doc.text(LETRAS_ESTADO_SIMPLES[e], cx, topo + 5, { align: "center" });
    // fator
    doc.setFont(atual ? "helvetica" : "helvetica", atual ? "bold" : "normal");
    doc.setFontSize(10);
    doc.text(fator(FATOR_ESTADO_SIMPLES[e]), cx, topo + 10.5, { align: "center" });
  });

  p.y = topo + 14;
  p.fio(LINHA, 0.2);
}

function rotuloTerreno(s: string) {
  const mapa: Record<string, string> = {
    central: "Central",
    perimetral: "Perimetral",
    periferica: "Periférica",
    condominio_alto: "Condomínio — alto",
    condominio_medio: "Condomínio — médio",
    escarpas_maximo: "Escarpas do Lago — máximo",
    escarpas_medio: "Escarpas do Lago — médio",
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
