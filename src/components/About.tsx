import type { Photo, Variant } from '../lib/data'
import { Ph } from './ui'

/** Cada pilar usa a foto real (`photo`) ou, enquanto ela não existe, o placeholder com `tag`. */
const PILLARS: { title: string; text: string; variant: Variant; tag?: string; photo?: Photo }[] = [
  {
    title: 'Aventura off-road',
    text: 'Estradas de terra, paisagens surpreendentes e a liberdade de explorar novos caminhos.',
    variant: 'v-earth',
    photo: {
      src: '/img/comboio-estrada-960.webp',
      srcSet:
        '/img/comboio-estrada-640.webp 640w, /img/comboio-estrada-960.webp 960w, /img/comboio-estrada-1400.webp 1400w',
      alt: 'Comboio de caminhonetes 4x4 em fila numa estrada de terra cercada de mata, com o carro da organização à frente',
    },
  },
  {
    title: 'Natureza exuberante',
    text: 'Cachoeiras, águas cristalinas e cenários incríveis da Serra da Canastra.',
    variant: 'v-water',
    photo: {
      src: '/img/cachoeira-canastra-960.webp',
      srcSet:
        '/img/cachoeira-canastra-640.webp 640w, /img/cachoeira-canastra-960.webp 960w, /img/cachoeira-canastra-1400.webp 1400w',
      alt: 'Vista aérea de uma cachoeira entre morros verdes, com banhistas na água rasa e dois bares flutuantes',
      position: '50% 45%',
    },
  },
  {
    title: 'Gastronomia',
    text: 'Refeições especiais, churrasco BBQ e momentos de confraternização.',
    variant: 'v-sand',
    photo: {
      src: '/img/churrasco-bbq-1440.webp',
      srcSet:
        '/img/churrasco-bbq-960.webp 960w, /img/churrasco-bbq-1440.webp 1440w, /img/churrasco-bbq-2000.webp 2000w',
      // Foto horizontal em card vertical: ela é exibida bem mais larga que o card.
      sizes: '(min-width: 900px) 129vw, 258vw',
      alt: 'Picanha, costela e linguiça assando na grelha sobre brasas, em um rancho iluminado à noite',
      position: '40% 50%',
    },
  },
  {
    title: 'Música e diversão',
    text: 'Noites de sertanejo, rock e encontros entre amigos.',
    variant: 'v-night',
    photo: {
      src: '/img/noite-do-rock-1200.webp',
      srcSet:
        '/img/noite-do-rock-800.webp 800w, /img/noite-do-rock-1200.webp 1200w, /img/noite-do-rock-1600.webp 1600w',
      // Foto horizontal: no recorte vertical do mobile ela é exibida bem mais larga que o card.
      sizes: '(min-width: 900px) 62vw, 194vw',
      alt: 'Grupo de participantes com camisetas pretas de rock posando e comemorando em frente ao painel da expedição, com palco iluminado ao fundo',
      position: '85% 50%',
    },
  },
]

export function About() {
  return (
    <section className="sec about on-sand" id="expedicao" aria-labelledby="sobre-title">
      <div className="topo-bg dark" aria-hidden="true" />
      <div className="wrap relative">
        <div className="about-head rv">
          <div>
            <p className="kicker">01 — A expedição</p>
            <h2 className="h2" id="sobre-title">
              Muito mais que uma expedição 4x4.
            </h2>
          </div>
          <p className="lead">
            Uma experiência que reúne amigos, famílias e apaixonados pelo off-road para explorar algumas das paisagens
            mais incríveis da Serra da Canastra. Entre estradas de terra, cachoeiras, travessias e momentos de
            confraternização, cada trecho do caminho faz parte da aventura.
          </p>
        </div>
        <ul className="pillars">
          {PILLARS.map((p, i) => (
            <li className="pillar" key={p.title}>
              <div className="pillar-media rv-img">
                <Ph
                  variant={p.variant}
                  tag={p.tag}
                  sizes="(min-width: 900px) 58vw, 116vw"
                  {...p.photo}
                  plx
                  className="absolute inset-0"
                />
                <div className="pillar-cap">
                  <span className="pillar-num">0{i + 1} / 04</span>
                  <h3>{p.title}</h3>
                </div>
              </div>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
