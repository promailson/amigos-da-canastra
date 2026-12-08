import { ICON_PROPS } from '../lib/icons'
import { BedDouble, Beer, Music, Sun, Utensils, type LucideIcon } from 'lucide-react'

import { RINGS } from './rings'

const ROWS: { n: number; unit?: string; title: string; sub: string; icon: LucideIcon }[] = [
  { n: 3, title: 'Dias de aventura', sub: '02, 03 e 04 de abril', icon: Sun },
  { n: 2, title: 'Noites de hospedagem', sub: 'Diárias em pousadas', icon: BedDouble },
  { n: 2, title: 'Shows ao vivo', sub: 'Sertanejo e rock', icon: Music },
  { n: 8, title: 'Refeições inclusas', sub: '3 cafés · 3 almoços · 2 jantares', icon: Utensils },
  { n: 350, unit: 'L', title: 'De chopp', sub: 'Para todo o evento', icon: Beer },
]

export function Stats() {
  return (
    <section className="sec stats" id="numeros" aria-labelledby="numeros-title">
      <div className="tracks" aria-hidden="true" />
      <div className="tracks b" aria-hidden="true" />
      <div className="wrap relative">
        <div className="st-head">
          <p className="kicker" id="numeros-title">
            A expedição em números
          </p>
          <p className="st-coord">Serra da Canastra · MG — 02 → 04 abr 2027</p>
        </div>
        <div className="st-layout">
          <div className="st-lead">
            <svg className="st-rings" viewBox="0 0 400 400" aria-hidden="true">
              <g fill="none" stroke="#BD793D" strokeWidth="1.2">
                {RINGS.map((r, i) => (
                  <path key={i} d={r.d} strokeOpacity={r.o} />
                ))}
              </g>
              <circle cx="200" cy="200" r="3" fill="#D82E19" />
            </svg>
            <div className="st-lead-n">
              <span data-count="17">17</span>
              <sup>ª</sup>
            </div>
            <p className="st-lead-l">Edição</p>
            <p className="st-lead-d">Da Expedição 4x4 Amigos da Canastra, desta vez rumo a Delfinópolis &amp; Peixoto.</p>
          </div>
          <ol className="st-list">
            {ROWS.map((r, i) => {
              const Icon = r.icon
              return (
                <li className="st-row" key={r.title}>
                  <span className="st-idx" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="st-num">
                    <span data-count={r.n}>{r.n}</span>
                    {r.unit ? <small>{r.unit}</small> : null}
                  </div>
                  <div className="st-txt">
                    <strong>{r.title}</strong>
                    <span>{r.sub}</span>
                  </div>
                  <Icon className="st-ico" {...ICON_PROPS} />
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
