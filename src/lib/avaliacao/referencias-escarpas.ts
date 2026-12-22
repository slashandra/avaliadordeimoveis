/**
 * Anúncios de lotes em Escarpas do Lago (Capitólio/MG), levantados em 22/12/2026. R$/m² = preço pedido ÷ área.
 * Máximo: R$ 1.000/m² ou mais (frente/vista para o lago ou marina). Médio: abaixo de R$ 1.000/m².
 * Ficaram de fora: anúncios vendidos, repetidos, sem rua ou descrição, de outro condomínio, com área
 * divergente entre título e texto e abaixo de R$ 300/m².
 */
import type { ReferenciaTerreno } from "./referencias-terrenos";

type ReferenciaCondominio = ReferenciaTerreno;

export const DATA_LEVANTAMENTO_ESCARPAS = "22/12/2026";

export const REFERENCIAS_ESCARPAS_MAXIMO: ReferenciaCondominio[] = [
  { condominio: "Rua Gondolas — na marina", imobiliaria: "Imobiliária Trade", area_m2: 2900, valor: 4200000, url: "https://www.imobiliariatrade.com.br/imovel/terreno-capitolio-2-900-m/TE0525-MCS" },
  { condominio: "Rua das Âncoras, lote 65 — vista para o lago", imobiliaria: "ReMax Triple (Viva Real)", area_m2: 1500, valor: 1990000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-1500m2-venda-RS1990000-id-2926726638/" },
  { condominio: "Rua Emílio Cícero de Castro, lote 20 — vista para o lago", imobiliaria: "ReMax Triple (Viva Real)", area_m2: 1002, valor: 1260000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-1002m2-venda-RS1260000-id-2915288536/", obs: "O anúncio cita o condomínio Lake View" },
  { condominio: "Rua das Âncoras — de frente para o lago", imobiliaria: "Aliança Imóveis (Viva Real)", area_m2: 1375, valor: 1500000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-1375m2-venda-RS1500000-id-2890308474/", obs: "Fotos meramente ilustrativas, segundo o anúncio" },
];

export const REFERENCIAS_ESCARPAS_MEDIO: ReferenciaCondominio[] = [
  { condominio: "Rua das Bússolas", imobiliaria: "Viva Real", area_m2: 450, valor: 360000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-450m2-venda-RS360000-id-2905726222/" },
  { condominio: "Rua das Canoas", imobiliaria: "Viva Real", area_m2: 900, valor: 441000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-900m2-venda-RS441000-id-2914481737/" },
  { condominio: "Rua dos Iates", imobiliaria: "Viva Real", area_m2: 852, valor: 335000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-852m2-venda-RS335000-id-2914481836/" },
  { condominio: "Rua do Giroscópio", imobiliaria: "Viva Real", area_m2: 600, valor: 330000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-600m2-venda-RS330000-id-2914481345/" },
  { condominio: "Rua das Âncoras", imobiliaria: "Viva Real", area_m2: 554, valor: 351000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-554m2-venda-RS351000-id-2914479462/" },
  { condominio: "Rua das Âncoras", imobiliaria: "Viva Real", area_m2: 663, valor: 378000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-663m2-venda-RS378000-id-2919529348/" },
  { condominio: "Rua das Canoas", imobiliaria: "Viva Real", area_m2: 815, valor: 450000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-815m2-venda-RS450000-id-2914481738/" },
  { condominio: "Rua das Canoas", imobiliaria: "Viva Real", area_m2: 871, valor: 352000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-871m2-venda-RS352000-id-2914481933/" },
  { condominio: "Rua dos Iates", imobiliaria: "Viva Real", area_m2: 953, valor: 350000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-953m2-venda-RS350000-id-2914481344/" },
  { condominio: "Rua do Giroscópio", imobiliaria: "Viva Real", area_m2: 1035, valor: 477000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-1035m2-venda-RS477000-id-2914481835/" },
  { condominio: "Rua das Escunas", imobiliaria: "Viva Real", area_m2: 996, valor: 398000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-996m2-venda-RS398000-id-2926909836/" },
  { condominio: "Rua dos Piratas", imobiliaria: "Viva Real", area_m2: 1099, valor: 470000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-1099m2-venda-RS470000-id-2922943959/" },
  { condominio: "Rua dos Iates", imobiliaria: "Viva Real", area_m2: 590, valor: 342000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-590m2-venda-RS342000-id-2875545075/" },
  { condominio: "Rua do Giroscópio", imobiliaria: "Viva Real", area_m2: 600, valor: 270000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-600m2-venda-RS270000-id-2922942201/" },
  { condominio: "Rua das Âncoras", imobiliaria: "Viva Real", area_m2: 239, valor: 140000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-239m2-venda-RS140000-id-2872956558/" },
  { condominio: "Rua das Esquadras", imobiliaria: "Viva Real", area_m2: 675, valor: 365000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-675m2-venda-RS365000-id-2922944089/" },
  { condominio: "Rua dos Marujos", imobiliaria: "Viva Real", area_m2: 1003, valor: 450000, url: "https://www.vivareal.com.br/imovel/lote-terreno-escarpas-do-lago-bairros-capitolio-1003m2-venda-RS450000-id-2887453185/" },
  { condominio: "Av. A, 315", imobiliaria: "Chaves na Mão", area_m2: 900, valor: 540000, url: "https://www.chavesnamao.com.br/imovel/terreno-a-venda-mg-capitolio-escarpas-do-lago-900m2-RS540000/id-45372638/", obs: "Anúncio atualizado em 06/08/2026" },
  { condominio: "Lote com área de preservação e acesso ao lago", imobiliaria: "Jorge Paiva Imóveis", area_m2: 1775, valor: 1100000, url: "https://www.jorgepaivaimoveis.com.br/imovel/7160" },
  { condominio: "Lote em aclive", imobiliaria: "Casa Ville", area_m2: 480, valor: 450000, url: "https://www.casavilleimob.com.br/imovel/terreno-lote-a-venda-480m2-escarpas-do-lago-capitolio-mg-id-49" },
];
