import * as Dialog from '@radix-ui/react-dialog'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV, wa } from '../lib/data'
import { lockScroll, scrollToHash } from '../lib/lenis'
import { WaIcon } from './ui'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    // Seção ativa: a última do menu cujo topo já passou de 35% da tela.
    // Seções sem item próprio herdam o item anterior (destinos → roteiro, aftermovie → galeria, ou pacotes com a galeria oculta).
    const targets = NAV.map((n) => document.querySelector<HTMLElement>(n.href))
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > 40)
      const line = window.innerHeight * 0.35
      let current: string | null = null
      targets.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) current = NAV[i].href
      })
      // No fim da página, a última seção do menu fica ativa.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = NAV[NAV.length - 1].href
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => lockScroll(open), [open])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <header className={`hdr ${scrolled || open ? 'is-solid' : ''}`}>
        <div className="hdr-in">
          <a className="hdr-logo" href="#topo" aria-label="Expedição 4x4 Amigos da Canastra — início">
            <img src="/img/logo.webp" width={520} height={529} alt="Expedição 4x4 Amigos da Canastra" />
          </a>
          <nav className="hdr-nav" aria-label="Principal">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={active === n.href ? 'is-active' : undefined}
                aria-current={active === n.href ? 'location' : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-red hdr-cta" href={wa.header} target="_blank" rel="noopener" data-track="cta_header">
            Garanta sua vaga
          </a>
          <Dialog.Trigger className="burger" aria-label="Abrir menu">
            MENU
            <Menu size={22} strokeWidth={2} aria-hidden />
          </Dialog.Trigger>
        </div>
      </header>

      <Dialog.Portal>
        <Dialog.Content
          className="mnav"
          aria-describedby={undefined}
          data-lenis-prevent
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <Dialog.Title className="sr">Menu</Dialog.Title>
          <div className="topo-bg" aria-hidden="true" />
          <div className="mnav-top">
            <img src="/img/logo.webp" width={520} height={529} alt="Expedição 4x4 Amigos da Canastra" />
            <Dialog.Close className="mnav-close" aria-label="Fechar menu">
              <X size={22} strokeWidth={2} aria-hidden />
            </Dialog.Close>
          </div>
          <ul className="mnav-list">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={active === n.href ? 'is-active' : undefined}
                  aria-current={active === n.href ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    setOpen(false)
                    requestAnimationFrame(() => scrollToHash(n.href))
                  }}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mnav-foot">
            <a className="btn btn-wa btn-lg" href={wa.menu} target="_blank" rel="noopener" data-track="cta_menu">
              <WaIcon />
              Garanta sua vaga
            </a>
            <p className="mnav-meta">02—04 abr 2027 · Delfinópolis &amp; Peixoto · MG</p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
