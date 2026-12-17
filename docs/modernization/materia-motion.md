# Matéria em transformação · 16/12/2026

A base desta rodada é `origin/main` em `aadda4c`. As capturas e os números de [02/11](quality.md) continuam como registro da versão anterior. A evolução é local.

## Percurso pelo código

- `src/proxy.ts` e o layout de idioma mantêm a seleção por cookie e navegador, a validação de rota, os metadados e os links alternativos. A página pública usa os dicionários de PT-BR, EN e ES. A galeria em `/concepts` continua isolada pelo layout de revisão.
- O catálogo está em `src/lib/projects.config.ts`. A seleção editorial em `featured-projects.ts` escolhe três capas entre sete projetos. `getProjects` usa metadados públicos do GitHub quando disponíveis. O conteúdo e os detalhes nativos sobrevivem à falha do serviço.
- A página usa `AuthorialShell`, `AuthorialNavbar`, `HeroNarrative`, `HeroMarquee` e `AuthorialContent`. Os componentes históricos de carrossel, bento, texto com GSAP e rolagem com Lenis permanecem fora dessa composição. Foram preservados para não alterar outros usos.
- O cabeçalho concentra tema, idioma e navegação. A nuvem de tecnologias carrega sob demanda. A lista de tecnologias continua presente no HTML.

## Decisões visuais

| Elemento | Aplicação |
| --- | --- |
| Identidade | Mantidos Lexend Deca local, tons de pedra, café, cobre, retrato sem filtro e três atos de Matéria. A escala do nome e o índice de projetos se inspiram em [Shelby Kay](https://shelbykay.dev). |
| Retrato | As curvas originais em `MatterContours` (SVG no HTML inicial) acompanham o arco da foto. A arte é decorativa e o retrato permanece visível sem WebGL. |
| Acesso ao trabalho | A apresentação mostra área de atuação e tecnologias dos textos existentes. O link para os projetos e os perfis de GitHub e LinkedIn ficam fora das camadas de opacidade. |
| Projetos | [Websmith](https://websmith.studio) orientou a ênfase nas imagens reais. O índice exibe contagens por categoria e mantém o número de cada projeto ao filtrar. Os projetos sem capa usam linhas com descrição, links e detalhes. |

## Movimento e custo

A linha do tempo CSS acompanha o trecho em que a seção ocupa toda a janela. A altura de 250svh e o palco fixo só se aplicam com suporte a esse recurso, scripts habilitados, ponteiro preciso, largura de pelo menos 1024px, altura de pelo menos 640px e movimento permitido. Os demais ambientes recebem os três atos em fluxo. A foto aparece após a apresentação no celular.

O servidor entrega a narrativa sem esperar hidratação para calcular seu layout. Motion continua controlando a transformação do cabeçalho. O shader é opcional, com limite de 340 mil pixels e desligamento fora da área visível. O filtro mantém o foco e anuncia os resultados no idioma da página. Os detalhes usam HTML nativo com transição quando disponível.

## Verificação local

Com Node 24, executar `npm ci`, `npm run check` e `npm run test:e2e`. A suíte adicional em `e2e/materia.spec.ts` acompanha a troca dos atos e o atalho de projetos, além da navegação por teclado, movimento reduzido, telas estreitas e contagem localizada. Para repetir a auditoria, usar `npm audit --audit-level=high` e `npm audit --omit=dev`.

A atualização de Next.js e eslint-config-next para 16.4.5 veio da proposta Dependabot `7491734`. Correções compatíveis no lockfile eliminaram os alertas críticos identificados no desenvolvimento. A auditoria ainda sinalizou três entradas moderadas, incluindo uma nas dependências de produção (i18next). A atualização principal de i18next requer revisão de compatibilidade da internacionalização.

Esta rodada não altera a Vercel. Antes de qualquer lançamento, revisar as [permissões de mídia](media.md), a [copy](copy-review.md), a experiência em aparelho físico e a prévia hospedada.

## Medição móvel de laboratório

Lighthouse 13.6.0 em Chromium headless, com o build local do Next.js e a rota `/pt-BR`. O Lighthouse sinalizou CPU mais lenta que a esperada. Nas duas medições desta rodada, a nota de desempenho foi 75 e o LCP foi 4,3 s. Acessibilidade, boas práticas e SEO receberam 100. O CLS foi zero.

| Versão | Maior elemento visível | TBT | Transferência |
| --- | --- | --- | --- |
| Curvas externas | Fundo com o desenho | 410 ms | 464 KiB |
| Curvas no HTML | Retrato | 380 ms | 467 KiB |

O desenho integrado eliminou uma requisição. A diferença de TBT entre execuções isoladas não comprova melhora. O custo de exibição do retrato e o trabalho na thread principal ainda merecem investigação. Os relatórios locais ficam em `.playwright-mcp/materia-mobile.report.html` e `.playwright-mcp/materia-final.report.html`, ignorados pelo Git.
