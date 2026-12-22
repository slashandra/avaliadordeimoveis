/**
 * Anúncios de lotes em Escarpas do Lago (Capitólio/MG), levantados em 22/12/2026. R$/m² = preço pedido ÷ área.
 * Máximo: R$ 1.000/m² ou mais (frente/vista para o lago ou marina). Médio: abaixo de R$ 1.000/m².
 * Ficaram de fora: anúncios vendidos, repetidos (mesma área do mesmo lote: vale o anúncio do Viva Real), sem
 * atualização há mais de 1 ano, de outro condomínio, com área divergente e áreas acima de 3.000 m² (gleba).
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
  { condominio: "Terreno", imobiliaria: "Chaves na Mão — My Broker", area_m2: 429, valor: 210000, url: "https://www.chavesnamao.com.br/imovel/terreno-a-venda-mg-capitolio-escarpas-do-lago-429m2-RS210000/id-49246406/" },
  { condominio: "Esquina, vista para o lago", imobiliaria: "Chaves na Mão — particular", area_m2: 985, valor: 450000, url: "https://www.chavesnamao.com.br/imovel/terreno-a-venda-mg-capitolio-escarpas-do-lago-985m2-RS450000/id-42604232/" },
  { condominio: "Perto do Mirante, vista para a represa", imobiliaria: "Chaves na Mão — Martinelli", area_m2: 950, valor: 600000, url: "https://www.chavesnamao.com.br/imovel/terreno-a-venda-mg-capitolio-escarpas-do-lago-950m2-RS600000/id-24141975/" },
  { condominio: "Próximo à Av. Caravelas", imobiliaria: "Chaves na Mão", area_m2: 951, valor: 450000, url: "https://www.chavesnamao.com.br/imovel/terreno-a-venda-mg-capitolio-escarpas-do-lago-951m2-RS450000/id-43090896/" },
  { condominio: "Lote (cód. 558751)", imobiliaria: "Netimóveis", area_m2: 900, valor: 297000, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558751" },
  { condominio: "Lote (cód. 558757)", imobiliaria: "Netimóveis", area_m2: 938, valor: 440860, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558757" },
  { condominio: "Lote (cód. 558760)", imobiliaria: "Netimóveis", area_m2: 925, valor: 434750, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558760" },
  { condominio: "Lote (cód. 558762)", imobiliaria: "Netimóveis", area_m2: 671, valor: 335625, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558762" },
  { condominio: "Lote (cód. 558763)", imobiliaria: "Netimóveis", area_m2: 674, valor: 222506, url: "https://www.netimoveis.com/imovel/venda-lote-area-terreno-minas-gerais-capitolio-escarpas-do-lago/558763" },
  { condominio: "Lote (cód. 558767)", imobiliaria: "Netimóveis", area_m2: 946, valor: 293341, url: "https://www.netimoveis.com/imovel/venda-lote-area-terreno-minas-gerais-capitolio-escarpas-do-lago/558767" },
  { condominio: "Lote (cód. 558541)", imobiliaria: "Netimóveis", area_m2: 700, valor: 420000, url: "https://www.netimoveis.com/imovel/venda-lote-area-terreno-minas-gerais-capitolio-escarpas-do-lago/558541" },
  { condominio: "Lote (cód. 558540)", imobiliaria: "Netimóveis", area_m2: 585, valor: 292900, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558540" },
  { condominio: "Lote (cód. 558563)", imobiliaria: "Netimóveis", area_m2: 1000, valor: 350000, url: "https://www.netimoveis.com/imovel/venda-lote-area-terreno-minas-gerais-capitolio-escarpas-do-lago/558563" },
  { condominio: "Lote (cód. 558565)", imobiliaria: "Netimóveis", area_m2: 1050, valor: 399285, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558565" },
  { condominio: "Lote (cód. 558570)", imobiliaria: "Netimóveis", area_m2: 882, valor: 247055, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558570" },
  { condominio: "Lote (cód. 558837)", imobiliaria: "Netimóveis", area_m2: 1020, valor: 612000, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558837" },
  { condominio: "Lote (cód. 558742)", imobiliaria: "Netimóveis", area_m2: 603, valor: 199000, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558742" },
  { condominio: "Lote (cód. 558749)", imobiliaria: "Netimóveis", area_m2: 900, valor: 396000, url: "https://www.netimoveis.com/imovel/venda-lote-area-terreno-minas-gerais-capitolio-escarpas-do-lago/558749" },
  { condominio: "Lote (cód. 558573)", imobiliaria: "Netimóveis", area_m2: 848, valor: 381713, url: "https://www.netimoveis.com/imovel/venda-lote-area-terreno-minas-gerais-capitolio-escarpas-do-lago/558573" },
  { condominio: "Lote (cód. 558580)", imobiliaria: "Netimóveis", area_m2: 908, valor: 395000, url: "https://www.netimoveis.com/imovel/venda-lote-area-terreno-minas-gerais-capitolio-escarpas-do-lago/558580" },
  { condominio: "Lote (cód. 558587)", imobiliaria: "Netimóveis", area_m2: 890, valor: 396273, url: "https://www.netimoveis.com/imovel/venda-lote-em-condominio-minas-gerais-capitolio-escarpas-do-lago/558587" },
];
