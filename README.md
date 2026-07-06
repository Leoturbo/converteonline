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

HTML + CSS + JavaScript puro, sem build. Bibliotecas (heic2any, jsPDF, pdf.js)
carregadas via CDN apenas quando usadas.

## Deploy

Site estático — funciona em Vercel, Netlify ou GitHub Pages.
Na Vercel: importe o repositório, sem configuração extra (o `vercel.json` já ativa clean URLs).

## Antes de publicar

Substitua `converteonline.com.br` pelo domínio real em todos os arquivos:

```bash
grep -rl "SEU-DOMINIO" . | xargs sed -i 's/converteonline.com.br/seudominio.com/g'
```
