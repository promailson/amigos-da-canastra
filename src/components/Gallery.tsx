import * as Dialog from '@radix-ui/react-dialog'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { GALLERY } from '../lib/data'
import { lockScroll } from '../lib/lenis'
import { Ph } from './ui'

const pad = (x: number) => String(x).padStart(2, '0')

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const open = index !== null

  useEffect(() => lockScroll(open), [open])

  return (
    <section className="sec gal" id="galeria" aria-labelledby="galeria-title">
      <div className="topo-bg" aria-hidden="true" />
      <div className="wrap relative">
        <div className="gal-head rv">
          <div>
            <p className="kicker">06 — Edições anteriores</p>
            <h2 className="h2" id="galeria-title">
              Quem vive, entende. Quem conhece, volta.
            </h2>
          </div>
          <p className="lead">
            Comboios, trilhas, cachoeiras, famílias e muita confraternização: um pouco do que já vivemos juntos.
          </p>
        </div>
        <div className="gal-grid">
          {GALLERY.map((g, i) => (
            <button
              key={g.cat}
              className={`g-item rv-img ${g.cls}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Abrir foto ${i + 1} de ${GALLERY.length}: ${g.cat}`}
            >
              <Ph as="span" variant={g.variant} />
              <span className="gl">{g.cat}</span>
            </button>
          ))}
        </div>
        <p className="gal-note">Placeholders · material ilustrativo até o envio das fotos oficiais</p>
      </div>

      <Dialog.Root open={open} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          {index !== null ? <Lightbox start={index} /> : null}
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}

function Lightbox({ start }: { start: number }) {
  const [viewportRef, embla] = useEmblaCarousel({ loop: true, startIndex: start, duration: 24 })
  const [current, setCurrent] = useState(start)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!embla) return
    const onSelect = () => setCurrent(embla.selectedScrollSnap())
    embla.on('select', onSelect)
    return () => {
      embla.off('select', onSelect)
    }
  }, [embla])

  const prev = useCallback(() => embla?.scrollPrev(), [embla])
  const next = useCallback(() => embla?.scrollNext(), [embla])

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prev()
    else if (e.key === 'ArrowRight') next()
  }

  const cur = GALLERY[current]

  return (
    <Dialog.Content
      ref={contentRef}
      className="lb"
      aria-describedby={undefined}
      onKeyDown={onKey}
      onOpenAutoFocus={(e) => {
        e.preventDefault()
        contentRef.current?.focus()
      }}
      tabIndex={-1}
      data-lenis-prevent
    >
      <div className="lb-top">
        <Dialog.Title>
          <span aria-live="polite">
            {pad(current + 1)} / {pad(GALLERY.length)}
          </span>
          <span className="sr"> · Galeria de fotos</span>
        </Dialog.Title>
        <Dialog.Close className="icon-btn" aria-label="Fechar galeria">
          <X size={22} strokeWidth={2} aria-hidden />
        </Dialog.Close>
      </div>
      <div className="lb-stage">
        <button className="icon-btn lb-nav" type="button" aria-label="Foto anterior" onClick={prev}>
          <ChevronLeft size={22} strokeWidth={2} aria-hidden />
        </button>
        <div className="lb-viewport" ref={viewportRef}>
          <div className="lb-track">
            {GALLERY.map((g, i) => (
              <div
                className="lb-slide"
                key={g.cat}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} de ${GALLERY.length}`}
              >
                <div className="lb-frame">
                  <Ph variant={g.variant} tag={`Foto ilustrativa · ${g.cat}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <button className="icon-btn lb-nav" type="button" aria-label="Próxima foto" onClick={next}>
          <ChevronRight size={22} strokeWidth={2} aria-hidden />
        </button>
      </div>
      <p className="lb-cap">
        <small>{cur.cat}</small>
        {cur.caption}
      </p>
      <div className="lb-mnav">
        <button className="icon-btn" type="button" aria-label="Foto anterior" onClick={prev}>
          <ChevronLeft size={22} strokeWidth={2} aria-hidden />
        </button>
        <button className="icon-btn" type="button" aria-label="Próxima foto" onClick={next}>
          <ChevronRight size={22} strokeWidth={2} aria-hidden />
        </button>
      </div>
    </Dialog.Content>
  )
}
