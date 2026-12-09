import { ICON_PROPS } from '../lib/icons'
import { Beer, Music, Radio, Shirt, Utensils, Waves, type LucideIcon } from 'lucide-react'
import { Arrow, Ph } from './ui'

const CATS: { title: string; icon: LucideIcon; items: string[] }[] = [
  { title: 'Gastronomia', icon: Utensils, items: ['3 cafés da manhã', '3 almoços', '2 jantares', 'Churrasco BBQ de encerramento'] },
  {
    title: 'Bebidas',
    icon: Beer,
    items: ['350 litros de chopp para o evento', 'Drinks na sexta-feira e no sábado', 'Refrigerantes', 'Água com gás e sem gás'],
  },
  {
    title: 'Estrutura off-road',
    icon: Radio,
    items: ['Rádios comunicadores', 'Assistência 4x4', 'Remoção do veículo até a cidade mais próxima', 'Apoio e instruções 4x4'],
  },
  { title: 'Kit participante', icon: Shirt, items: ['3 camisetas oficiais do evento'] },
  { title: 'Entretenimento', icon: Music, items: ['Banda sertaneja', 'Banda de rock', 'Festa de encerramento'] },
  { title: 'Passeios e atrações', icon: Waves, items: ['Entrada nas cachoeiras', 'Passeio de chalana'] },
]

export function Included() {
  return (
    <section className="sec inc on-sand" id="incluso" aria-labelledby="incluso-title">
      <div className="topo-bg dark" aria-hidden="true" />
      <div className="wrap relative">
        <div className="inc-head rv">
          <p className="kicker">04 — O que está incluso</p>
          <h2 className="h2" id="incluso-title">
            Você vive a aventura. Nós cuidamos dos detalhes.
          </h2>
          <p className="lead">Uma estrutura completa para aproveitar cada momento da expedição.</p>
        </div>
        <div className="inc-grid">
          <div className="inc-feature rv-img">
            <Ph variant="v-green" tag="Foto ilustrativa · pousada" plx />
            <div className="inc-feature-cap">
              <span className="mono">Hospedagem</span>
              <h3>2 diárias</h3>
              <p>em pousadas parceiras da expedição</p>
            </div>
          </div>
          {CATS.map((c, i) => {
            const Icon = c.icon
            return (
              <div className="inc-cat rv" key={c.title}>
                <div className="inc-cat-h">
                  <Icon {...ICON_PROPS} />
                  <h3>{c.title}</h3>
                  <span className="n">0{i + 1}</span>
                </div>
                <ul>
                  {c.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            )
          })}
          <div className="inc-cta rv">
            <p>Tudo isso a partir de</p>
            <strong>R$ 1.885,00</strong>
            <p>por pessoa · Bronze e Ouro com vagas</p>
            <a className="btn btn-red" href="#pacotes">
              Ver pacotes
              <Arrow size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
