# 『𝕽𝕯』ᴰᵉᵛ — Rudson · Portfólio

[![GitHub Pages](https://img.shields.io/github/deployments/Rudson2225/Rudson2225.github.io/github-pages?label=GitHub%20Pages&logo=github)](https://github.com/Rudson2225/Rudson2225.github.io/deployments)

Portfólio pessoal de **Rudson**, desenvolvedor em formação com foco em backend, APIs, sistemas e projetos práticos.

**Site publicado:** [https://rudson2225.github.io/](https://rudson2225.github.io/) — disponível via GitHub Pages.

## Sobre o projeto

Single page responsiva e acessível, construída com HTML5, CSS3 e JavaScript puro — sem frameworks, sem build e sem dependências externas.

### Identidade

Marca visual: **『𝕽𝕯』ᴰᵉᵛ** — aplicada na navbar, hero, footer e favicon. O nome **Rudson** permanece nos textos pessoais.

### Seções

- **Hero** — apresentação com terminal estilizado e badges técnicos
- **Sobre** — perfil com painel de foco atual
- **Tecnologias** — cards organizados por categoria com descrições
- **Projetos** — DevHub API em destaque com arquitetura, Minecraft Launcher e IA e Robótica
- **Processo** — abordagem de desenvolvimento em 5 etapas
- **Engenharia** — diagrama de Clean Architecture e áreas de interesse
- **Contato** — chamada para conhecer os projetos no GitHub
- **Footer** — créditos e link para o GitHub

## Tecnologias

- **HTML5** — semântico e acessível (ARIA, foco visível, navegação por teclado)
- **CSS3** — variáveis CSS, grid, flexbox, animações suaves, `prefers-reduced-motion`
- **JavaScript (ES6)** — menu mobile, navegação suave, animações de entrada via `IntersectionObserver` e indicador de seção ativa

## Estrutura

```
00.Portfolio/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── img/
│       └── favicon.svg
├── README.md
├── LICENSE
├── robots.txt
├── sitemap.xml
└── .gitignore
```

## Como executar localmente

Não há dependências nem build. Basta abrir o `index.html` no navegador, ou servir a pasta com qualquer servidor estático:

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx serve .
```

Depois acesse `http://localhost:8000`.

## Como publicar no GitHub Pages

1. Envie este diretório para o repositório `Rudson2225/Rudson2225.github.io`.
2. No GitHub, vá em **Settings → Pages**.
3. Em **Source**, selecione a branch `main` e a pasta `/ (root)`.
4. Salve. O site estará disponível em `https://rudson2225.github.io/`.

## Como personalizar

Todas as alterações são feitas diretamente nos arquivos do projeto — não há etapa de build.

### Nome e textos

Edite `index.html`:

- `<title>`, `meta name="description"`, `meta name="author"` e as tags `og:` no `<head>` (título, descrição e `og:site_name`);
- textos do hero, da seção **Sobre** e do rodapé (`footer__copy`, atualmente `© Rudson`);
- marca visual `『𝕽𝕯』ᴰᵉᵛ` na navbar, no hero, no rodapé e em `assets/img/favicon.svg`.

### Links

Em `index.html`, substitua as URLs `https://github.com/Rudson2225` (hero, contato e rodapé), o link do projeto `https://github.com/Rudson2225/devhub-api` e o `og:url` (`https://rudson2225.github.io/`). Se o endereço do site mudar, atualize também a `Sitemap:` em `robots.txt`, a `<loc>` em `sitemap.xml` e os badges deste README.

### Projetos

A seção **Projetos** é formada por blocos `<article class="project-card">` em `index.html`. Para trocar um projeto, edite o título, a descrição, os `tech-badge`, o texto de CI e o link `Ver no GitHub` dentro do bloco correspondente. Para adicionar outro, duplique um bloco e ajuste os conteúdos; as classes de layout já existem em `assets/css/style.css`.

### Cores e aparência

As variáveis estão no bloco `:root` de `assets/css/style.css`. Altere os valores para trocar o tema sem mexer no restante do CSS:

| Variável | Uso |
| --- | --- |
| `--bg-primary`, `--bg-secondary` | fundo geral e seções |
| `--surface`, `--surface-hover` | cards e estados de hover |
| `--border` | bordas |
| `--text-primary`, `--text-secondary` | textos principal e secundário |
| `--accent`, `--accent-soft` | cor de destaque e fundo suave |
| `--success`, `--warning` | estados de sucesso e aviso |
| `--font-display`, `--font-body`, `--font-mono` | tipografias |
| `--container`, `--section-y`, `--header-h` | largura e espaçamento do layout |
| `--radius`, `--radius-sm` | arredondamento |
| `--ease`, `--duration` | animações |

Se mudar `--bg-primary`, atualize também o `theme-color` em `index.html` para manter a barra do navegador coerente. Respeite o contraste entre texto e fundo.

## Licença

Distribuído sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para o texto completo. Copyright © 2026 Rudson.

## Acessibilidade e performance

- HTML semântico com hierarquia correta de headings
- Contraste adequado e foco visível para navegação por teclado
- `aria-label` em controles de ícones e navegação
- Sem bibliotecas pesadas, sem imagens grandes, sem requisições externas
- Respeita `prefers-reduced-motion`

## Projetos e presença profissional

- [Portfólio online](https://rudson2225.github.io/)
- [Perfil no GitHub](https://github.com/Rudson2225)
- [DevHub API — projeto backend em C# e .NET](https://github.com/Rudson2225/devhub-api)
- [RDVEX — site institucional](https://github.com/Rudson2225/rdvex-site)
- [LinkedIn — trajetória profissional](https://www.linkedin.com/in/rudson-paulo-22ba00381/)

Este repositório documenta o site pessoal. Para instruções de execução e arquitetura dos demais projetos, consulte seus respectivos READMEs.
