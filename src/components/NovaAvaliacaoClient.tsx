"use client";

import { reduzirImagem, caminhoDaFoto, LIMITE_IPTU_MB } from "@/lib/arquivos";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { calcularAvaliacaoUrbana } from "@/lib/avaliacao/calculo";
import { ehCondominio, ehEscarpas } from "@/lib/avaliacao/tipos";
import { ehEstadoSimples } from "@/lib/avaliacao/depreciacao-simples";
import { CampoNumero } from "@/components/CampoNumero";
import type {
  CategoriaTerreno,
  Cidade,
  EstadoSimples,
  FatorRossHeidecke,
  PadraoConstrutivo,
  PadraoTerreno,
  ParametroTerreno,
  TipoConstrucao,
} from "@/lib/avaliacao/tipos";

const ESTADOS: { codigo: EstadoSimples; label: string }[] = [
  { codigo: "NOVO", label: "Novo (sem depreciação)" },
  { codigo: "BOM", label: "Bom" },
  { codigo: "REGULAR", label: "Regular" },
  { codigo: "REPAROS", label: "Precisa de reparos" },
  { codigo: "SEM_VALOR", label: "Sem valor (só vale o terreno)" },
];

const CATEGORIAS: { valor: CategoriaTerreno; label: string }[] = [
  { valor: "central", label: "Área central" },
  { valor: "perimetral", label: "Área perimetral" },
  { valor: "periferica", label: "Área periférica" },
];

const PADROES_CONDOMINIO: { valor: CategoriaTerreno; label: string }[] = [
  { valor: "condominio_alto", label: "Alto" },
  { valor: "condominio_medio", label: "Médio" },
];

const PADROES_ESCARPAS: { valor: CategoriaTerreno; label: string }[] = [
  { valor: "escarpas_maximo", label: "Escarpas do Lago — Máximo" },
  { valor: "escarpas_medio", label: "Escarpas do Lago — Médio" },
];

const PADROES_TERRENO: { valor: PadraoTerreno; label: string }[] = [
  { valor: "maxima", label: "Máxima" },
  { valor: "media", label: "Média" },
  { valor: "minima", label: "Mínima" },
];

const moeda = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

interface Props {
  cidades: Cidade[];
  parametrosTerreno: ParametroTerreno[];
  padroesConstrutivos: PadraoConstrutivo[];
  tiposConstrucao: TipoConstrucao[];
  fatoresRossHeidecke: FatorRossHeidecke[];
  /** Avaliação já salva: o formulário abre preenchido e "Salvar" atualiza em vez de criar. */
  avaliacaoExistente?: any;
  /** Usa a avaliação existente só como modelo: "Salvar" cria uma avaliação nova. */
  duplicando?: boolean;
}

