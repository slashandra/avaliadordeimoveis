# Avaliador de Imóveis — contexto do projeto

App de laudos de avaliação de imóveis urbanos (Método Evolutivo), separado do
`despertar-ppm` — **nunca misturar os dois repositórios ou bancos**.

## Infraestrutura

- **Repo:** github.com/slashandra/avaliadordeimoveis (branch `main`)
- **Deploy:** Vercel, projeto `avaliadordeimoveis` na conta `slashandra-5955`
  (Hobby). Domínio de produção: https://avaliadordeimoveis.vercel.app
  Deploy automático a cada push em `main` (GitHub App do Vercel instalado).
- **Banco:** Supabase, projeto "O Gestor Avaliador"
  - Project ID/ref: `idbrkylgkojkbekamidr` (repare no **L**, não confundir
    com "idbrkyg..." — já rolou engano de digitação nisso)
  - URL: `https://idbrkylgkojkbekamidr.supabase.co`
  - Migrations em `supabase/migrations/` — rodar manualmente no SQL Editor
    do Supabase (colar o conteúdo do arquivo e Run); não há CLI/CI
    automatizando isso ainda.
  - `0001_init.sql`: schema inicial completo + seed das tabelas de
    referência do Método Evolutivo (Passos/MG).
  - `0002_ajustes.sql`: protocolo ITCD, foto do imóvel (+ bucket de storage
    `fotos-imoveis`), e trava as tabelas de parâmetros (RLS só permite
    select pros avaliadores — edição só via SQL editor).

## O que é o app

Avaliadores/corretores/engenheiros fazem login, cadastram uma avaliação de
imóvel urbano com terreno + construção, o app calcula o valor pelo **Método
Evolutivo**: valor do terreno (área × valor-base por categoria/padrão ×
índice da cidade) + valor da construção (CUB/m² × depreciação Ross-Heidecke).
Gera laudo em PDF (uma folha, `src/lib/pdf/laudo.ts`). Tem protocolo de ITCD
e foto opcional do imóvel. Não tem mais tela de "Clientes" (removida por
falta de uso) — proprietário é um campo livre na própria avaliação.

Valores-base do terreno (central/perimetral/periférica × máxima/média/mínima)
vêm da pesquisa de mercado de dez/2026 (migration `0009`, lista com links em
`src/lib/avaliacao/referencias-terrenos.ts`, exibida em Parâmetros → Terreno):
máxima = maior R$/m², média = média simples, mínima = menor R$/m² de cada área.

Rural NÃO é avaliado neste app: é feito pelo GEOITCD (relatório Power BI).
Na tela Nova avaliação, "Imóvel rural" mostra apenas o botão GEOITCD com o
link. Descrição do app: só imóveis urbanos.

Parâmetros de referência (`/parametros`) ficam **visíveis mas travados** —
não editáveis pelo avaliador via app, de propósito, pra manter padrão de
análise igual pra todos.

## Regras de 25/12/2026

- **Números:** todo campo numérico usa `CampoNumero` (lê "1.500,50" no padrão brasileiro). Nunca voltar
  a `type="number"`: "150.000" virava 150.
- **Contas novas nascem bloqueadas** (`avaliadores.aprovado`). O responsável (`admin`) libera em `/avaliadores`.
  O bloqueio de verdade está nas regras do banco (migration `0012`).
- **Fotos privadas** (migration `0013`): `foto_url` guarda o endereço antigo só como identificador; para
  exibir, gerar link temporário (`createSignedUrl`).
- **Fonte do CUB** fica gravada em cada avaliação (`resultado.referencia_cub`). Ao atualizar a tabela no
  banco, atualizar junto `src/lib/avaliacao/cub.ts`.
- **Avaliação antiga (letra A–I):** ao editar, o avaliador precisa escolher o estado do modelo atual.

## Armadilhas já enfrentadas (não repetir)

- Nunca decodificar/transcrever a chave JWT ou o project ref manualmente à
  mão — dá erro de digitação fácil (já aconteceu 2x: "g" vs "l", e chave
  truncada ao copiar do chat). Sempre pegar URL/chaves direto do painel do
  Supabase (Settings → API Keys / General) ou por arquivo de texto puro.
- Variáveis `NEXT_PUBLIC_*` no Vercel precisam ser tipo **Config**, não
  **Secret** (Secret dá erro "cannot use visibility: secret").
- Deploys disparados via API/MCP (`create_git_project` com `deploy:true`)
  já travaram em "Initializing" por muito tempo (fila presa) — quando isso
  acontecer, cancelar os deployments antigos/travados na aba Deployments do
  Vercel e disparar de novo (ou fazer um commit no GitHub, que aciona o
  webhook normal).
- Depois de editar env vars no Vercel, sempre precisa de um **Redeploy**
  manual (ou novo push) — não aplica sozinho nos deployments já prontos.

## Stack

Next.js 14 (App Router) + Supabase (auth/banco/storage) + jsPDF, Tailwind.
Mesma base de código do despertar-ppm, mas projeto/repo/banco totalmente
separados.
