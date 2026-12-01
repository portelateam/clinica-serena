# Clínica Serena

Site de uma clínica de saúde fictícia, feito para o Projeto Final de **Desenvolvimento de Interfaces 2/2026** do UniCEUB, com o Prof. Dr. Felipe Batista da Silva.

- **Aluno:** Caio Portela Marques · RA 22605119 · ADS
- **Site no ar:** https://portelateam.github.io/clinica-serena/
- **Repositório:** https://github.com/portelateam/clinica-serena
- **Protótipo no Figma:** https://www.figma.com/design/SQ1l8pUGT5Rl67EUnfGdb8

A Clínica Serena não existe. Nomes de médicos, CRM, endereço e telefones são inventados para o trabalho. As fotos são do **Adobe Stock**, com licença gratuita; as pessoas nelas são modelos, não médicos da clínica.

## O que tem no site

| Requisito do trabalho | Onde está |
|---|---|
| Cartões | Especialidades (6 cartões) e Médicos (4 cartões) |
| Cartões explicativos | "Agendar é simples", com os 3 passos numerados |
| Abas de pesquisa | "O que você procura?": 3 abas (Especialidades, Médicos, Exames) e um campo que filtra a lista enquanto você digita |
| Carrossel de imagens | "Conheça a clínica por dentro": 4 fotos (recepção, consultório, laboratório e pediatria), setas, indicadores, botão de pausa e arrastar no celular |
| Imagens | 9 fotos do Adobe Stock (hero, carrossel e médicos) e o logo em SVG feito para o projeto |
| Contato com formulário | Seção Contato: validação, máscara de telefone, contador de caracteres e aceite da LGPD |
| Modo claro/escuro | Botão da lua/sol no cabeçalho e no painel de acessibilidade |
| Aba de acessibilidade | Botão com o bonequinho: tamanho do texto, alto contraste, destacar links, espaçamento, fonte de leitura fácil e reduzir animações |
| Página de login | `login.html` (área do paciente) |
| Rodapé | Final da página inicial |

## Tecnologias

- **HTML5** semântico: `header`, `nav`, `main`, `section`, `article`, `figure`, `form`, `footer`
- **CSS3** com variáveis (`--cor-fundo`, `--cor-primaria`...). Os nomes são os mesmos dos tokens do Figma
- **Bootstrap 5.3**, só o arquivo de grid (`bootstrap-grid.min.css`), para as colunas e o `container`. O resto do visual é CSS próprio
- **JavaScript** puro, sem biblioteca
- **Google Fonts:** Poppins (títulos), Inter (texto) e Atkinson Hyperlegible (opção de leitura fácil)
- **Figma** para o guia de estilo e as telas antes do código
- **Adobe Stock** (pela integração do Claude com a Adobe) para as fotos, todas da coleção gratuita
- **Git + GitHub + GitHub Pages** para versões e publicação
- **axe-core** para testar a acessibilidade (WCAG 2.1 AA)

## Estrutura de pastas

```
clinica-serena/
├── index.html              página inicial
├── login.html              área do paciente
├── README.md
└── assets/
    ├── css/
    │   ├── bootstrap-grid.min.css
    │   └── style.css
    ├── js/
    │   └── script.js
    └── img/
        ├── logo.svg, logo-branco.svg, favicon.svg
        └── fotos/          9 fotos do Adobe Stock em JPG otimizado
```

## Paleta de cores

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--cor-fundo` | `#F4F8F7` | `#0C1A1D` | fundo da página |
| `--cor-superficie` | `#FFFFFF` | `#13262A` | cartões, cabeçalho, formulário |
| `--cor-superficie-alt` | `#E6F2EF` | `#1B3338` | caixas de ícone, passos, abas |
| `--cor-texto` | `#10262E` | `#E7F2EF` | texto principal |
| `--cor-texto-suave` | `#4A5D63` | `#A9BEBF` | descrições e legendas |
| `--cor-primaria` | `#0E7468` | `#4FD1C0` | botões e destaques (verde-água) |
| `--cor-destaque` | `#1F4E8C` | `#8DB8F2` | links (azul) |
| `--cor-borda` | `#CFE0DC` | `#2A4449` | bordas |
| `--cor-pessego` | `#F6C9A8` | `#7A4A2E` | detalhe das ilustrações e do `<mark>` da busca |

Contraste medido (mínimo AA é 4,5:1 para texto normal): texto sobre fundo 14,65:1, texto suave 6,46:1, botão branco sobre verde 5,65:1, link azul 7,76:1. No escuro: 15,53:1, 8,07:1, 9,49:1 e 7,67:1. O alto contraste usa preto, branco e amarelo `#FFE14D`.