export function NovaAvaliacaoClient({
  cidades,
  parametrosTerreno,
  padroesConstrutivos,
  tiposConstrucao,
  fatoresRossHeidecke,
  avaliacaoExistente,
  duplicando = false,
}: Props) {
  const router = useRouter();
  const ex = avaliacaoExistente;
  const exDados = ex?.dados ?? {};
  const exIptu = exDados.iptu ?? {};
  const num = (v: unknown) => (v === undefined || v === null ? "" : String(v));
  const [tipo, setTipo] = useState<"urbano" | "rural">(ex?.tipo ?? "urbano");
  const [protocolo, setProtocolo] = useState(ex?.protocolo ?? "");
  const [proprietarioNome, setProprietarioNome] = useState(ex?.proprietario_nome ?? "");
  const [cidadeId, setCidadeId] = useState(ex?.cidade_id ?? cidades[0]?.id ?? "");
  const [endereco, setEndereco] = useState(ex?.endereco ?? "");
  const [foto, setFoto] = useState<File | null>(null);
  const [iptuTerreno, setIptuTerreno] = useState(num(exIptu.valor_venal_terreno));
  const [iptuConstrucao, setIptuConstrucao] = useState(num(exIptu.valor_venal_construcao));
  const [anexoIptu, setAnexoIptu] = useState<File | null>(null);
  const [semIptu, setSemIptu] = useState(Boolean(exIptu.sem_iptu));

  const [areaTerreno, setAreaTerreno] = useState(num(exDados.terreno?.area_m2));
  const [categoria, setCategoria] = useState<CategoriaTerreno>(exDados.terreno?.categoria ?? "central");
  const [padraoTerreno, setPadraoTerreno] = useState<PadraoTerreno>(exDados.terreno?.padrao ?? "media");

  const estadoSalvo: string | undefined = exDados.construcao?.estado_conservacao;
  const estadoAntigo = estadoSalvo && !ehEstadoSimples(estadoSalvo) ? estadoSalvo : null;
  const [temConstrucao, setTemConstrucao] = useState(ex ? Boolean(exDados.construcao) : true);
  const [areaConstrucao, setAreaConstrucao] = useState(num(exDados.construcao?.area_m2));
  const [padraoConstrutivoId, setPadraoConstrutivoId] = useState(exDados.construcao?.padrao_construtivo_id ?? padroesConstrutivos[0]?.id ?? "");
  const [estadoConservacao, setEstadoConservacao] = useState<EstadoSimples | "">(
    // Avaliação antiga (letra A–I, com idade): o avaliador precisa escolher o estado no modelo atual.
    estadoAntigo ? "" : exDados.construcao?.estado_conservacao ?? "BOM"
  );

  const [observacoesRural, setObservacoesRural] = useState("");
  const [areaRural, setAreaRural] = useState("");

  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const cidade = cidades.find((c) => c.id === cidadeId);
  const emCapitolio = cidade?.nome === "Capitólio";

  function montarIptu(anexo?: { path: string; nome: string }) {
    if (semIptu) return { sem_iptu: true };
    const t = Number(iptuTerreno.replace(",", "."));
    const c = Number(iptuConstrucao.replace(",", "."));
    const iptu = {
      ...(iptuTerreno && t > 0 ? { valor_venal_terreno: t } : {}),
      ...(temConstrucao && iptuConstrucao && c > 0 ? { valor_venal_construcao: c } : {}),
      ...(anexo ? { anexo_path: anexo.path, anexo_nome: anexo.nome } : {}),
    };
    return Object.keys(iptu).length ? iptu : undefined;
  }

  const resultado = useMemo(() => {
    if (tipo !== "urbano" || !cidade || !(Number(areaTerreno) > 0)) return null;
    if (temConstrucao && (!(Number(areaConstrucao) > 0) || !estadoConservacao)) return null;
    try {
      return calcularAvaliacaoUrbana({
        dados: {
          terreno: { area_m2: Number(areaTerreno), categoria, padrao: padraoTerreno },
          construcao: temConstrucao && estadoConservacao
            ? {
                area_m2: Number(areaConstrucao || 0),
                padrao_construtivo_id: padraoConstrutivoId,
                estado_conservacao: estadoConservacao,
              }
            : null,
          iptu: montarIptu(),
        },
        cidade,
        parametrosTerreno,
        padroesConstrutivos,
        tiposConstrucao,
        fatoresRossHeidecke,
      });
    } catch {
      return null;
    }
  }, [
    tipo,
    cidade,
    areaTerreno,
    categoria,
    padraoTerreno,
    temConstrucao,
    areaConstrucao,
    padraoConstrutivoId,
    estadoConservacao,
    iptuTerreno,
    iptuConstrucao,
    semIptu,
    parametrosTerreno,
    padroesConstrutivos,
    tiposConstrucao,
    fatoresRossHeidecke,
  ]);

  async function salvar() {
    setErro(null);
    if (tipo === "urbano") {
      if (!(Number(areaTerreno) > 0)) {
        setErro("Informe a área do terreno, maior que zero.");
        return;
      }
      if (temConstrucao && !(Number(areaConstrucao) > 0)) {
        setErro('Informe a área construída, maior que zero. Se não há construção, desmarque "Imóvel possui benfeitoria".');
        return;
      }
      if (temConstrucao && !estadoConservacao) {
        setErro("Escolha o estado de conservação da construção.");
        return;
      }
    }
    if (tipo === "urbano" && !semIptu) {
      if (!(Number(iptuTerreno) > 0)) {
        setErro("Informe o valor venal do terreno constante no IPTU.");
        return;
      }
      if (temConstrucao && !(Number(iptuConstrucao) > 0)) {
        setErro("Informe o valor venal da construção constante no IPTU.");
        return;
      }
    }
    // Nunca grava avaliação sem valor por cima de uma que já tinha laudo.
    if (tipo === "urbano" && !resultado) {
      setErro("Não foi possível calcular o valor. Confira os dados e recarregue a página; nada foi salvo.");
      return;
    }
    setSalvando(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setSalvando(false);
      return;
    }

    let fotoUrl: string | null = ex?.foto_url ?? null;
    if (foto) {
      const fotoReduzida = await reduzirImagem(foto);
      const extensao = fotoReduzida.name.split(".").pop();
      const caminho = `${user.id}/${crypto.randomUUID()}.${extensao}`;
      const { error: erroUpload } = await supabase.storage
        .from("fotos-imoveis")
        .upload(caminho, fotoReduzida, { contentType: fotoReduzida.type });

      if (erroUpload) {
        setSalvando(false);
        setErro("Não foi possível enviar a foto. Tente novamente.");
        return;
      }

      const { data: urlPublica } = supabase.storage.from("fotos-imoveis").getPublicUrl(caminho);
      fotoUrl = urlPublica.publicUrl;
    }

    let anexo: { path: string; nome: string } | undefined =
      exIptu.anexo_path ? { path: exIptu.anexo_path, nome: exIptu.anexo_nome ?? "IPTU" } : undefined;
    if (anexoIptu && tipo === "urbano" && !semIptu) {
      const iptuReduzido = await reduzirImagem(anexoIptu);
      if (iptuReduzido.size > LIMITE_IPTU_MB * 1024 * 1024) {
        setSalvando(false);
        setErro(`O arquivo do IPTU passa de ${LIMITE_IPTU_MB} MB. Envie um arquivo menor (por exemplo, só a página com os valores venais).`);
        return;
      }
      const extensao = iptuReduzido.name.split(".").pop();
      const caminho = `${user.id}/${crypto.randomUUID()}.${extensao}`;
      const { error: erroAnexo } = await supabase.storage
        .from("iptu-anexos")
        .upload(caminho, iptuReduzido, { contentType: iptuReduzido.type || undefined });
      if (erroAnexo) {
        setSalvando(false);
        setErro("Não foi possível enviar o arquivo do IPTU. Tente novamente.");
        return;
      }
      anexo = { path: caminho, nome: anexoIptu.name };
    }

    const dados =
      tipo === "urbano"
        ? {
            terreno: { area_m2: Number(areaTerreno), categoria, padrao: padraoTerreno },
            construcao: temConstrucao
              ? {
                  area_m2: Number(areaConstrucao || 0),
                  padrao_construtivo_id: padraoConstrutivoId,
                  estado_conservacao: estadoConservacao,
                }
              : null,
            iptu: montarIptu(anexo),
          }
        : { area_m2: Number(areaRural || 0), observacoes: observacoesRural };

    const campos = {
        cidade_id: cidadeId || null,
        tipo,
        protocolo: protocolo || null,
        proprietario_nome: proprietarioNome || null,
        endereco: endereco || null,
        foto_url: fotoUrl,
        status: tipo === "urbano" && resultado ? "concluida" : "rascunho",
        dados,
        resultado: resultado ?? {},
    };

    const { data, error } = ex && !duplicando
      ? await supabase
          .from("avaliacoes")
          .update({ ...campos, updated_at: new Date().toISOString() })
          .eq("id", ex.id)
          .select("id")
          .single()
      : await supabase
          .from("avaliacoes")
          .insert({ avaliador_id: user.id, ...campos })
          .select("id")
          .single();

    setSalvando(false);

    if (error || !data) {
      setErro("Não foi possível salvar a avaliação.");
      return;
    }

    // Ao editar, apaga os arquivos substituídos para não ocupar espaço à toa.
    if (ex && !duplicando) {
      const fotoAntiga = caminhoDaFoto(ex.foto_url);
      if (fotoAntiga && ex.foto_url !== fotoUrl) {
        await supabase.storage.from("fotos-imoveis").remove([fotoAntiga]);
      }
      const iptuAntigo: string | undefined = exIptu.anexo_path;
      const iptuNovo = (dados as any)?.iptu?.anexo_path;
      if (iptuAntigo && iptuAntigo !== iptuNovo) {
        await supabase.storage.from("iptu-anexos").remove([iptuAntigo]);
      }
    }

    router.push(`/avaliacoes/${data.id}`);
    router.refresh();
  }

  const abas = (
        <div className="mb-5 grid grid-cols-2 gap-2 rounded-lg bg-ink/5 p-1">
          <button
            onClick={() => setTipo("urbano")}
            className={`rounded-md py-2 text-sm font-medium transition-colors ${
              tipo === "urbano" ? "bg-white shadow-sm" : "text-ink/50"
            }`}
          >
            Imóvel urbano
          </button>
          <button
            onClick={() => setTipo("rural")}
            className={`rounded-md py-2 text-sm font-medium transition-colors ${
              tipo === "rural" ? "bg-white shadow-sm" : "text-ink/50"
            }`}
          >
            Imóvel rural
          </button>
        </div>
  );

  if (tipo === "rural") {
    return (
      <div className="flex flex-col gap-8">
        <div className="card p-6">
          {abas}
          <div className="flex justify-center py-8">
            <a
              href="https://app.powerbi.com/groups/me/reports/2a2a8088-567b-4344-b697-4b2df36c7e74/fce7867c999220abb2a7?ctid=4c86fd71-d016-4231-a160-57311d68b951&experience=power-bi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 rounded-xl border border-ink/10 bg-white px-10 py-8 shadow-sm transition hover:shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-12 w-12 text-field">
                <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-lg font-semibold tracking-wide">GEOITCD</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="card p-6">
        {abas}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Protocolo ITCD</label>
            <input
              value={protocolo}
              onChange={(e) => setProtocolo(e.target.value)}
              placeholder="Nº do protocolo"
              className="input"
            />
          </div>
          <div>
            <label className="label">Proprietário / solicitante</label>
            <input
              value={proprietarioNome}
              onChange={(e) => setProprietarioNome(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="label">Município</label>
            <select value={cidadeId} onChange={(e) => {
                setCidadeId(e.target.value);
                const nome = cidades.find((c) => c.id === e.target.value)?.nome;
                if (nome !== "Capitólio" && ehEscarpas(categoria)) setCategoria("condominio_alto");
              }} className="input">
              {cidades.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Endereço</label>
            <input value={endereco} onChange={(e) => setEndereco(e.target.value)} className="input" />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Foto do imóvel (opcional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFoto(e.target.files?.[0] ?? null)}
              className="input file:mr-3 file:rounded-md file:border-0 file:bg-ink/5 file:px-3 file:py-1.5 file:text-sm file:font-medium"
            />
            {ex?.foto_url && (
              <p className="mt-1 text-xs text-ink/50">
                Já existe uma foto salva. Ela é mantida, a menos que você escolha outra.
              </p>
            )}
          </div>
        </div>
      </div>

      {tipo === "urbano" ? (
        <>
          <div className="card p-6">
            <h2 className="mb-4 text-lg">Terreno</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="label">Área do terreno (m²)</label>
                <CampoNumero valor={areaTerreno} aoMudar={setAreaTerreno} />
              </div>
              <div>
                <label className="label">Categoria</label>
                <select
                  value={ehCondominio(categoria) ? "condominio" : categoria}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "condominio") {
                      setCategoria(emCapitolio ? "escarpas_maximo" : "condominio_alto");
                      setPadraoTerreno("media");
                    } else {
                      setCategoria(v as CategoriaTerreno);
                    }
                  }}
                  className="input"
                >
                  {CATEGORIAS.map((c) => (
                    <option key={c.valor} value={c.valor}>
                      {c.label}
                    </option>
                  ))}
                  <option value="condominio">Condomínio</option>
                </select>
              </div>
              <div>
                <label className="label">Padrão</label>
                {ehCondominio(categoria) ? (
                  <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value as CategoriaTerreno)}
                    className="input"
                  >
                    {(emCapitolio
                      ? [...PADROES_ESCARPAS, ...PADROES_CONDOMINIO.map((p) => ({ ...p, label: `Outro condomínio — ${p.label}` }))]
                      : PADROES_CONDOMINIO
                    ).map((p) => (
                      <option key={p.valor} value={p.valor}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <select
                    value={padraoTerreno}
                    onChange={(e) => setPadraoTerreno(e.target.value as PadraoTerreno)}
                    className="input"
                  >
                    {PADROES_TERRENO.map((p) => (
                      <option key={p.valor} value={p.valor}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg">Construção</h2>
              <label className="flex items-center gap-2 text-sm text-ink/60">
                <input
                  type="checkbox"
                  checked={temConstrucao}
                  onChange={(e) => setTemConstrucao(e.target.checked)}
                />
                Imóvel possui benfeitoria
              </label>
            </div>

            {temConstrucao && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Área construída (m²)</label>
                  <CampoNumero valor={areaConstrucao} aoMudar={setAreaConstrucao} />
                </div>
                <div>
                  <label className="label">Padrão construtivo</label>
                  <select
                    value={padraoConstrutivoId}
                    onChange={(e) => setPadraoConstrutivoId(e.target.value)}
                    className="input"
                  >
                    {padroesConstrutivos.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nome} ({moeda(p.valor_m2)}/m²)
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Estado de conservação</label>
                  <select
                    value={estadoConservacao}
                    onChange={(e) => setEstadoConservacao(e.target.value as EstadoSimples)}
                    className="input"
                  >
                    {!estadoConservacao && <option value="">Escolha o estado…</option>}
                    {ESTADOS.map((e) => (
                      <option key={e.codigo} value={e.codigo}>
                        {e.label}
                      </option>
                    ))}
                  </select>
                  {estadoAntigo && (
                    <p className="mt-1 text-xs text-terra">
                      Avaliação do modelo antigo (idade {exDados.construcao?.idade_anos ?? "—"} anos, letra {estadoAntigo}).
                      Escolha o estado no modelo atual: o valor será recalculado, sem a idade.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="card p-6">
            <h2 className="mb-1 text-lg">IPTU do contribuinte (preenchimento obrigatório)</h2>
            <p className="mb-4 text-sm text-ink/60">
              Copie do carnê os valores venais (obrigatório); o anexo do arquivo é complementar. Se a nossa avaliação ficar abaixo do IPTU, vale o
              IPTU; se ficar acima, vale a nossa. A regra vale separadamente para o terreno e para
              a construção.
            </p>
            <label className="mb-4 flex items-start gap-2 rounded-lg bg-ink/5 p-3 text-sm">
              <input
                type="checkbox"
                checked={semIptu}
                onChange={(e) => setSemIptu(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                <strong>Avaliar sem IPTU</strong> — o imóvel não possui IPTU a apresentar. Esta
                opção ficará expressa no parecer.
              </span>
            </label>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Valor venal do terreno (R$) *</label>
                <CampoNumero moeda disabled={semIptu} valor={iptuTerreno} aoMudar={setIptuTerreno} />
              </div>
              <div>
                <label className="label">Valor venal da construção (R$) *</label>
                <CampoNumero moeda disabled={!temConstrucao || semIptu} valor={iptuConstrucao} aoMudar={setIptuConstrucao} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Anexar o IPTU (PDF ou imagem, opcional)</label>
                <input
                  type="file"
                  accept="application/pdf,image/*"
                  disabled={semIptu}
                  onChange={(e) => {
                    const arq = e.target.files?.[0] ?? null;
                    if (arq && arq.type === "application/pdf" && arq.size > LIMITE_IPTU_MB * 1024 * 1024) {
                      alert(`O PDF passa de ${LIMITE_IPTU_MB} MB. Envie um arquivo menor (por exemplo, só a página com os valores venais).`);
                      e.target.value = "";
                      setAnexoIptu(null);
                      return;
                    }
                    setAnexoIptu(arq);
                  }}
                  className="input"
                />
                <p className="mt-1 text-xs text-ink/50">
                  Até {LIMITE_IPTU_MB} MB. Fotos são reduzidas automaticamente.
                </p>
              </div>
            </div>
          </div>

          {resultado && (
            <div className="card border-field/20 bg-field/5 p-6">
              <p className="eyebrow mb-2">Prévia do cálculo</p>
              <div className="grid grid-cols-2 gap-y-1 text-sm text-ink/70 sm:grid-cols-4">
                <p>Terreno {resultado.origem_terreno === "iptu" ? "(IPTU)" : "(avaliação)"}</p>
                <p className="font-medium text-ink">
                  {moeda(resultado.valor_terreno_adotado ?? resultado.valor_terreno)}
                </p>
                <p>Construção {resultado.origem_construcao === "iptu" ? "(IPTU)" : "(avaliação)"}</p>
                <p className="font-medium text-ink">
                  {moeda(resultado.valor_construcao_adotada ?? resultado.valor_construcao_depreciado)}
                </p>
              </div>
              <p className="mt-4 text-2xl font-medium text-field">{moeda(resultado.valor_total)}</p>
            </div>
          )}
        </>
      ) : (
        <div className="card p-6">
          <p className="mb-4 text-sm text-ink/60">
            Módulo de cálculo para imóveis rurais ainda não implementado. Cadastre os dados básicos
            abaixo — a avaliação fica salva como rascunho.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Área (hectares)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={areaRural}
                onChange={(e) => setAreaRural(e.target.value)}
                className="input"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Observações</label>
              <textarea
                value={observacoesRural}
                onChange={(e) => setObservacoesRural(e.target.value)}
                className="input"
                rows={4}
              />
            </div>
          </div>
        </div>
      )}

      {erro && <p className="text-sm text-red-700">{erro}</p>}

      <div className="flex justify-end">
        <button onClick={salvar} disabled={salvando} className="btn-primary">
          {salvando ? "Salvando..." : ex && !duplicando ? "Salvar alterações" : "Salvar avaliação"}
        </button>
      </div>
    </div>
  );
}
