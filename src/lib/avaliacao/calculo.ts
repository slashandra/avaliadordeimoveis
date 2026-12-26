import type {
  Cidade,
  DadosAvaliacaoUrbana,
  EstadoConservacao,
  FatorRossHeidecke,
  OrigemValor,
  PadraoConstrutivo,
  ParametroTerreno,
  ResultadoAvaliacaoUrbana,
  TipoConstrucao,
} from "./tipos";
import { ehEscarpas } from "./tipos";
import { descricaoFonteCub } from "./cub";
import { FATOR_ESTADO_SIMPLES, ehEstadoSimples } from "./depreciacao-simples";

/**
 * Arredonda a % de vida consumida para o inteiro mais próximo da tabela de
 * Ross-Heidecke (que tem uma linha para cada 1% de 0 a 100).
 */
export function arredondarIdadePercentual(pct: number): number {
  const limitado = Math.max(0, Math.min(100, pct));
  return Math.round(limitado);
}

export function calcularIdadePercentual(idadeAnos: number, vidaUtilAnos: number): number {
  if (vidaUtilAnos <= 0) return 100;
  return (idadeAnos / vidaUtilAnos) * 100;
}

export function buscarFatorRossHeidecke(
  fatores: FatorRossHeidecke[],
  idadePctArredondada: number,
  estado: EstadoConservacao
): number {
  const linha = fatores.find(
    (f) => f.idade_pct === idadePctArredondada && f.estado_conservacao === estado
  );
  if (!linha) {
    throw new Error(
      `Fator de Ross-Heidecke não encontrado para ${idadePctArredondada}% / estado ${estado}`
    );
  }
  return linha.fator;
}

export function buscarValorTerreno(
  parametros: ParametroTerreno[],
  categoria: DadosAvaliacaoUrbana["terreno"]["categoria"],
  padrao: DadosAvaliacaoUrbana["terreno"]["padrao"]
): number {
  const linha = parametros.find((p) => p.categoria === categoria && p.padrao === padrao);
  if (!linha) {
    throw new Error(`Valor de terreno não encontrado para ${categoria}/${padrao}`);
  }
  return linha.valor_m2;
}

interface CalcularAvaliacaoUrbanaParams {
  dados: DadosAvaliacaoUrbana;
  cidade: Cidade;
  parametrosTerreno: ParametroTerreno[];
  padroesConstrutivos: PadraoConstrutivo[];
  tiposConstrucao: TipoConstrucao[];
  fatoresRossHeidecke: FatorRossHeidecke[];
}

/**
 * Método Evolutivo: valor do terreno (área × valor-base × índice da cidade)
 * somado ao valor da construção (área × CUB do padrão) depreciado pela
 * tabela de Ross-Heidecke conforme idade (% da vida útil) e estado de conservação.
 */
