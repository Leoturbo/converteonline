# ConverteOnline

Plataforma de ferramentas online que rodam 100% no navegador (client-side).
Nenhum arquivo do usuário é enviado a servidores.

## Ferramentas

| Página | Função |
|---|---|
| `/` | Hub com todas as ferramentas |
| `/conversor-jpg` | Converter HEIC, PNG, WEBP → JPG |
| `/compressor-foto` | Comprimir foto para tamanho exato (ex: 200 KB) |
| `/foto-3x4` | Recortar foto 3x4, 5x7 e 2x2" |
| `/imagens-para-pdf` | Juntar imagens em um PDF |
| `/comprimir-pdf` | Reduzir tamanho de PDF |
| `/contador-caracteres` | Contador de caracteres e palavras |
| `/assinatura-email` | Gerador de assinatura de e-mail |

## Stack

[Astro](https://astro.build) (saída 100% estática, `output: 'static'`), sem
React/Vue/Tailwind. Layout comum em `src/layouts/Base.astro` e
`src/components/AdSlot.astro`; cada página em `src/pages/*.astro` contém só o
conteúdo único (hero, ferramenta, SEO, FAQ, schema JSON-LD). `styles.css` e
`shared.js` ficam em `public/`, servidos sem alteração. O JS de cada
ferramenta e o `shared.js` são incluídos com `is:inline` para o Astro não
processar/mover esses scripts. Bibliotecas (heic2any, jsPDF, pdf.js)
carregadas via CDN apenas quando usadas.

## Desenvolvimento

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run preview   # serve o build de dist/
```

## Deploy

Publicado na Vercel (detecta Astro automaticamente, build `astro build`,
output `dist/`), com deploy automático a cada push em `main` via integração
com o GitHub. Sitemap gerado por `@astrojs/sitemap` (`site` configurado em
`astro.config.mjs`); `politica-de-privacidade` fica de fora por ter
`noindex`.
