# CLAUDE.md

Site estático do Ciência Plural (cienciaplural.com.br): jogos educativos de Ciências alinhados à BNCC.

## Como funciona

- HTML, CSS e JavaScript puros. Sem framework, sem etapa de build e sem dependências: os arquivos vão ao ar como estão.
- A Netlify publica a branch `main` a partir da raiz do repositório. Cada pull request gera uma prévia.
- O repositório é público, e tudo o que está nele pode ser baixado. Só entra aqui o que vai ao ar. Nunca coloque chaves de API, senhas ou outros segredos no código.
- Pastas e arquivos cujo nome começa com ponto, como `.claude/`, não são publicados no site. Arquivos internos do repositório ficam nesse tipo de pasta.

## Estrutura

- `index.html`: página inicial.
- `<jogo>/index.html`: página de cada jogo (codex-da-vida, energopolis, engenhoca, laboratorio-pixel, pixel-chef), com o jogo num iframe e o texto da página.
- `jogos/<jogo>/`: o jogo em si, aberto pelo iframe.
- `materiais/`: lista dos materiais; `materiais/<material>/` tem cada texto de estudo ou roteiro de aula.
- `sobre/`, `contato/`, `privacidade/`, `termos/`: páginas institucionais.
- `css/` e `js/`: arquivos compartilhados. `js/consent.js` é o banner de consentimento.
- `images/<jogo>/`: imagens de cada jogo. `images/og/`: imagens de compartilhamento.
- `images/marca/`: logo do menu e ícones. Na raiz, `favicon.ico`.
- Identidade: verde `#027F7F`, violeta `#3E328C`, coral `#E14157`, azul-tinta `#202144`, fundo creme `#FBF1DE`; Nunito nos títulos e Inter nos textos. As cores ficam nas variáveis de `css/style.css`. Sem emojis em títulos e seções; só as capas dos jogos têm emoji.
- Na raiz: `sitemap.xml`, `robots.txt`, `ads.txt` e `404.html`.
- `.claude/CLAUDE.md`: este arquivo.

## Como mudar o site

- Toda mudança entra por pull request, num branch próprio. Não faça push direto na `main`. O merge é feito pelo Claude, e só depois que a responsável pelo site conferir a prévia no celular e no computador e aprovar a mudança.
- Página de jogo nova segue a estrutura das páginas de jogo atuais; use uma delas como modelo.
- Toda página nova ou alterada precisa de title e meta description únicos, um só h1, canonical sem www (`https://cienciaplural.com.br/...`), og:image de 1200×630 e Schema.org em JSON-LD.
- Página nova ou alterada entra no `sitemap.xml` com o `lastmod` do dia.
- Imagens de conteúdo novas em WebP.
- Textos do site em português do Brasil, sem nomes de ferramentas de IA nem de processos internos. A palavra "gratuito" só se aplica aos jogos.

## Anúncios e consentimento

- O script do AdSense fica no `<head>` e carrega sem depender de consentimento. O banner de consentimento controla só o GA4.
- Nas páginas de jogo, o script do AdSense leva `tfcd=1`. Essas páginas não têm blocos de anúncio; se algum for incluído, leva `data-tag-for-age-treatment="1"`.
- Nenhum anúncio dentro da área do jogo ou colado a ela. Os jogos em `jogos/` não carregam AdSense.
