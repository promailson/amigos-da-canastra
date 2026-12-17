import { ICON_PROPS } from '../lib/icons'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { DAYS, wa } from '../lib/data'
import { Arrow, Ph } from './ui'

export function Route() {
  const [openDays, setOpenDays] = useState<Record<number, boolean>>({})
  const toggle = (i: number) => setOpenDays((s) => ({ ...s, [i]: !s[i] }))

  return (
    <section className="sec route" id="roteiro" aria-labelledby="roteiro-title">
      <div className="topo-bg" aria-hidden="true" />
      <div className="wrap relative">
        <div className="route-head rv">
          <p className="kicker">02 — Roteiro da expedição</p>
          <h2 className="h2" id="roteiro-title">
            Cada dia, uma nova aventura.
          </h2>
          <p className="lead">Conheça o caminho que vamos percorrer juntos.</p>
        </div>
        <div className="days">
          <div className="track" aria-hidden="true">
            <div className="track-fill" />
          </div>
          {DAYS.map((d, i) => {
            const open = !!openDays[i]
            const hid = `dia-${i + 1}`
            const bid = `prog-${i + 1}`
            return (
              <article
                key={hid}
                className={`day ${i % 2 ? 'alt' : ''} ${open ? 'is-open' : ''}`}
                aria-labelledby={hid}
              >
                <span className="day-marker" aria-hidden="true">
                  0{i + 1}
                </span>
                <div className="day-media rv-img">
                  <Ph
                    variant={d.variant}
                    sizes="(min-width: 900px) 50vw, 95vw"
                    {...(typeof d.photo === 'string' ? { tag: d.photo } : d.photo)}
                    plx
                    className="absolute inset-0"
                  />
                </div>
                <div className="day-info">
                  <p className="day-date">
                    {d.date}
                    {d.tag ? <span className="chip">{d.tag}</span> : null}
                  </p>
                  <h3 className="day-title" id={hid}>
                    {d.title}
                  </h3>
                  <p className="day-desc">{d.desc}</p>
                  <button
                    className="day-toggle"
                    type="button"
                    aria-expanded={open}
                    aria-controls={bid}
                    onClick={() => toggle(i)}
                  >
                    {open ? 'Ocultar programação' : 'Ver programação completa'}
                    <ChevronDown size={20} strokeWidth={2} aria-hidden />
                  </button>
                  <div className="day-body" id={bid}>
                    <div>
                      <ul className="prog">
                        {d.items.map((x, j) => {
                          const Icon = x.icon
                          return (
                            <li key={j}>
                              <span className={`t ${x.time ? '' : 'empty'}`}>{x.time}</span>
                              <Icon {...ICON_PROPS} />
                              <span className="x">{x.text}</span>
                            </li>
                          )
                        })}
                      </ul>
                      {d.note ? <p className="day-note">{d.note}</p> : null}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <div className="route-cta">
          <a className="btn btn-red btn-lg" href={wa.roteiro} target="_blank" rel="noopener" data-track="cta_roteiro">
            Quero viver essa aventura
            <Arrow />
          </a>
          <p>Horários sujeitos a ajustes pela organização</p>
        </div>
      </div>
    </section>
  )
}