## Passo a passo da construção

Cada passo virou um commit, na ordem do histórico do GitHub.

1. **Figma.** Criei o arquivo "Clínica Serena — Projeto Final DI" com o guia de estilo (paleta clara e escura, tipografia) e as telas: home clara, home escura, login e painel de acessibilidade. Os cartões e botões viraram componentes, e as cores viraram variáveis. Meu plano do Figma só deixa um modo por coleção, então fiz duas coleções de variáveis: "Serena · Claro" e "Serena · Escuro".
2. **Estrutura inicial.** `index.html` com cabeçalho fixo, hero e rodapé. No `style.css` entraram os tokens de cor copiados do Figma, a tipografia e os botões. Já entrou o link "Pular para o conteúdo" e o foco visível em todos os elementos clicáveis.
3. **Busca com abas.** As abas seguem o padrão ARIA (`role="tablist"`, `role="tab"`, `aria-selected`) e trocam com as setas do teclado. O filtro tira os acentos antes de comparar, então "nutricao" acha "Nutrição". O trecho digitado aparece marcado com `<mark>`, e a contagem de resultados é lida pelo leitor de tela (`aria-live`).
4. **Cartões.** Seis cartões de especialidade num grid do Bootstrap (`col-md-6 col-lg-4`) e os três cartões explicativos numa lista ordenada (`<ol>`), porque os passos têm ordem.
5. **Carrossel.** O trilho anda com `transform: translateX`. Troca sozinho a cada 6 segundos, mas para quando o mouse ou o foco do teclado está nele, e tem botão de pausa (WCAG 2.2.2). As fotos escondidas recebem `inert`, para o Tab não cair nelas.
6. **Médicos.** Quatro cartões com ilustração, nome e especialidade.
7. **Formulário de contato.** Validação em JavaScript com mensagem de erro embaixo de cada campo, ligada por `aria-describedby`, e `aria-invalid` no campo com problema. Ao enviar com erro, o foco vai para o primeiro campo errado. Tem máscara de telefone e contador de caracteres. Como não há servidor, o envio é simulado.
8. **Modo claro/escuro.** O tema escuro troca só os valores das variáveis em `[data-tema="escuro"]`. A escolha fica no `localStorage`. Sem escolha salva, o site segue o tema do sistema (`prefers-color-scheme`). Um script pequeno no `<head>` aplica o tema antes de a página aparecer, para não piscar branco.
9. **Painel de acessibilidade.** Abre como diálogo: o foco entra no painel, o Tab fica preso dentro dele e o Esc fecha. Cada opção liga uma classe no `<html>` (`alto-contraste`, `destacar-links`, `espaco-maior`, `leitura-facil`, `reduzir-animacoes`). O tamanho do texto muda o `font-size` do `<html>` e, como o CSS usa `rem`, o site inteiro acompanha.
10. **Login.** `login.html` em duas colunas, com botão "Mostrar/Ocultar" senha e validação de e-mail e senha. Também tem o botão de tema e o painel de acessibilidade.
11. **Responsivo.** Abaixo de 992 px o menu vira botão (`aria-expanded`). As colunas do Bootstrap empilham sozinhas, e o carrossel muda a proporção da imagem.
12. **Correções WCAG.** Rodei o axe-core nas duas páginas, nos temas claro, escuro e alto contraste, com o formulário mostrando erros e com o painel aberto. Ele apontou três coisas: `role="group"` não pode ficar num `<figure>`, `role="dialog"` não pode ficar num `<aside>`, e os botões "A−/A+" tinham nome acessível diferente do texto visível. Corrigi e o resultado ficou em **0 violações** em todos os cenários.
13. **README** (este arquivo) e publicação no GitHub Pages.
14. **Fotos reais.** Troquei as ilustrações do hero, do carrossel e dos médicos por fotos gratuitas do Adobe Stock. Recortei e comprimi cada uma (o conjunto todo tem menos de 800 KB). A foto da pediatria tem um ajuste de `object-position` para não cortar os rostos no carrossel. Depois da troca, o axe-core continuou com 0 violações.

## Como rodar

Não precisa instalar nada. Baixe o repositório e abra o `index.html` no navegador. Se quiser um servidor local:

```bash
python -m http.server 8000
# depois abra http://localhost:8000
```

## Como acessar

- Site: https://portelateam.github.io/clinica-serena/
- Login: https://portelateam.github.io/clinica-serena/login.html
- Código: https://github.com/portelateam/clinica-serena
- Figma: https://www.figma.com/design/SQ1l8pUGT5Rl67EUnfGdb8
