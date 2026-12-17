# 17ª Expedição 4x4 Amigos da Canastra — landing page

Landing page estática (sem backend) da 17ª Expedição 4x4 Amigos da Canastra, Delfinópolis & Peixoto, 02 a 04 de abril de 2027.

## Stack

- React 19 + Vite + TypeScript
- Tailwind CSS 4 (tokens do design em `@theme`, componentes em `src/index.css`)
- GSAP + ScrollTrigger: entrada do hero, revelações, parallax, contadores, trilha do roteiro (`src/lib/motion.ts`)
- Lenis: rolagem suave sincronizada com o ticker do GSAP (`src/lib/lenis.ts`)
- Embla Carousel: destinos no mobile (vira grid no desktop) e o lightbox da galeria
- Lucide React: ícones
- Radix UI: menu mobile, lightbox e vídeo (`Dialog`) e FAQ (`Accordion`)

Todas as animações respeitam `prefers-reduced-motion`.

## Rodando

```bash
npm install
npm run dev
```

Build de produção em `dist/`:

```bash
npm run build
```

## Configuração

Copie `.env.example` para `.env.local` e preencha:

| Variável | Uso |
| --- | --- |
| `VITE_WHATSAPP_NUMBER` | Número da organização, só dígitos com DDI (ex.: `5535999999999`). Todos os CTAs montam o link `wa.me` com mensagem pronta e a origem do clique. |
| `VITE_HERO_VIDEO_URL` | Vídeo de fundo do hero (opcional). |
| `VITE_AFTERMOVIE_URL` | Aftermovie aberto pelo botão de play (opcional; vazio mostra "Aftermovie em breve"). |
| `VITE_SHOW_DEPOIMENTOS` | `true` para exibir a seção de depoimentos. |
| `VITE_SHOW_PATROCINADORES` | `true` para exibir a seção de patrocinadores. |
| `VITE_SHOW_DESTINOS_FOTOS` | `true` para exibir os cards com fotos em Destinos e paisagens. |
| `VITE_SHOW_GALERIA` | `true` para exibir a seção Edições anteriores (galeria) e o item no menu. |
| `VITE_SHOW_AFTERMOVIE` | `true` para exibir a seção Aftermovie. |

Na Vercel, cadastre as mesmas variáveis em Project Settings › Environment Variables.

## Conteúdo

- Textos, roteiro, destinos, pacotes, galeria e FAQ ficam em `src/lib/data.ts`.
- Fotos: as imagens identificadas como "Foto ilustrativa" são placeholders. O componente `Ph` (`src/components/ui.tsx`) aceita `src` para trocar pelo arquivo real (coloque as imagens em `public/img/`).
- Depoimentos e patrocinadores ainda têm marcadores `[Nome]`, `[Logo]` etc. e estão ocultos por padrão.
- Rodapé: regulamento, termos e privacidade abrem em modal (desktop) ou sheet (mobile) com textos de EXEMPLO em `src/components/Legal.tsx` — revisar com a organização antes de publicar.

## Deploy na Vercel

O projeto já tem `vercel.json` (framework Vite, cache longo para `/assets`, cabeçalhos básicos de segurança). Importe o repositório na Vercel ou rode `vercel` na raiz; o build é `npm run build` e a saída `dist`.
