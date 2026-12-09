# Pix QR (PWA)
Gerador de QR Code Pix (BR Code estático). Instalável e 100% offline.

## Estrutura
- index.html: app (UI + lógica Pix + registro do SW + banner de instalação)
- manifest.json: nome, cores, ícones (any + maskable)
- sw.js: cache-first do app shell. Para atualizar, mude `CACHE` (ex.: pixqr-v2)
- lib/qrcode.js: qrcode-generator 1.4.4 (MIT), local para funcionar offline
- vercel.json: SW sem cache no CDN
- icons/: 192, 512, maskable, apple-touch, favicon

## Deploy no Vercel
1. Suba esta pasta num repositório GitHub (arquivos na raiz).
2. Vercel > Add New Project > importe o repositório (Framework: Other, sem build).
3. Abra a URL https no celular e instale (Chrome: Instalar app; iPhone: Compartilhar > Adicionar à Tela de Início).

## Atualizar versão
Altere `CACHE` em sw.js e faça o deploy. Na próxima abertura online o app atualiza.

## Testar offline
DevTools > Application > Service Workers > Offline, ou modo avião após o primeiro acesso.