export function calcularAvaliacaoUrbana({
  dados,
  cidade,
  parametrosTerreno,
  padroesConstrutivos,
  tiposConstrucao,
  fatoresRossHeidecke,
}: CalcularAvaliacaoUrbanaParams): ResultadoAvaliacaoUrbana {
  const valorM2TerrenoBase = buscarValorTerreno(
    parametrosTerreno,
    dados.terreno.categoria,
    dados.terreno.padrao
  );
  const indice = ehEscarpas(dados.terreno.categoria) ? 1 : cidade.indice;
  const valorTerreno = dados.terreno.area_m2 * valorM2TerrenoBase * indice;

  const iptuTerreno = dados.iptu?.valor_venal_terreno ?? null;
  const iptuConstrucao = dados.iptu?.valor_venal_construcao ?? null;
  const terrenoAdotado = adotarMaior(valorTerreno, iptuTerreno);

  if (!dados.construcao) {
    return {
      iptu_valor_terreno: iptuTerreno,
      iptu_valor_construcao: null,
      valor_terreno_adotado: arred2(terrenoAdotado.valor),
      valor_construcao_adotada: 0,
      origem_terreno: terrenoAdotado.origem,
      origem_construcao: "avaliacao",
      valor_terreno: arred2(valorTerreno),
      valor_m2_terreno_base: valorM2TerrenoBase,
      indice_cidade: indice,
      valor_construcao_bruto: 0,
      idade_pct_calculada: 0,
      idade_pct_arredondada: 0,
      fator_depreciacao: 0,
      valor_construcao_depreciado: 0,
      valor_total: arred2(terrenoAdotado.valor),
    };
  }

  const padraoConstrutivo = padroesConstrutivos.find(
    (p) => p.id === dados.construcao!.padrao_construtivo_id
  );
  if (!padraoConstrutivo) throw new Error("Padrão construtivo não encontrado");

  const valorConstrucaoBruto = dados.construcao.area_m2 * padraoConstrutivo.valor_m2;

  let idadePctCalculada = 0;
  let idadePctArredondada = 0;
  let fatorDepreciacao: number;

  if (ehEstadoSimples(dados.construcao.estado_conservacao)) {
    // Depreciação simplificada: fator fixo por estado de conservação, sem idade.
    fatorDepreciacao = FATOR_ESTADO_SIMPLES[dados.construcao.estado_conservacao];
  } else {
    // Avaliações antigas: Ross-Heidecke por idade (% da vida útil) e letra A–I.
    const tipoConstrucao = tiposConstrucao.find(
      (t) => t.id === dados.construcao!.tipo_construcao_id
    );
    if (!tipoConstrucao) throw new Error("Tipo de construção não encontrado");

    idadePctCalculada = calcularIdadePercentual(
      dados.construcao.idade_anos ?? 0,
      tipoConstrucao.vida_util_anos
    );
    idadePctArredondada = arredondarIdadePercentual(idadePctCalculada);
    fatorDepreciacao = buscarFatorRossHeidecke(
      fatoresRossHeidecke,
      idadePctArredondada,
      dados.construcao.estado_conservacao
    );
  }

  const valorConstrucaoDepreciado = valorConstrucaoBruto * fatorDepreciacao;
  const construcaoAdotada = adotarMaior(valorConstrucaoDepreciado, iptuConstrucao);
  const valorTotal = terrenoAdotado.valor + construcaoAdotada.valor;

  return {
    iptu_valor_terreno: iptuTerreno,
    iptu_valor_construcao: iptuConstrucao,
    valor_terreno_adotado: arred2(terrenoAdotado.valor),
    valor_construcao_adotada: arred2(construcaoAdotada.valor),
    origem_terreno: terrenoAdotado.origem,
    origem_construcao: construcaoAdotada.origem,
    valor_terreno: arred2(valorTerreno),
    valor_m2_terreno_base: valorM2TerrenoBase,
    indice_cidade: indice,
    valor_construcao_bruto: arred2(valorConstrucaoBruto),
    referencia_cub: descricaoFonteCub(padraoConstrutivo.nome),
    idade_pct_calculada: arred2(idadePctCalculada),
    idade_pct_arredondada: idadePctArredondada,
    fator_depreciacao: fatorDepreciacao,
    valor_construcao_depreciado: arred2(valorConstrucaoDepreciado),
    valor_total: arred2(valorTotal),
  };
}

/**
 * Regra do IPTU: se a nossa avaliação ficar abaixo do valor venal do IPTU,
 * vale o IPTU; se ficar acima, vale a nossa. Aplicada separadamente ao
 * terreno e à construção.
 */
export function adotarMaior(
  nossa: number,
  iptu: number | null | undefined
): { valor: number; origem: OrigemValor } {
  if (iptu != null && iptu > nossa) return { valor: iptu, origem: "iptu" };
  return { valor: nossa, origem: "avaliacao" };
}

function arred2(n: number): number {
  return Math.round(n * 100) / 100;
}
