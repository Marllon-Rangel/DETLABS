# Regras do Projeto — LABSDET Workbench (Site)

## Regra Principal de Segurança e Escopo
- **NÃO leia, acesse, liste ou modifique arquivos fora da pasta de trabalho deste repositório (`Structlab-site/`).**
- O código-fonte do aplicativo LABSDET Workbench é privado e fica em outro diretório/repositório. Manter o agente estritamente dentro desta pasta evita qualquer leitura ou exposição acidental do código-fonte.

---

## Stack e Arquitetura
- **Site estático puro**: apenas HTML5, CSS3 (`css/style.css`) e JavaScript vanilla (`js/main.js`).
- **Sem build step e sem dependências externas**: não usar frameworks, bundlers, CDNs ou fontes externas.
- **Páginas**: `index.html`, `projeto.html`, `sobre.html`, `download.html` e `404.html`.

## Identidade, Conteúdo e Comunicação
- **Marca**: **LABSDET Workbench** (`LABS` em laranja `#FF6B00` e `DET` em azul `#5AA9FF`), sem ícone separado.
- **Nome completo no hero**: *Laboratory of Analysis of Building Structures, Dimensioning, Engineering and Technology*.
- **Idioma**: português do Brasil (`pt-BR`).
- **Transparência de status**:
  - **Análise** da estrutura inteira (solver 3D, combinações, envoltórias) é **futuro**.
  - **Dimensionamento** está **em desenvolvimento** (aço normal e concreto em flexão simples já calculam; lajes, madeira e perfis W/I/L/2L estão em desenvolvimento).
  - **Regra do app**: fórmulas ficam isoladas no núcleo em Rust puro; a interface Qt/QML não contém equações nem coeficientes.
- **Contato e acesso**: apenas e-mail (`marllonrangelpereirasiqueira@gmail.com`). Não adicionar WhatsApp, cadastro público nem distribuir binários ou código-fonte do app.

## Padrões Técnicos
- **Tema escuro**: fundo `#070a0e`, variáveis CSS em `:root`, fontes de sistema.
- **Cache busting**: sempre atualizar a query string `?v=...` ao modificar CSS, JS, ícones, SVGs ou imagens.
- **Acessibilidade**: manter `skip-link`, `sr-only`, `aria-current`, `aria-expanded`, navegação por teclado nas abas, restauração de foco no lightbox e suporte a `prefers-reduced-motion`.
- **Commits**: mensagens curtas e descritivas em português.

## Fluxo de Publicação
- O repositório local faz push para o servidor **Gitea** (`origin`), que espelha para o **GitHub**, onde o site é exposto pelo **GitHub Pages**.
