import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let instance: Lenis | null = null

/** Cria o Lenis e o sincroniza com o ticker do GSAP / ScrollTrigger. */
export function initLenis() {
  if (instance) return instance
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return null

  instance = new Lenis({
    lerp: 0.1,
    anchors: true, // o offset do header vem de scroll-padding-top (index.css)
    autoRaf: false,
  })
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  return instance
}

function raf(time: number) {
  instance?.raf(time * 1000)
}

export function destroyLenis() {
  gsap.ticker.remove(raf)
  instance?.destroy()
  instance = null
}

/** Pausa a rolagem suave enquanto um modal está aberto. */
export function lockScroll(lock: boolean) {
  if (!instance) return
  if (lock) instance.stop()
  else instance.start()
}

/** Rola até uma âncora (#id) (o header fixo é compensado por scroll-padding-top). */
export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash)
  if (!el) return
  history.replaceState(null, '', hash)
  if (instance) {
    instance.start()
    instance.scrollTo(el)
  } else {
    el.scrollIntoView({ behavior: 'auto', block: 'start' })
  }
}
