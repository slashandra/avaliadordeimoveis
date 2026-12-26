export const HTML_MANUAL = `
<div class="shell">
  <aside class="toc">
    <div class="toc-brand"><span class="dot"></span><span>Avaliador de Imóveis</span></div>
    <h1>Manual&nbsp;do&nbsp;Avaliador</h1>
    <nav id="tocNav">
      <div class="toc-group">Começando</div>
      <a class="toc-link" href="#visao-geral">Visão geral</a>
      <a class="toc-link" href="#conta">Criar conta e entrar</a>
      <div class="toc-group">Telas do app</div>
      <a class="toc-link" href="#avaliacoes">Lista de avaliações</a>
      <a class="toc-link" href="#nova">Nova avaliação</a>
      <a class="toc-link" href="#detalhe">Detalhe e laudo</a>
      <a class="toc-link" href="#parametros">Parâmetros</a>
      <div class="toc-group">Metodologia</div>
      <a class="toc-link" href="#metodo">Método Evolutivo</a>
      <a class="toc-link" href="#terreno-calc">Cálculo do terreno</a>
      <a class="toc-link" href="#construcao-calc">Cálculo da construção</a>
      <a class="toc-link" href="#iptu">IPTU: regra do maior valor</a>
      <a class="toc-link" href="#indices">Índice dos municípios</a>
      <a class="toc-link" href="#fontes">Fontes dos índices</a>
      <div class="toc-group">Ajuda</div>
      <a class="toc-link" href="#faq">Perguntas frequentes</a>
    </nav>
  </aside>

  <main>
    <div class="mobile-toc">
      <select id="mobileNav">
        <option value="#visao-geral">Visão geral</option>
        <option value="#conta">Criar conta e entrar</option>
        <option value="#avaliacoes">Lista de avaliações</option>
        <option value="#nova">Nova avaliação</option>
        <option value="#detalhe">Detalhe e laudo</option>
        <option value="#parametros">Parâmetros</option>
        <option value="#metodo">Método Evolutivo</option>
        <option value="#terreno-calc">Cálculo do terreno</option>
        <option value="#construcao-calc">Cálculo da construção</option>
        <option value="#iptu">IPTU: regra do maior valor</option>
        <option value="#indices">Índice dos municípios</option>
        <option value="#fontes">Fontes dos índices</option>
        <option value="#faq">Perguntas frequentes</option>
      </select>
    </div>

    <section class="hero" id="visao-geral">
      <span class="eyebrow"><span class="dot"></span>Manual do avaliador</span>
      <h1>Como usar o Avaliador de Imóveis</h1>
      <p class="lede">
        Guia passo a passo do sistema de avaliação imobiliária pelo <strong>Método Evolutivo</strong>:
        cada tela explicada, cada campo do formulário, e a matemática por trás do valor final —
        de onde vêm os índices e como eles se combinam no laudo.
      </p>
      <div class="hero-meta">
        <span class="chip">Imóveis urbanos</span>
        <span class="chip">Protocolo ITCD</span>
        <span class="chip">Laudo em PDF</span>
        <span class="chip">Passos/MG e região</span>
      </div>
    </section>

    <section class="block" id="visao-geral-2">
      <div class="block-head">
        <span class="num">00</span>
        <h2>O que o app faz</h2>
        <p>Três passos resumem o fluxo de trabalho, do cadastro ao laudo pronto.</p>
      </div>
      <div class="steps">
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>Você registra os dados do imóvel</h4>
            <p>Protocolo do ITCD, proprietário, endereço, área do terreno, área construída, padrão da construção, idade e estado de conservação — tudo escolhido por você, o avaliador.</p>
          </div>
        </div>
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>O sistema aplica o Método Evolutivo</h4>
            <p>Terreno e construção são calculados separadamente com tabelas de referência fixas (padronizadas para todos os avaliadores) e somados no valor final.</p>
          </div>
        </div>
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>Você baixa o laudo em PDF</h4>
            <p>Documento de uma página, pronto para anexar ao processo, com a memória de cálculo completa e a foto do imóvel (quando enviada).</p>
          </div>
        </div>
      </div>
    </section>

    <section class="block" id="conta">
      <div class="block-head">
        <span class="num">01</span>
        <h2>Criar conta e entrar</h2>
        <p>O acesso é individual — cada avaliador tem seu próprio login e responde pelas avaliações que assina.</p>
      </div>
      <div class="two-col">
        <div class="device">
          <div class="device-bar"><span class="traffic"></span><span class="traffic"></span><span class="traffic"></span><span class="url">avaliadordeimoveis.vercel.app/login</span></div>
          <div class="device-screen">
            <div class="mk-eyebrow">Avaliador de Imóveis</div>
            <div class="mk-h1">Entrar</div>
            <div class="mk-sub">Acesse sua conta de avaliador</div>
            <div class="mk-field"><div class="mk-label">E-mail</div><div class="mk-input muted">avaliador@fazenda.mg.gov.br</div></div>
            <div class="mk-field"><div class="mk-label">Senha</div><div class="mk-input muted">••••••••••</div></div>
            <span class="mk-btn">Entrar</span>
          </div>
        </div>
        <div class="notes">
          <div class="note">
            <div class="label">Primeiro acesso</div>
            <p>Clique em "Criar conta" na tela de login. É pedido seu nome completo, o registro profissional (MASP, opcional) e um e-mail/senha — esse nome e MASP aparecem depois em todo laudo que você emitir. Confirme o link enviado ao seu e-mail e aguarde a liberação do responsável pelo aplicativo.</p>
          </div>
          <div class="note">
            <div class="label">Sessão</div>
            <p>Depois de logado, você continua conectado até clicar em "Sair" no menu do topo. Cada avaliador só enxerga as próprias avaliações.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="block" id="avaliacoes">
      <div class="block-head">
        <span class="num">02</span>
        <h2>Lista de avaliações</h2>
        <p>É a tela inicial depois do login — mostra todas as suas avaliações, concluídas e em rascunho.</p>
      </div>
      <div class="two-col reverse">
        <div class="notes">
          <div class="note">
            <div class="label">Rascunho × concluída</div>
            <p>Uma avaliação urbana com terreno preenchido já é calculada automaticamente e marcada <em>concluída</em>. Avaliações rurais (sem cálculo ainda) ficam como <em>rascunho</em>.</p>
          </div>
          <div class="note">
            <div class="label">Toque para abrir</div>
            <p>Clicar em qualquer linha da lista leva direto ao detalhe daquela avaliação, com o botão de baixar o laudo em PDF.</p>
          </div>
        </div>
        <div class="device">
          <div class="device-bar"><span class="traffic"></span><span class="traffic"></span><span class="traffic"></span><span class="url">avaliadordeimoveis.vercel.app/avaliacoes</span></div>
          <div class="device-screen tight">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
              <div><div class="mk-h1" style="font-size:16px;">Avaliações</div><div class="mk-sub" style="margin-bottom:0;">Laudos em andamento e concluídos</div></div>
              <span class="mk-btn">+ Nova</span>
            </div>
            <div class="mk-card">
              <div class="mk-listrow">
                <div>
                  <span class="mk-name">Maria de Fátima Souza</span> <span class="mk-badge done">Concluída</span>
                  <div class="mk-sub2">Urbano · Passos · Protocolo 2026.0031412-7</div>
                </div>
                <div style="text-align:right"><div class="mk-value">R$ 897.261,43</div><div class="mk-sub2">18/09/2026</div></div>
              </div>
              <div class="mk-listrow">
                <div>
                  <span class="mk-name">José Ribeiro Neto</span> <span class="mk-badge draft">Rascunho</span>
                  <div class="mk-sub2">Rural · Capitólio</div>
                </div>
                <div style="text-align:right"><div class="mk-sub2" style="color:var(--ink-faint)">—</div><div class="mk-sub2">15/09/2026</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="block" id="nova">
      <div class="block-head">
        <span class="num">03</span>
        <h2>Nova avaliação</h2>
        <p>Formulário único, com prévia do valor calculada em tempo real enquanto você preenche.</p>
      </div>
      <div class="two-col">
        <div class="device">
          <div class="device-bar"><span class="traffic"></span><span class="traffic"></span><span class="traffic"></span><span class="url">avaliadordeimoveis.vercel.app/avaliacoes/nova</span></div>
          <div class="device-screen tight">
            <div class="mk-nav">
              <span class="mk-navlink active">Imóvel urbano</span>
              <span class="mk-navlink">Imóvel rural</span>
            </div>
            <div class="mk-row2" style="margin-bottom:10px;">
              <div class="mk-field" style="margin-bottom:0;"><div class="mk-label">Protocolo ITCD</div><div class="mk-input muted">2026.0031412-7</div></div>
              <div class="mk-field" style="margin-bottom:0;"><div class="mk-label">Proprietário</div><div class="mk-input muted">Maria de Fátima Souza</div></div>
            </div>
            <div class="mk-row2" style="margin-bottom:12px;">
              <div class="mk-field" style="margin-bottom:0;"><div class="mk-label">Município</div><div class="mk-input muted">Passos</div></div>
              <div class="mk-field" style="margin-bottom:0;"><div class="mk-label">Endereço</div><div class="mk-input muted">Rua das Acácias, 240</div></div>
            </div>
            <div class="mk-row2" style="margin-bottom:14px;">
              <div class="mk-field" style="margin-bottom:0;"><div class="mk-label">Área do terreno (m²)</div><div class="mk-input muted">150</div></div>
              <div class="mk-field" style="margin-bottom:0;"><div class="mk-label">Categoria / padrão</div><div class="mk-input muted">Central · Máxima</div></div>
            </div>
            <div class="mk-result">
              <div class="mk-label" style="color:var(--field)">Prévia do cálculo</div>
              <div class="big">R$ 897.261,43</div>
            </div>
          </div>
        </div>
        <div>
          <table class="field-table">
            <tr><th>Campo</th><th>Explicação</th></tr>
            <tr><td class="fname">Protocolo ITCD</td><td class="fdesc">Número do protocolo do processo de ITCD ao qual essa avaliação se refere. <span class="tag-opt">opcional</span></td></tr>
            <tr><td class="fname">Proprietário</td><td class="fdesc">Nome de quem solicita ou figura no processo. Campo livre.</td></tr>
            <tr><td class="fname">Foto do imóvel</td><td class="fdesc">Imagem enviada pelo avaliador; aparece no detalhe da avaliação e no laudo em PDF. <span class="tag-opt">opcional</span></td></tr>
            <tr><td class="fname">Categoria do terreno</td><td class="fdesc">Central, perimetral, periférica ou Condomínio (padrão alto ou médio) — define a faixa de valor do m² do terreno. Em Condomínio, o campo Padrão passa a ter as opções Alto e Médio, com um valor único de m² para cada uma.</td></tr>
            <tr><td class="fname">Padrão do terreno</td><td class="fdesc">Máxima, média ou mínima dentro da categoria escolhida.</td></tr>
            <tr><td class="fname">Padrão construtivo</td><td class="fdesc">Popular, baixo, normal, alto (residencial), normal/alto (comercial) ou galpão industrial — define o CUB/m².</td></tr>
            <tr><td class="fname">Estado de conservação</td><td class="fdesc">Novo, bom, regular, precisa de reparos ou sem valor. Cada estado tem um fator de depreciação fixo — ver a seção <a href="#construcao-calc" style="color:var(--field); text-decoration: underline;">Cálculo da construção</a>.</td></tr>
            <tr><td class="fname">IPTU do contribuinte</td><td class="fdesc"><strong>Preenchimento obrigatório</strong>: valor venal do terreno e valor venal da construção (R$), copiados do carnê. O anexo do arquivo (PDF ou imagem) é complementar. Ver a seção <a href="#iptu" style="color:var(--field); text-decoration: underline;">IPTU: regra do maior valor</a>.</td></tr>
            <tr><td class="fname">Avaliar sem IPTU</td><td class="fdesc">Caixa que o analista marca quando o imóvel não possui IPTU. Trava os campos do IPTU e fica <strong>expressa no parecer</strong>.</td></tr>
          </table>
        </div>
      </div>
      <div class="notes" style="margin-top:18px;">
        <div class="note">
          <div class="label">Imóveis rurais: GEOITCD</div>
          <p>A avaliação de imóveis rurais <strong>não é feita neste app</strong>, e sim pelo <strong>GEOITCD</strong>. Basta clicar na aba <strong>Imóvel rural</strong> e depois no ícone <strong>GEOITCD</strong>: você será direcionado automaticamente ao painel, que abre em uma nova aba do navegador.</p>
        </div>
      </div>
    </section>

    <section class="block" id="detalhe">
      <div class="block-head">
        <span class="num">04</span>
        <h2>Detalhe da avaliação e laudo</h2>
        <p>Mostra a memória de cálculo completa e o botão para gerar o PDF emitido com seu nome e MASP.</p>
      </div>
      <div class="two-col reverse">
        <div class="notes">
          <div class="note">
            <div class="label">Laudo em PDF</div>
            <p>O parecer sai em <strong>uma folha só</strong>: dados do imóvel, foto (quando houver), memória de cálculo do terreno e da construção, valores do IPTU e qual prevaleceu, fonte do CUB, a <strong>fundamentação da depreciação</strong> (tabela das faixas com a usada em destaque e a justificativa), valor total e assinatura do avaliador responsável. Se a avaliação for feita sem IPTU, o parecer registra isso de forma expressa.</p>
          </div>
          <div class="note">
            <div class="label">Rastreabilidade</div>
            <p>Toda a fórmula fica visível na tela — valor-base × índice da cidade, fator de depreciação — para conferência antes de baixar o PDF.</p>
          </div>
          <div class="note">
            <div class="label">Editar</div>
            <p>O botão <strong>Editar</strong> reabre o formulário já preenchido. Ao clicar em <strong>Salvar alterações</strong>, o valor é recalculado com os parâmetros atuais e o laudo passa a refletir as mudanças. A data e a hora do cadastro original continuam no laudo, que passa a mostrar também a data da revisão.</p>
          </div>
        </div>
        <div class="device">
          <div class="device-bar"><span class="traffic"></span><span class="traffic"></span><span class="traffic"></span><span class="url">avaliadordeimoveis.vercel.app/avaliacoes/&lt;id&gt;</span></div>
          <div class="device-screen tight">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
              <div><div class="mk-h1" style="font-size:16px;">Maria de Fátima Souza</div><div class="mk-sub" style="margin-bottom:0;">Urbano · Passos · Protocolo 2026.0031412-7</div></div>
              <span class="mk-btn">Baixar laudo</span>
            </div>
            <div class="mk-card" style="margin-bottom:8px;">
              <table class="mk-table">
                <tr><th>Terreno</th><th></th></tr>
                <tr><td>Área</td><td>150 m²</td></tr>
                <tr><td>Valor-base × índice</td><td>R$ 2.167,00 × 1,0</td></tr>
                <tr><td>Valor do terreno</td><td style="color:var(--field); font-weight:700;">R$ 325.050,00</td></tr>
              </table>
            </div>
            <div class="mk-result">
              <div class="mk-label" style="color:var(--field)">Valor total estimado</div>
              <div class="big">R$ 897.261,43</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="block" id="parametros">
      <div class="block-head">
        <span class="num">05</span>
        <h2>Parâmetros — visíveis, mas travados</h2>
        <p>As tabelas de referência ficam abertas para consulta, mas não podem ser editadas pelo avaliador: garantem o mesmo padrão de análise para todos.</p>
      </div>
      <div class="two-col">
        <div class="device">
          <div class="device-bar"><span class="traffic"></span><span class="traffic"></span><span class="traffic"></span><span class="url">avaliadordeimoveis.vercel.app/parametros</span></div>
          <div class="device-screen tight">
            <div class="mk-tabs">
              <span class="mk-tab">Cidades</span>
              <span class="mk-tab">Terreno</span>
              <span class="mk-tab">CUB</span>
              <span class="mk-tab active">Ross-Heidecke</span>
            </div>
            <table class="mk-table">
              <tr><th>% vida</th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
              <tr><td>10%</td><td>0,9450</td><td>0,9420</td><td>0,9212</td><td>0,8685</td></tr>
              <tr><td>20%</td><td>0,8800</td><td>0,8772</td><td>0,8578</td><td>0,8088</td></tr>
              <tr><td>30%</td><td>0,8050</td><td>0,8024</td><td>0,7847</td><td>0,7399</td></tr>
            </table>
          </div>
        </div>
        <div>
          <p style="color:var(--ink-soft); font-size: 13.5px; margin-bottom: 6px;">Legenda das letras da tabela Ross-Heidecke (A a I). Os novos laudos usam cinco estados agrupando essas letras (ver Cálculo da construção); as letras seguem valendo para as avaliações antigas:</p>
          <div class="estado-grid">
            <div class="estado-chip"><div class="code">A</div><div class="desc">Novo</div></div>
            <div class="estado-chip"><div class="code">B</div><div class="desc">Entre novo e regular</div></div>
            <div class="estado-chip"><div class="code">C</div><div class="desc">Regular</div></div>
            <div class="estado-chip"><div class="code">D</div><div class="desc">Entre regular e reparos simples</div></div>
            <div class="estado-chip"><div class="code">E</div><div class="desc">Reparos simples</div></div>
            <div class="estado-chip"><div class="code">F</div><div class="desc">Entre reparos simples e importantes</div></div>
            <div class="estado-chip"><div class="code">G</div><div class="desc">Reparos importantes</div></div>
            <div class="estado-chip"><div class="code">H</div><div class="desc">Entre reparos importantes e sem valor</div></div>
            <div class="estado-chip"><div class="code">I</div><div class="desc">Sem valor (demolição) — sem viabilidade econômica de recuperação</div></div>
          </div>
        </div>
      </div>
    </section>

    <section class="block" id="metodo">
      <div class="block-head">
        <span class="num">06</span>
        <h2>Como o valor é calculado: Método Evolutivo</h2>
        <p>O valor final do imóvel urbano é sempre a soma de duas partes calculadas separadamente. Em cada parte, se o contribuinte apresentou o IPTU, vale o maior entre a nossa avaliação e o valor venal do IPTU.</p>
      </div>
      <div class="formula">
        <div class="title">Valor total do imóvel</div>
        <div class="eq">
          <span class="var">Valor total</span> <span class="op">=</span> <span class="var">Valor do terreno</span> <span class="op">+</span> <span class="var">Valor da construção</span>
        </div>
      </div>
    </section>

    <section class="block" id="terreno-calc">
      <div class="block-head">
        <span class="num">06.1</span>
        <h2>Cálculo do terreno</h2>
        <p>Área × valor-base do m² (segundo a categoria e o padrão escolhidos) × índice do município.</p>
      </div>
      <div class="formula">
        <div class="title">Valor do terreno</div>
        <div class="eq">
          <span class="var">Área (m²)</span> <span class="op">×</span> <span class="var">Valor-base do m²</span> <span class="op">×</span> <span class="var">Índice da cidade</span>
        </div>
      </div>
      <p style="color:var(--ink-soft); font-size: 13.5px; margin-top:16px;">
        O valor-base do m² vem de uma tabela fixa para <strong>Passos/MG</strong>, obtida por pesquisa de mercado (ver <a href="#fontes" style="color:var(--field); text-decoration: underline;">De onde vêm os números</a>), cruzando categoria
        (central, perimetral ou periférica) com padrão (máxima, média ou mínima). Para os demais
        municípios da região, esse valor é multiplicado por um <strong>índice</strong> — um número entre
        0 e 1 que representa o quanto o mercado daquela cidade vale em relação a Passos. Como esse
        índice é calculado está na seção <a href="#indices" style="color:var(--field); text-decoration: underline;">Índice dos municípios</a>.
      </p>
    </section>

    <section class="block" id="construcao-calc">
      <div class="block-head">
        <span class="num">06.2</span>
        <h2>Cálculo da construção</h2>
        <p>Valor de reprodução (área × CUB) depreciado pela tabela de Ross-Heidecke.</p>
      </div>
      <div class="formula">
        <div class="title">Valor da construção</div>
        <div class="eq">
          (<span class="var">Área construída</span> <span class="op">×</span> <span class="var">CUB/m² do padrão</span>) <span class="op">×</span> <span class="var">Fator do estado de conservação</span>
        </div>
      </div>
      <p style="color:var(--ink-soft); font-size: 13.5px; margin: 16px 0;">
        A depreciação considera <strong>apenas o estado de conservação</strong> do imóvel, sem a idade. O analista
        escolhe um entre cinco estados, e cada um tem um fator fixo, derivado da tabela de Ross-Heidecke:
      </p>
      <table class="field-table">
        <tr><th>Estado</th><th>Letras de Ross-Heidecke</th><th>Fator</th><th>Como foi obtido</th></tr>
        <tr><td class="fname">Novo</td><td>A (0%)</td><td><strong>1,000</strong></td><td class="fdesc">Imóvel novo, nada a depreciar.</td></tr>
        <tr><td class="fname">Bom</td><td>B e C</td><td><strong>0,821</strong></td><td class="fdesc">Média simples dos fatores das letras B e C (de novo a regular), nas idades de 0% a 50% da vida útil.</td></tr>
        <tr><td class="fname">Regular</td><td>D e E</td><td><strong>0,724</strong></td><td class="fdesc">Média simples dos fatores das letras D e E (de regular a reparos simples), nas idades de 0% a 50%.</td></tr>
        <tr><td class="fname">Precisa de reparos</td><td>F e G</td><td><strong>0,476</strong></td><td class="fdesc">Média simples dos fatores das letras F e G (de reparos simples a importantes), nas idades de 0% a 50%.</td></tr>
        <tr><td class="fname">Sem valor</td><td>I</td><td><strong>0,000</strong></td><td class="fdesc">Construção sem valor econômico: considera-se apenas o terreno.</td></tr>
      </table>
      <div class="steps" style="margin-top:20px;">
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>Por que a média das letras?</h4>
            <p>Cada estado do app agrupa letras vizinhas da tabela de Ross-Heidecke. O fator é a média simples dos fatores dessas letras, para não depender de uma letra só.</p>
          </div>
        </div>
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>Por que idades de 0% a 50% da vida útil?</h4>
            <p>Como a idade do imóvel não entra no cálculo, foi preciso escolher uma faixa de idade para a média. Adotou-se a <strong>primeira metade da vida útil</strong>, que é o caso mais comum nas avaliações. Calculada sobre a vida inteira (0% a 100%), a média deixava os estados "bom" e "regular" muito próximos (0,574 e 0,506).</p>
          </div>
        </div>
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>Avaliações antigas</h4>
            <p>As avaliações salvas antes dessa mudança continuam abrindo com o cálculo antigo (Ross-Heidecke cruzando idade e as letras A a I). Nada nelas foi alterado.</p>
          </div>
        </div>
      </div>
      <p style="color:var(--ink-soft); font-size: 13.5px; margin-top:16px;">
        O fator multiplica o valor bruto da construção (área × CUB): quanto pior o estado, menor o fator e
        menor o valor. No parecer em PDF aparecem a tabela das faixas, o estado adotado e a justificativa do fator.
      </p>
    </section>

    <section class="block" id="iptu">
      <div class="block-head">
        <span class="num">06.3</span>
        <h2>IPTU: regra do maior valor</h2>
        <p>O contribuinte apresenta o IPTU, que traz o valor venal do terreno e o valor venal da construção. Cada um é comparado com a nossa avaliação.</p>
      </div>
      <div class="formula">
        <div class="title">Valor adotado (terreno e construção, separadamente)</div>
        <div class="eq">
          <span class="var">Valor adotado</span> <span class="op">=</span> <span class="var">o maior entre</span> (<span class="var">nossa avaliação</span>, <span class="var">valor venal do IPTU</span>)
        </div>
      </div>
      <div class="steps" style="margin-top:20px;">
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>Se a nossa avaliação ficar abaixo do IPTU</h4>
            <p>Vale o valor do IPTU. A tela e o parecer mostram "Valor adotado (IPTU)".</p>
          </div>
        </div>
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>Se a nossa avaliação ficar acima do IPTU</h4>
            <p>Vale a nossa avaliação. A tela e o parecer mostram "Valor adotado (avaliação)".</p>
          </div>
        </div>
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>Terreno e construção são independentes</h4>
            <p>A comparação é feita em separado. É possível, por exemplo, adotar o IPTU no terreno e a nossa avaliação na construção. O valor total é a soma dos dois valores adotados.</p>
          </div>
        </div>
      </div>
      <div class="note" style="margin-top: 20px;">
        <div class="label">Preenchimento obrigatório e "Avaliar sem IPTU"</div>
        <p>Os valores venais do IPTU são obrigatórios: o app não deixa salvar sem eles. Quando o imóvel não possui IPTU, o analista precisa marcar de forma ativa a caixa <strong>"Avaliar sem IPTU"</strong>. Essa opção fica expressa no parecer final, e só aparece nele se a caixa for marcada. O anexo do arquivo do IPTU (PDF ou imagem) é opcional e fica guardado em área privada: só quem o enviou consegue abri-lo.</p>
      </div>
      <div class="note" style="margin-top: 12px;">
        <div class="label">Atenção</div>
        <p>Se o estado da construção for "sem valor" (nossa avaliação igual a zero) e o IPTU trouxer valor para a construção, a regra do maior valor faz o IPTU prevalecer.</p>
      </div>
    </section>

    <section class="block" id="indices">
      <div class="block-head">
        <span class="num">06.4</span>
        <h2>Índice dos municípios</h2>
        <p>Como se chegou ao índice aplicado sobre o valor do terreno de Passos em cada cidade da região.</p>
      </div>
      <div class="steps">
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>1. Quatro medidas, comparadas com Passos</h4>
            <p>Para cada município, dividiu-se cada medida pelo valor de Passos (que fica com 1,00): <strong>PIB municipal de 2023</strong>, <strong>população estimada de 2026</strong>, <strong>empregos formais de 2025</strong> (vínculos ativos em 31/12, RAIS do Ministério do Trabalho e Emprego) e <strong>salário médio mensal de 2024</strong> (IBGE, Cadastro Central de Empresas; a RAIS 2025 não traz salário por município). PIB e população são do IBGE. São os dados oficiais mais recentes de cada fonte.</p>
          </div>
        </div>
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>2. Nota composta</h4>
            <p>As quatro razões foram combinadas por <strong>média geométrica</strong>, com peso igual (25% cada). Passos tem nota 1,00. Vargem Bonita, por ter uma fração pequena do PIB, da população e dos empregos de Passos, tem nota 0,048.</p>
          </div>
        </div>
        <div class="step">
          <span class="num"></span>
          <div>
            <h4>3. Conversão para a escala do app</h4>
            <p>O índice multiplica direto o valor do terreno, e a nota crua daria valores irreais (Vargem Bonita valeria 5% de Passos). Por isso a nota foi convertida: <strong>índice = 0,5 + 0,5 × raiz quadrada da nota</strong>, arredondado de 0,05 em 0,05. A raiz quadrada aproxima as notas pequenas (o valor do terreno não cai na mesma proporção do tamanho da economia). O 0,5 é um piso: nenhuma cidade fica abaixo dele.</p>
            <p style="margin-top:6px;">Exemplos: Piumhi, nota 0,424 &rarr; raiz 0,65 &rarr; 0,5 + 0,5 × 0,65 = 0,83 &rarr; <strong>0,85</strong>. Vargem Bonita, nota 0,048 &rarr; raiz 0,22 &rarr; 0,5 + 0,5 × 0,22 = 0,61 &rarr; <strong>0,60</strong>.</p>
          </div>
        </div>
      </div>
      <table class="field-table" style="margin-top:20px;">
        <tr><th>Município</th><th>Índice anterior</th><th>Índice atual</th><th>PIB 2023 (R$ milhões)</th><th>População 2026</th><th>Empregos formais 2024</th><th>Salário médio 2024</th><th>Nota</th></tr>
            <tr><td class="fname">Passos</td><td>1,0</td><td><strong>1,00</strong></td><td>4.080</td><td>117.349</td><td>25.666</td><td>R$ 2.883</td><td>1,000</td></tr>
            <tr><td class="fname">Piumhi</td><td>0,8</td><td><strong>0,85</strong></td><td>1.569</td><td>38.257</td><td>7.626</td><td>R$ 2.513</td><td>0,424</td></tr>
            <tr><td class="fname">Carmo do Rio Claro</td><td>0,6</td><td><strong>0,75</strong></td><td>844</td><td>21.545</td><td>2.983</td><td>R$ 2.613</td><td>0,251</td></tr>
            <tr><td class="fname">Itaú de Minas</td><td>0,7</td><td><strong>0,75</strong></td><td>899</td><td>14.614</td><td>3.585</td><td>R$ 2.831</td><td>0,248</td></tr>
            <tr><td class="fname">Alpinópolis</td><td>0,7</td><td><strong>0,75</strong></td><td>619</td><td>18.673</td><td>2.517</td><td>R$ 2.640</td><td>0,216</td></tr>
            <tr><td class="fname">Cássia</td><td>0,8</td><td><strong>0,75</strong></td><td>520</td><td>17.487</td><td>2.499</td><td>R$ 2.869</td><td>0,207</td></tr>
            <tr><td class="fname">Ibiraci</td><td>0,6</td><td><strong>0,70</strong></td><td>896</td><td>10.753</td><td>1.506</td><td>R$ 3.311</td><td>0,192</td></tr>
            <tr><td class="fname">São José da Barra</td><td>0,6</td><td><strong>0,70</strong></td><td>911</td><td>8.203</td><td>1.102</td><td>R$ 3.894</td><td>0,173</td></tr>
            <tr><td class="fname">Capitólio</td><td>0,6</td><td><strong>0,70</strong></td><td>444</td><td>11.111</td><td>2.718</td><td>R$ 2.337</td><td>0,172</td></tr>
            <tr><td class="fname">São Roque de Minas</td><td>0,6</td><td><strong>0,70</strong></td><td>424</td><td>7.397</td><td>1.385</td><td>R$ 2.798</td><td>0,136</td></tr>
            <tr><td class="fname">Delfinópolis</td><td>0,6</td><td><strong>0,70</strong></td><td>356</td><td>8.938</td><td>1.327</td><td>R$ 2.651</td><td>0,133</td></tr>
            <tr><td class="fname">Pimenta</td><td>0,6</td><td><strong>0,70</strong></td><td>314</td><td>8.839</td><td>1.599</td><td>R$ 2.347</td><td>0,131</td></tr>
            <tr><td class="fname">Conceição da Aparecida</td><td>0,6</td><td><strong>0,70</strong></td><td>326</td><td>10.740</td><td>1.052</td><td>R$ 2.783</td><td>0,130</td></tr>
            <tr><td class="fname">Pratápolis</td><td>0,6</td><td><strong>0,65</strong></td><td>250</td><td>8.518</td><td>1.395</td><td>R$ 2.568</td><td>0,121</td></tr>
            <tr><td class="fname">São João Batista do Glória</td><td>0,6</td><td><strong>0,65</strong></td><td>295</td><td>8.003</td><td>1.138</td><td>R$ 2.637</td><td>0,119</td></tr>
            <tr><td class="fname">Capetinga</td><td>0,6</td><td><strong>0,65</strong></td><td>233</td><td>6.603</td><td>774</td><td>R$ 2.699</td><td>0,098</td></tr>
            <tr><td class="fname">Claraval</td><td>0,6</td><td><strong>0,65</strong></td><td>262</td><td>4.980</td><td>887</td><td>R$ 2.730</td><td>0,097</td></tr>
            <tr><td class="fname">Fortaleza de Minas</td><td>0,6</td><td><strong>0,60</strong></td><td>99</td><td>3.422</td><td>399</td><td>R$ 2.767</td><td>0,057</td></tr>
            <tr><td class="fname">Vargem Bonita</td><td>0,6</td><td><strong>0,60</strong></td><td>92</td><td>2.208</td><td>337</td><td>R$ 2.701</td><td>0,048</td></tr>
      </table>
      <div class="note" style="margin-top: 20px;">
        <div class="label">Limites desta metodologia</div>
        <p>Os indicadores medem o <strong>tamanho da economia local</strong>, não o preço do terreno: não foram comparados com valores reais de venda. O piso de 0,5, a raiz quadrada e os pesos iguais são escolhas do avaliador responsável, e não regras oficiais. O PIB é de 2023 e a população é estimada para 2026, portanto o cálculo cruza anos diferentes. O salário médio considera só o emprego formal. Os índices ficam travados no sistema, como os demais parâmetros.</p>
      </div>
    </section>

    <section class="block" id="fontes">
      <div class="block-head">
        <span class="num">07</span>
        <h2>De onde vêm os números</h2>
        <p>Cada tabela usada no cálculo tem uma origem documentada — nada é estimado no ato.</p>
      </div>
      <div class="source-list">
        <div class="source">
          <div class="ic">R$</div>
          <div>
            <h4>Valores-base do terreno (Passos/MG)</h4>
            <p>Obtidos por <strong>pesquisa de mercado</strong> de terrenos à venda em Passos (classificados e imobiliárias, dezembro/2026), com cada anúncio classificado em área central, perimetral ou periférica. Para cada área calcula-se o R$/m² de cada anúncio (preço ÷ área) e adota-se: <strong>máxima</strong> = maior R$/m² encontrado, <strong>média</strong> = média simples dos R$/m², <strong>mínima</strong> = menor R$/m². Terrenos em condomínio fechado têm categoria própria (<strong>Condomínio alto</strong> e <strong>Condomínio médio</strong>), com valor único igual à média simples do R$/m² dos anúncios de cada grupo. Em <strong>Capitólio</strong> há ainda <strong>Escarpas do Lago máximo</strong> (frente ou vista para o lago, marina) e <strong>médio</strong> (demais lotes), pela média dos anúncios de Capitólio, sem aplicar o índice do município. Os valores e a lista de anúncios com links ficam na tela Parâmetros, aba Terreno.</p>
          </div>
        </div>
        <div class="source">
          <div class="ic">%</div>
          <div>
            <h4>Índices por município da região</h4>
            <p>Coeficiente aplicado sobre os valores de Passos/MG para cada cidade vizinha, calculado a partir de PIB municipal 2023, população estimada 2026, empregos formais 2025 (RAIS/MTE) e salário médio 2024 (IBGE), conforme descrito na seção <a href="#indices" style="color:var(--field); text-decoration: underline;">Índice dos municípios</a>.</p>
          </div>
        </div>
        <div class="source">
          <div class="ic">CUB</div>
          <div>
            <h4>Custo Unitário Básico (CUB/m²)</h4>
            <p><strong>SINDUSCON-MG, novembro de 2026</strong> (tabela emitida em 07/12/2026), mão de obra com <strong>encargos sociais onerados</strong>, calculado conforme a <strong>ABNT NBR 12.721:2006</strong>. Cada padrão do app usa a <strong>média simples</strong> dos projetos-padrão da tabela, em R$/m²:</p>
            <table class="field-table" style="margin-top:10px;">
              <tr><th>Padrão no app</th><th>Projetos da tabela usados na média</th><th>R$/m²</th></tr>
              <tr><td class="fname">Residencial Baixo</td><td class="fdesc">R-1 (2.555,98), PP-4 (2.405,27), R-8 (2.265,94) e PIS (1.769,44)</td><td><strong>2.249,16</strong></td></tr>
              <tr><td class="fname">Residencial Normal</td><td class="fdesc">R-1 (3.136,37), PP-4 (2.962,78), R-8 (2.575,15) e R-16 (2.506,56)</td><td><strong>2.795,22</strong></td></tr>
              <tr><td class="fname">Residencial Alto</td><td class="fdesc">R-1 (3.914,29), R-8 (3.161,06) e R-16 (3.238,12)</td><td><strong>3.437,82</strong></td></tr>
              <tr><td class="fname">Sala Comercial Normal</td><td class="fdesc">CSL-8 (2.500,36) e CSL-16 (3.348,12)</td><td><strong>2.924,24</strong></td></tr>
              <tr><td class="fname">Sala Comercial Alto</td><td class="fdesc">CSL-8 (2.771,76) e CSL-16 (3.709,58)</td><td><strong>3.240,67</strong></td></tr>
              <tr><td class="fname">Residencial Popular</td><td class="fdesc">RP1Q</td><td><strong>2.675,18</strong></td></tr>
              <tr><td class="fname">Galpão Industrial</td><td class="fdesc">GI</td><td><strong>1.323,91</strong></td></tr>
            </table>
            <p style="margin-top:8px;">Os comerciais usam só os projetos de salas e lojas (CSL), sem os de andares livres (CAL). O PIS entra no padrão baixo porque a tabela do SINDUSCON o lista nessa coluna. O parecer cita essa fonte e os projetos usados na média.</p>
          </div>
        </div>
        <div class="source">
          <div class="ic">VU</div>
          <div>
            <h4>Vida útil por tipo de construção</h4>
            <p>Tabela do <strong>Bureau of Internal Revenue</strong> — referência clássica de avaliação de imóveis, usada para calcular quantos anos de vida útil cada tipo de edificação tem (apartamento, casa de alvenaria, galpão, etc.).</p>
          </div>
        </div>
        <div class="source">
          <div class="ic">RH</div>
          <div>
            <h4>Tabela de Ross-Heidecke</h4>
            <p>Método clássico de depreciação de imóveis, cruzando idade (% da vida útil, uma linha para cada 1% de 0 a 100) e estado de conservação (A a I). Os fatores fixos por estado usados hoje (novo, bom, regular, precisa de reparos e sem valor) são médias dessa tabela, conforme a seção Cálculo da construção. Fonte: <a href="https://oficialavaliador.com.br/wp-content/uploads/2022/09/Tabela-de-fatores-de-depreciacao-Ross-Heidecke.pdf" target="_blank" rel="noreferrer" style="color:var(--field); text-decoration: underline;">Tabela de fatores de depreciação Ross-Heidecke (oficialavaliador.com.br)</a>.</p>
          </div>
        </div>
      </div>
      <div class="note" style="margin-top: 20px;">
        <div class="label">Critério padronizado</div>
        <p>Esses parâmetros ficam travados no sistema (ver seção Parâmetros) justamente para preservar o mesmo critério de análise entre todos os laudos.</p>
      </div>
    </section>

    <section class="block" id="faq">
      <div class="block-head">
        <span class="num">08</span>
        <h2>Perguntas frequentes</h2>
      </div>
      <div class="faq">
        <details class="faq-item">
          <summary>Posso editar os valores de terreno ou CUB se eu discordar?</summary>
          <p>Não pela tela do app — os parâmetros ficam travados de propósito, para manter o mesmo critério de avaliação entre todos os avaliadores. Uma mudança de valores precisa ser feita no banco de dados pelo administrador do sistema.</p>
        </details>
        <details class="faq-item">
          <summary>O que acontece se eu não marcar "imóvel possui benfeitoria"?</summary>
          <p>O sistema calcula só o valor do terreno — a avaliação ainda é salva como concluída, mas sem a parte de construção.</p>
        </details>
        <details class="faq-item">
          <summary>Como faço a avaliação de imóvel rural?</summary>
          <p>A avaliação de imóveis rurais é feita pelo <strong>GEOITCD</strong>, e não por este app. Em <strong>Nova avaliação</strong>, clique em <strong>Imóvel rural</strong> e depois no botão <strong>GEOITCD</strong>, que abre o painel em uma nova aba.</p>
        </details>
        <details class="faq-item">
          <summary>A foto do imóvel é obrigatória?</summary>
          <p>Não. É um campo opcional no formulário de nova avaliação — quando enviada, aparece no detalhe da avaliação e no laudo em PDF.</p>
        </details>
        <details class="faq-item">
          <summary>O imóvel não tem IPTU. Como avalio?</summary>
          <p>Marque a caixa "Avaliar sem IPTU" no formulário. Ela trava os campos do IPTU, e o parecer final informa expressamente que a avaliação foi feita sem IPTU. Sem marcar a caixa, o app exige os valores venais do terreno e da construção.</p>
        </details>
        <details class="faq-item">
          <summary>E se o IPTU for maior que a nossa avaliação?</summary>
          <p>Vale o IPTU, separadamente para o terreno e para a construção. Se for menor, vale a nossa avaliação. O parecer mostra os dois valores e qual foi adotado.</p>
        </details>
        <details class="faq-item">
          <summary>A idade do imóvel entra no cálculo?</summary>
          <p>Não nas avaliações novas: a depreciação usa só o estado de conservação (novo, bom, regular, precisa de reparos ou sem valor). A idade só é usada nas avaliações antigas, que continuam abrindo como antes.</p>
        </details>
        <details class="faq-item">
          <summary>O CUB usado é o onerado ou o desonerado?</summary>
          <p>O onerado (mão de obra com encargos sociais completos), de novembro de 2026. O CUB desonerado só pode ser usado por empresas de construção civil enquadradas em determinados grupos da CNAE, o que não se aplica à avaliação de um imóvel.</p>
        </details>
        <details class="faq-item">
          <summary>Outro avaliador consegue ver minhas avaliações?</summary>
          <p>Não. Cada conta só enxerga as avaliações que ela mesma criou. As tabelas de parâmetros (Ross-Heidecke, CUB, etc.) são as únicas informações compartilhadas entre todos.</p>
        </details>
      </div>
    </section>

    <footer class="manual-footer">
      Manual do Avaliador de Imóveis — Método Evolutivo · Passos/MG e região
    </footer>
  </main>
</div>
`;
