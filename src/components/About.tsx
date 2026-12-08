import type { Variant } from '../lib/data'
import { Ph } from './ui'

const PILLARS: { title: string; text: string; variant: Variant; tag: string }[] = [
  {
    title: 'Aventura off-road',
    text: 'Estradas de terra, paisagens surpreendentes e a liberdade de explorar novos caminhos.',
    variant: 'v-earth',
    tag: 'Foto ilustrativa · comboio na estrada de terra',
  },
  {
    title: 'Natureza exuberante',
    text: 'Cachoeiras, águas cristalinas e cenários incríveis da Serra da Canastra.',
    variant: 'v-water',
    tag: 'Foto ilustrativa · cachoeira na Canastra',
  },
  {
    title: 'Gastronomia',
    text: 'Refeições especiais, churrasco BBQ e momentos de confraternização.',
    variant: 'v-sand',
    tag: 'Foto ilustrativa · churrasco BBQ',
  },
  {
    title: 'Música e diversão',
    text: 'Noites de sertanejo, rock e encontros entre amigos.',
    variant: 'v-night',
    tag: 'Foto ilustrativa · show ao vivo',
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
                <Ph variant={p.variant} tag={p.tag} plx className="absolute inset-0" />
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
