import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'
import { config, DESTINOS, PERCURSO } from '../lib/data'
import { Ph } from './ui'

export function Destinations() {
  // Carrossel no mobile; no desktop (≥900px) o Embla é desativado e a lista vira grid editorial.
  const [viewportRef, embla] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
    breakpoints: { '(min-width: 900px)': { active: false } },
  })
  const [selected, setSelected] = useState(0)
  const [snaps, setSnaps] = useState<number[]>([])

  const sync = useCallback(() => {
    if (!embla) return
    setSnaps(embla.scrollSnapList())
    setSelected(embla.selectedScrollSnap())
  }, [embla])

  useEffect(() => {
    if (!embla) return
    sync()
    embla.on('select', sync).on('reInit', sync)
    return () => {
      embla.off('select', sync).off('reInit', sync)
    }
  }, [embla, sync])

  return (
    <section className="sec dest" id="destinos" aria-labelledby="destinos-title">
      <div className="wrap relative">
        <div className="dest-head rv">
          <div>
            <p className="kicker">03 — Destinos e paisagens</p>
            <h2 className="h2" id="destinos-title">
              O caminho também é o destino.
            </h2>
          </div>
          <p className="lead">Da Serra da Canastra ao Rio Grande: os lugares que fazem parte da 17ª expedição.</p>
        </div>
        {config.showDestinosFotos ? (
          <>
            <p className="swipe-hint" aria-hidden="true">
              ← Arraste para explorar →
            </p>
            <div className="dest-viewport" ref={viewportRef}>
              <ul className="dest-list" aria-label="Destinos da expedição">
                {DESTINOS.map((d) => (
                  <li className={`dest-item ${d.cls} rv-img`} key={d.n}>
                    <Ph variant={d.variant} tag={d.tag} plx={d.plx} />
                    <div className="dest-cap">
                      <span>{d.n}</span>
                      <h3>{d.title}</h3>
                      <p>{d.sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : null}
        {snaps.length > 1 ? (
          <div className="dest-dots" role="group" aria-label="Navegar pelos destinos">
            {snaps.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ir para o destino ${i + 1}`}
                aria-current={i === selected}
                onClick={() => embla?.scrollTo(i)}
              />
            ))}
          </div>
        ) : null}
        <div className="rstrip rv">
          <div className="rstrip-head">
            <h3>O percurso</h3>
            <p>Representação conceitual · sem escala · não utilizar para navegação</p>
          </div>
          {PERCURSO.map((leg) => (
            <div className="leg" key={leg.day} data-lenis-prevent-horizontal>
              <p className="leg-day">{leg.day}</p>
              <ol className="stops">
                {leg.stops.map(([name, sub]) => (
                  <li key={name}>
                    {name}
                    <small>{sub}</small>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
