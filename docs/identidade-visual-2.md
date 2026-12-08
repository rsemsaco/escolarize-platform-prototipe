# Escolarize · Identidade visual 2.0

A intervenção adota a paleta e as formas orgânicas do slide **The Next Chapter**. O off-white predomina nas áreas de leitura. Verde e laranja diferenciam as entradas dos bancos e aparecem em superfícies editoriais, componentes e detalhes de navegação.

## Sistema visual

| Papel | Token | Cor |
| --- | --- | --- |
| Ação primária e links | `--es-primary` | #426B49 |
| Verde da identidade e acentos gráficos | `--es-brand-green` | #6CA67A |
| Superfície verde suave | `--es-surface-green` | #E8EFE5 |
| Acento laranja | `--es-accent` | #F59E59 |
| Superfície laranja suave | `--es-surface-orange` | #FCE8D4 |
| Fundo principal | `--es-background` | #FBFBF9 |
| Superfície de cards e campos | `--es-surface` | #FFFFFF |
| Texto principal | `--es-foreground` | #303E42 |
| Metadados | `--es-muted` | #64716D |
| Bordas de superfícies | `--es-border` | #DBE4D9 |
| Bordas de controles | `--es-control-border` | #78867A |
| Hover do botão primário | `--es-hover` | #34573A |
| Foco | `--es-focus` | #426B49 |
| Erro | `--es-error` | #8A3825 |

Os aliases consumidos pelo Tailwind continuam definidos em `content/data/style.json`. Os tokens semânticos, raios, sombras e padrões compartilhados estão em `src/css/design-system.css`. Nas seções com fundo escuro, o rodapé usa laranja no contorno de foco. O sistema mantém Inter e adota títulos responsivos, metadados em tom secundário e campos com bordas de maior contraste.

A classe `.es-organic` combina arcos e pétalas em uma camada CSS decorativa. Ajuste `--es-shape-size`, `--es-shape-green` e `--es-shape-orange` por seção. O símbolo oficial foi recortado do arquivo fornecido e armazenado em WebP sem perdas. O favicon deriva do mesmo recorte, com versões de 16, 32, 48 e 64 px.

| Combinação de contraste | Razão |
| --- | ---: |
| Verde escuro sobre branco | 6,12:1 |
| Verde escuro sobre verde suave | 5,22:1 |
| Verde escuro sobre off-white | 5,91:1 |
| Grafite sobre laranja suave | 9,31:1 |
| Cinza de metadados sobre off-white | 4,91:1 |
| Borda de controle sobre branco | 3,83:1 |
| Laranja suave sobre o fundo do rodapé | 8,06:1 |

## Alterações implementadas

| Área | Alterações |
| --- | --- |
| Navegação global | Símbolo sem wordmark, rota ativa, acesso direto ao conteúdo, estados de foco e seleção de bancos por menus expansíveis. |
| Rodapé | Identificação do LIEPPE e do Instituto de Psicologia da USP, símbolo oficial e acesso ao formulário de contato. |
| Início | Hero com moldura curva e chamada principal, logos institucionais estáticos e sem duplicação, imagens WebP e cards com superfície própria para cada banco. |
| Consultas Brasil, América Latina e Geral | Composição compacta, controles de busca e exportação, contagem anunciada, filtros recolhíveis no celular, resultados acionáveis por teclado e modal com rolagem interna, Escape e retorno de foco. |
| Equipe, publicações e artigos | Seções editoriais e cards no sistema visual. As listagens com material de demonstração são identificadas na página. |
| Contato | Rótulos visíveis, estado de envio e feedback no fluxo existente do formulário. |

## Validação de homologação

- Capturas da build estática inicial em `7c33922` e da intervenção local. São sete páginas com captura integral em 1440 e 390 px. Os exemplos do modal usam dados sintéticos e têm capturas em 1440 e 360 px.
- Build de produção com `npm run build`, compilação, checagem de tipos e geração estática concluídas.
- Chromium em 360, 390, 768, 1024, 1440 e 1920 px. Foram 42 verificações nas sete páginas principais, com resposta HTTP 200, largura do documento dentro do viewport e ausência de erros JavaScript de página.
- Axe nas sete páginas em 390 e 1440 px e no modal em 360 e 1440 px. A verificação automatizada com as regras selecionadas de WCAG A e AA retornou zero violações. A navegação por teclado verificou link de salto, foco, mudança de rota, expansão do menu e Escape.
- Busca por campo e por todos os campos, filtros de ano, revista e marcador, limpeza, estado vazio, falha de serviço, CSV, URLs extensas, rolagem e fechamento do modal passaram em 360 e 1440 px para os três bancos em uma build isolada com dados sintéticos.
- A busca por “psicologia” nas builds locais inicial e atual exibiu o estado vazio nos três bancos. O navegador não registrou uma resposta HTTP do Firestore. A consulta com registros reais segue como pendência de homologação.
- O fluxo de contato foi verificado com resposta HTTP simulada. Essa verificação exercitou os campos, o feedback e o reset do formulário.

## Desempenho

| Indicador local | Antes | Depois |
| --- | ---: | ---: |
| Imagem principal da home | 2.293.573 B | 184.870 B |
| Bytes de imagens locais solicitadas na home, 390 px | 7.325.585 B | 629.411 B |
| Bytes de imagens locais solicitadas na home, 1440 px | 7.325.585 B | 709.833 B |
| Bytes de imagens locais solicitadas no banco Brasil | 3.304 B | 42.053 B |
| JS e CSS compartilhados no sumário do build | 99,3 kB | 101 kB |

Os bytes das imagens locais vêm de Resource Timing no Chromium, com três carregamentos com cache frio por largura em cada build. A medição considera os recursos solicitados na abertura da rota. No banco Brasil, o aumento corresponde principalmente ao símbolo oficial. Houve CLS observado de 0 na janela amostrada da home e do banco Brasil. O ambiente não entregou amostras comparáveis de LCP. INP requer condições de coleta de interações representativas.

## Pendências de conteúdo

- Revisão editorial de `/careers` e `/blog`, que ainda incluem perfis, vagas, textos e artigos do template. Também há links de demonstração no rodapé.
- As seções **Visualização** e **Dados & Insights** dos bancos usam os blocos informativos já disponíveis. Indicadores interativos dependem de uma entrega de conteúdo e funcionalidade futura.
- A base Geral usa o fallback histórico `Artigos_Brasil` quando o conteúdo não define uma coleção. A definição de uma coleção geral requer alinhamento sobre os dados.
- Validar registros reais dos três bancos e entrega de e-mail no ambiente de homologação.

## Arquivos

A relação integral está na aba **Files changed** do PR. Os principais pontos de entrada estão resumidos acima. Para reproduzir a lista a partir do Git, execute `git diff --name-status main...HEAD`.
