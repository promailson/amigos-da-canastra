import {
  BedDouble,
  Beer,
  Car,
  Coffee,
  Flag,
  Flame,
  MapPin,
  Mountain,
  Music,
  Ship,
  Sticker,
  Sun,
  Utensils,
  Waves,
  type LucideIcon,
} from 'lucide-react'

/* ---------- configuração (variáveis de ambiente) ---------- */
const env = import.meta.env

export const config = {
  whatsapp: String(env.VITE_WHATSAPP_NUMBER || '5535999563838').replace(/[^0-9A-Z_]/g, ''),
  heroVideoUrl: String(env.VITE_HERO_VIDEO_URL || ''),
  aftermovieUrl: String(env.VITE_AFTERMOVIE_URL || ''),
  showDepoimentos: env.VITE_SHOW_DEPOIMENTOS === 'true',
  showDestinosFotos: env.VITE_SHOW_DESTINOS_FOTOS === 'true',
  showGaleria: env.VITE_SHOW_GALERIA === 'true',
  showAftermovie: env.VITE_SHOW_AFTERMOVIE === 'true',
  showPatrocinadores: env.VITE_SHOW_PATROCINADORES === 'true',
}

export const INSTAGRAM_URL = 'https://www.instagram.com/expedicoesamigosdacanastra/'
export const WHATSAPP_DISPLAY = '(35) 99956-3838'

/* ---------- links de WhatsApp ---------- */
const MSG_GERAL =
  'Olá! Vim pelo site da 17ª Expedição 4x4 Amigos da Canastra — Delfinópolis & Peixoto. Tenho interesse em participar e gostaria de mais informações sobre as inscrições.'
const MSG_BRONZE =
  'Olá! Tenho interesse no pacote Bronze, com hospedagem no Zelito, no valor de R$ 1.885,00 por pessoa, para a 17ª Expedição 4x4 Amigos da Canastra. Gostaria de confirmar a disponibilidade e realizar minha inscrição.'
const MSG_OURO =
  'Olá! Tenho interesse no pacote Ouro, com hospedagem na Pousada do Ivan, no valor de R$ 2.385,00 por pessoa, para a 17ª Expedição 4x4 Amigos da Canastra. Gostaria de confirmar a disponibilidade e realizar minha inscrição.'

