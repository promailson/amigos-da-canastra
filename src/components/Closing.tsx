import { ICON_PROPS } from '../lib/icons'
import { Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { config, INSTAGRAM_URL, NAV, WHATSAPP_DISPLAY, wa } from '../lib/data'
import { LegalLinks } from './Legal'
import { Arrow, Brand, IgIcon, Ph, WaIcon } from './ui'

/* ---------- depoimentos (oculto até haver conteúdo real) ---------- */
export function Testimonials() {
  if (!config.showDepoimentos) return null
  const variants = ['v-earth', 'v-green', 'v-water'] as const
  return (
    <section className="sec dep on-sand" id="depoimentos" aria-labelledby="dep-title">
      <div className="wrap">
        <p className="kicker">Depoimentos</p>
        <h2 className="h2" id="dep-title">
          Histórias de quem já viveu essa aventura.
        </h2>
        <ul className="dep-list">
          {variants.map((v) => (
            <li className="dep-item rv" key={v}>
              <blockquote>[Relato real do participante]</blockquote>
              <div className="dep-who">
                <Ph as="span" variant={v} />
                <span>
                  <b>[Nome]</b>
                  <small>[Cidade] · [Edição]</small>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- CTA final ---------- */
export function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-title">
      <Ph variant="v-earth" plx />
      <div className="tracks" aria-hidden="true" />
      <div className="tracks b" aria-hidden="true" />
      <div className="final-shade" aria-hidden="true" />
      <span className="ph-tag" aria-hidden="true">
        Foto ilustrativa · comboio 4x4 na estrada de terra
      </span>
      <div className="final-in">
        <Brand className="brand-final" />
        <h2 className="final-title rv" id="final-title">
          A próxima aventura começa onde o <em>asfalto termina.</em>
        </h2>
        <p className="final-desc">
          Prepare seu 4x4, reúna sua família e venha viver dias inesquecíveis na Serra da Canastra.
        </p>
        <p className="final-date">
          <Clock {...ICON_PROPS} />
          02 a 04 de abril de 2027
        </p>
        <div className="final-act">
          <a className="btn btn-red btn-lg" href={wa.final} target="_blank" rel="noopener" data-track="cta_final">
            Bora, bora! Quero participar
            <Arrow />
          </a>
          <p>Inscrições exclusivamente pelo WhatsApp.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- patrocinadores (oculto até haver logos) ---------- */
export function Sponsors() {
  if (!config.showPatrocinadores) return null
  return (
    <section className="spons on-sand" aria-labelledby="spons-title">
      <div className="wrap">
        <p className="kicker" id="spons-title">
          Patrocinadores e parceiros
        </p>
        <div className="spons-tier">
          <h3>Patrocínio master</h3>
          <div className="spons-row">
            {Array.from({ length: 2 }, (_, i) => (
              <div className="logo-slot" key={i}>
                [Logo]
              </div>
            ))}
          </div>
        </div>
        <div className="spons-tier">
          <h3>Apoio</h3>
          <div className="spons-row">
            {Array.from({ length: 5 }, (_, i) => (
              <div className="logo-slot" key={i}>
                [Logo]
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- rodapé ---------- */
export function Footer() {
  return (
    <footer className="foot">
      <div className="topo-bg" aria-hidden="true" />
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img src="/img/logo.webp" width={520} height={529} alt="Expedição 4x4 Amigos da Canastra" loading="lazy" />
            <p>
              Expedição off-road que reúne amigos, famílias e apaixonados por 4x4 pelas estradas de terra, cachoeiras e
              paisagens da Serra da Canastra.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <h4>Navegação</h4>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h4>Contato da organização</h4>
            <ul>
              <li>
                <a href={wa.footer} target="_blank" rel="noopener" data-track="cta_footer">
                  <WaIcon size={18} />
                  WhatsApp · {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener" data-track="instagram_footer">
                  <IgIcon />
                  @expedicoesamigosdacanastra
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Informações</h4>
            <LegalLinks />
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Expedição 4x4 Amigos da Canastra. Todos os direitos reservados.</span>
          <span>
            Site por{' '}
            <a className="foot-credit" href="https://mailson.dev" target="_blank" rel="noopener">
              mailson.dev
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

/* ---------- barra fixa mobile (aparece depois do hero) ---------- */
export function MobileBar() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 800
      setOn(window.scrollY > Math.min(h, 940) * 0.8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`mbar ${on ? 'is-on' : ''}`}>
      <div className="mbar-in">
        <div className="mbar-price">
          <small>Valor por pessoa</small>
          <b>R$ 1.885,00</b>
          <span>4x de R$ 471,25</span>
        </div>
        <a className="btn btn-wa" href={wa.barra} target="_blank" rel="noopener" data-track="cta_barra_mobile">
          <WaIcon size={20} />
          Inscreva-se
        </a>
      </div>
    </div>
  )
}
