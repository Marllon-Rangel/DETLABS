# Regras do Projeto — DETLABS (Site Oficial)

## Regra Principal de Segurança e Escopo
- **NÃO leia, acesse, liste ou modifique arquivos fora da pasta de trabalho deste repositório (`Structlab-site/`).**
- O código-fonte do aplicativo DETLABS é privado e fica em outro diretório/repositório. Manter o agente estritamente dentro desta pasta evita qualquer leitura ou exposição acidental do código-fonte.

---

## Stack e Arquitetura do Site
- **Site estático puro**: apenas HTML5, CSS3 (`css/style.css`) e JavaScript vanilla (`js/main.js`).
- **Sem build step e sem dependências externas**: não usar frameworks, bundlers, CDNs ou fontes externas.
- **Páginas**: `index.html`, `projeto.html`, `roadmap.html`, `sobre.html` e `404.html` (não há página de download; o site não distribui binários nem código-fonte).
- **URL pública oficial**: `https://marllon-rangel.github.io/DETLABS/`.

## Identidade, Conteúdo e Comunicação
- **Marca**: **DETLABS** (`DET` em azul `#5AA9FF` e `LABS` em laranja `#FF6B00`), acompanhada da logo oficial (`assets/logo.webp` / `assets/logo.png`) e do subtítulo *Análise & Dimensionamento Estrutural* (sem o sufixo "Workbench").
- **Idioma**: português do Brasil (`pt-BR`).
- **Transparência de status e roadmap (`v0.1` a `v1.0`)**:
  - **`v0.1` (Concluída)**: base Rust + Qt 6 / QML (`cxx-qt` C/C++) e modelagem espacial 3D por planos móveis (`XY`, `XZ`, `YZ`), *Definir nó*, divisão de barras, `Trim` e apoios.
  - **`v0.2` / `v0.2.1` (Em andamento · Atual)**: refino de fluxo/usabilidade, inspetor de propriedades e formulação matricial da rigidez para análise elástica linear de **1ª ordem** em paralelo.
  - **`v0.3` a `v1.0` (Planejadas)**: arquivo próprio e diagramas `N, V, M, T` (`v0.3`), testes/estabilização (`v0.4`), carregamento térmico (`v0.5`), estruturas 2D via MEF (`v0.6`), auxílio ao dimensionamento em Concreto (`v0.7`), Aço (`v0.8`) e Madeira (`v0.9`), e validação geral (`v1.0`).
  - **Regra arquitetural do app**: toda formulação matemática vive isolada no núcleo em Rust puro; a interface Qt 6 / QML não contém equações nem coeficientes.
- **Contato e referências**: e-mail acadêmico (`marllonrangel@academico.ufs.br`) e canal oficial no YouTube (`https://www.youtube.com/channel/UCfjcf1raQqIsraXcqBCpY7g`). Não adicionar WhatsApp nem cadastro público.

## Padrões Técnicos
- **Tema escuro**: fundo `#070a0e` com grade blueprint sutil, variáveis CSS em `:root`, fontes de sistema.
- **Cache busting**: sempre atualizar a query string `?v=...` ao modificar CSS, JS, ícones, SVGs ou imagens.
- **Acessibilidade**: manter `skip-link`, `sr-only`, `aria-current`, `aria-expanded`, navegação por teclado nas abas, filtros com `aria-pressed`, restauração de foco no lightbox e suporte a `prefers-reduced-motion`.
- **Commits**: mensagens curtas e descritivas em português.

## Fluxo de Publicação
- O repositório local faz push para o servidor **Gitea** (`origin`), que espelha para o **GitHub**, onde o site é exposto pelo **GitHub Pages** (`https://marllon-rangel.github.io/DETLABS/`).