const link = (msg: string, origem: string) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`${msg}\n\n(origem: site · ${origem})`)}`

export const wa = {
  header: link(MSG_GERAL, 'header'),
  menu: link(MSG_GERAL, 'menu'),
  hero: link(MSG_GERAL, 'hero'),
  roteiro: link(MSG_GERAL, 'roteiro'),
  bronze: link(MSG_BRONZE, 'pacote-bronze'),
  ouro: link(MSG_OURO, 'pacote-ouro'),
  faq: link(MSG_GERAL, 'duvidas'),
  final: link(MSG_GERAL, 'cta-final'),
  barra: link(MSG_GERAL, 'barra-mobile'),
  footer: link(MSG_GERAL, 'rodape'),
}

/* ---------- navegação ---------- */
export const NAV = [
  { href: '#expedicao', label: 'A expedição' },
  { href: '#roteiro', label: 'Roteiro' },
  { href: '#incluso', label: 'O que está incluso' },
  { href: '#pacotes', label: 'Pacotes' },
  ...(config.showGaleria ? [{ href: '#galeria', label: 'Galeria' }] : []),
  { href: '#duvidas', label: 'Dúvidas' },
]

/* ---------- placeholders fotográficos ---------- */
export type Variant = 'v-earth' | 'v-green' | 'v-water' | 'v-night' | 'v-sand'

/** Foto real, em versões responsivas. `position` ajusta o recorte (`object-position`). */
export type Photo = { src: string; srcSet: string; sizes?: string; alt: string; position?: string }

/* ---------- roteiro ---------- */
export type ProgItem = { time: string; icon: LucideIcon; text: string }
export type Day = {
  date: string
  tag?: string
  title: string
  desc: string
  /** Foto real ou, enquanto ela não existe, a etiqueta do placeholder. */
  photo: string | Photo
  variant: Variant
  note?: string
  items: ProgItem[]
}

const it = (time: string, icon: LucideIcon, text: string): ProgItem => ({ time, icon, text })

export const DAYS: Day[] = [
  {
    date: '01 abr · Quinta-feira',
    tag: 'Pré-evento',
    title: 'O aquecimento da aventura',
    desc: 'Encontro e tradicional colagem de adesivos na Atama Motors.',
    photo: {
      src: '/img/colagem-adesivos-899.webp',
      srcSet: '/img/colagem-adesivos-640.webp 640w, /img/colagem-adesivos-899.webp 899w',
      alt: 'Carro 4x4 preto com o adesivo de número 16 da expedição, à noite, em um posto de combustível',
      position: '50% 62%',
    },
    variant: 'v-night',
    note: 'Horário a confirmar.',
    items: [
      it('', Sticker, 'Colagem dos adesivos oficiais da expedição'),
      it('', Beer, 'Chopp'),
      it('', Music, 'Música ao vivo'),
      it('', Utensils, 'Porções cobradas à parte'),
    ],
  },
  {
    date: '02 abr · Sexta-feira',
    title: 'A aventura começa',
    desc: 'Estradas de terra, cachoeiras e noite sertaneja.',
    photo: {
      src: '/img/comboio-cachoeiras-1200.webp',
      srcSet:
        '/img/comboio-cachoeiras-800.webp 800w, /img/comboio-cachoeiras-1200.webp 1200w, /img/comboio-cachoeiras-1800.webp 1800w',
      // Foto horizontal: no card vertical do desktop ela é exibida mais larga que o card.
      sizes: '(min-width: 900px) 83vw, 95vw',
      alt: 'Longo comboio de caminhonetes 4x4 em fila na estrada, com o carro da organização à frente',
      position: '62% 30%',
    },
    variant: 'v-earth',
    items: [
      it('06h00–07h30', Coffee, 'Café da manhã na Adega Caminho da Canastra'),
      it('07h40', Car, 'Saída sentido São João Batista do Glória'),
      it('', Car, 'Percurso pela BR-464'),
      it('', MapPin, 'Primeira parada em Ponte Alta'),
      it('', MapPin, "Segunda parada em Olhos d'Água, com acesso a banheiros"),
      it('', Mountain, 'Seguimos sentido Condomínio de Pedra'),
      it('13h30', Utensils, 'Almoço no Complexo Paraíso'),
      it('Tarde', Waves, 'Visitação às cachoeiras'),
      it('17h00', BedDouble, 'Chegada às pousadas'),
      it('20h30', Music, 'Festa sertaneja na Fazenda Jatobá'),
      it('', Utensils, 'Jantar com buffet Cássia Cláudia'),
      it('23h30', Flag, 'Encerramento do primeiro dia'),
    ],
  },
  {
    date: '03 abr · Sábado',
    title: 'Destino Peixoto',
    desc: 'Um dia de exploração, passeio de chalana, cachoeira e muito rock.',
    photo: {
      src: '/img/passeio-chalana-960.webp',
      srcSet:
        '/img/passeio-chalana-640.webp 640w, /img/passeio-chalana-960.webp 960w, /img/passeio-chalana-1400.webp 1400w',
      alt: 'Vista aérea de duas chalanas navegando em águas verdes entre morros cobertos de mata',
      position: '50% 72%',
    },
    variant: 'v-water',
    items: [
      it('07h00–08h00', Coffee, 'Café da manhã nas pousadas'),
      it('08h20', MapPin, 'Concentração no ponto de encontro'),
      it('Até 08h40', Car, 'Saída sentido Peixoto · percurso de 52 km'),
      it('12h00–13h30', Utensils, 'Almoço'),
      it('13h40', Ship, 'Embarque na chalana com destino à cachoeira · aprox. 1h20 de deslocamento'),
      it('', Waves, 'Permanência de aproximadamente 1h30 na cachoeira'),
      it('', Ship, 'Retorno à Pousada Chalé Rio Grande'),
      it('', Car, 'Retorno de carro até Delfinópolis · aprox. 1h30'),
      it('19h00', BedDouble, 'Previsão de chegada a Delfinópolis e retorno às pousadas'),
      it('21h00–00h00', Utensils, 'Jantar com buffet Adega Caminho da Canastra'),
      it('21h00–03h00', Music, 'Noite do Rock'),
    ],
  },
  {
    date: '04 abr · Domingo',
    title: 'Uma despedida à altura',
    desc: 'Gastronomia, descanso e confraternização.',
    photo: {
      src: '/img/encerramento-1200.webp',
      srcSet:
        '/img/encerramento-800.webp 800w, /img/encerramento-1200.webp 1200w, /img/encerramento-1800.webp 1800w',
      // Foto horizontal: no card vertical do desktop ela é exibida mais larga que o card.
      sizes: '(min-width: 900px) 83vw, 95vw',
      alt: 'Grupo da expedição reunido em frente ao painel do evento, segurando placas comemorativas',
      position: '45% 80%',
    },
    variant: 'v-sand',
    items: [
      it('08h00–10h00', Coffee, 'Café da manhã nas pousadas'),
      it('Manhã', Sun, 'Manhã livre'),
      it(
        '13h00–16h30',
        Flame,
        'Festa de encerramento na Fazenda Jatobá: churrasco BBQ com acompanhamentos, chopp, água e refrigerante',
      ),
      it('16h30', Flag, 'Encerramento oficial e liberação dos participantes'),
      it('17h00', Car, 'Saída dos guias'),
      it('', MapPin, 'Opções de retorno a Passos pela BR-464 ou pela balsa'),
    ],
  },
]

/* ---------- destinos ---------- */
export const DESTINOS: { n: string; title: string; sub: string; variant: Variant; tag: string; cls: string; plx?: boolean }[] = [
  { n: '01', title: 'Serra da Canastra', sub: 'Minas Gerais', variant: 'v-green', tag: 'Foto ilustrativa · aérea de drone', cls: 's1', plx: true },
  { n: '02', title: 'São João Batista do Glória', sub: 'Sexta · saída do comboio', variant: 'v-earth', tag: 'Foto ilustrativa', cls: 's2' },
  { n: '03', title: 'Condomínio de Pedra', sub: 'Sexta', variant: 'v-sand', tag: 'Foto ilustrativa', cls: 's3' },
  { n: '04', title: 'Complexo Paraíso', sub: 'Sexta · almoço e cachoeiras', variant: 'v-water', tag: 'Foto ilustrativa', cls: 's4' },
  { n: '05', title: 'Delfinópolis', sub: '20°20′38″ S · 46°51′14″ W', variant: 'v-night', tag: 'Foto ilustrativa', cls: 's5' },
  { n: '06', title: 'Peixoto', sub: 'Sábado · percurso de 52 km', variant: 'v-earth', tag: 'Foto ilustrativa', cls: 's6' },
  { n: '07', title: 'Rio Grande', sub: 'Sábado', variant: 'v-water', tag: 'Foto ilustrativa · panorâmica', cls: 's7', plx: true },
]

export const PERCURSO = [
  {
    day: 'Sexta · 02 abr',
    stops: [
      ['Adega Caminho da Canastra', 'Café · 06h00'],
      ['BR-464', 'Sentido Glória'],
      ['Ponte Alta', '1ª parada'],
      ["Olhos d'Água", '2ª parada'],
      ['Condomínio de Pedra', 'Passagem'],
      ['Complexo Paraíso', 'Almoço · 13h30'],
      ['Pousadas', '17h00'],
    ],
  },
  {
    day: 'Sábado · 03 abr',
    stops: [
      ['Ponto de encontro', '08h20'],
      ['Peixoto', '52 km'],
      ['Chalana', '13h40 · ~1h20'],
      ['Cachoeira', '~1h30'],
      ['Pousada Chalé Rio Grande', 'Retorno'],
      ['Delfinópolis', '~19h00'],
    ],
  },
]

/* ---------- pacotes esgotados ---------- */
/* ---------- pacotes com vaga ---------- */
export const AVAILABLE = [
  { id: 'bronze', name: 'Bronze', stay: 'Zelito', price: 'R$ 1.885,00', inst: '4x de R$ 471,25 no Pix', href: wa.bronze },
  { id: 'ouro', name: 'Ouro', stay: 'Pousada do Ivan', price: 'R$ 2.385,00', inst: '4x de R$ 596,25 no Pix', href: wa.ouro },
]

export const SOLD = [
  ['Plus', 'Jatobá', 'R$ 2.405,00'],
  ['Ouro', 'Jatobá', 'R$ 2.205,00'],
  ['Ouro', 'Acqualume', 'R$ 2.385,00'],
  ['Ouro', 'Céu Canastra', 'R$ 2.385,00'],
  ['Prata', 'Zelito', 'R$ 1.905,00'],
  ['Prata', 'Céu Canastra', 'R$ 1.905,00'],
  ['Bronze', 'Gabriel', 'R$ 1.755,00'],
]

/* ---------- galeria ---------- */
export const GALLERY: { cat: string; caption: string; variant: Variant; cls: string }[] = [
  { cat: 'Comboios 4x4', caption: 'Comboio de veículos 4x4 cruzando a serra', variant: 'v-earth', cls: 'g-big' },
  { cat: 'Estradas e trilhas', caption: 'Estrada de terra entre os chapadões', variant: 'v-sand', cls: 'g-t' },
  { cat: 'Cachoeiras', caption: 'Parada para banho de cachoeira', variant: 'v-water', cls: '' },
  { cat: 'Paisagens aéreas', caption: 'Vista aérea da Serra da Canastra', variant: 'v-green', cls: 'g-w' },
  { cat: 'Participantes', caption: 'Participantes no ponto de encontro', variant: 'v-earth', cls: '' },
  { cat: 'Famílias', caption: 'Famílias reunidas durante a expedição', variant: 'v-green', cls: 'g-t' },
  { cat: 'Gastronomia', caption: 'Churrasco BBQ de encerramento', variant: 'v-sand', cls: '' },
  { cat: 'Shows', caption: 'Noite do Rock', variant: 'v-night', cls: 'g-w' },
  { cat: 'Bastidores', caption: 'Equipe de apoio e assistência 4x4', variant: 'v-green', cls: '' },
  { cat: 'Confraternização', caption: 'Brinde entre amigos no fim do dia', variant: 'v-night', cls: '' },
]

/* ---------- FAQ ---------- */
export type Faq = { q: string; a: string; link?: string; after?: string }
export const FAQ: Faq[] = [
  { q: 'Preciso ter um veículo 4x4?', a: 'A expedição é feita para quem ama o off-road e percorre estradas de terra. Para confirmar se o seu veículo é adequado,', link: 'fale com a organização pelo WhatsApp' },
  { q: 'Posso participar sem experiência em off-road?', a: 'O pacote inclui apoio e instruções 4x4, além de rádios comunicadores e assistência durante o percurso. Para avaliar o seu caso,', link: 'converse com a organização' },
  { q: 'Posso levar minha família e crianças?', a: 'A expedição reúne amigos e famílias. Detalhes sobre a participação de crianças são tratados diretamente com a organização:', link: 'fale pelo WhatsApp' },
  { q: 'A hospedagem está inclusa?', a: 'Sim. O pacote inclui 2 diárias em pousadas. Nos pacotes com vaga, a hospedagem é no Zelito (Bronze) ou na Pousada do Ivan (Ouro).' },
  { q: 'Como funciona o pagamento?', a: 'Em 4 parcelas via Pix: entrada no ato da inscrição, 2ª parcela em 30 de janeiro, 3ª em 28 de fevereiro e 4ª em 30 de março. O pagamento integral deve ser feito até 01 de abril de 2027.' },
  { q: 'O combustível está incluso?', a: 'O combustível não faz parte da lista de itens inclusos. Para confirmar,', link: 'fale com a organização' },
  { q: 'O que acontece se meu veículo apresentar problemas?', a: 'A expedição conta com assistência 4x4 e inclui a remoção do veículo até a cidade mais próxima.' },
  { q: 'Preciso levar algum equipamento específico?', a: 'Os rádios comunicadores são fornecidos pela organização. Para a lista de itens recomendados,', link: 'fale pelo WhatsApp' },
  { q: 'O roteiro pode sofrer alterações?', a: 'Para informações atualizadas sobre o roteiro e os horários,', link: 'consulte a organização' },
  { q: 'Como faço minha inscrição?', a: 'As inscrições são feitas exclusivamente pelo WhatsApp, com atendimento direto da organização.', link: 'Iniciar conversa' },
  { q: 'Qual é a política de cancelamento?', a: 'A política de cancelamento é informada pela organização no momento da inscrição.', link: 'Fale pelo WhatsApp', after: ' para conhecer as condições.' },
]
