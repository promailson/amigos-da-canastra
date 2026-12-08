import { ICON_PROPS } from '../lib/icons'
import { Clock, Flag, MapPin } from 'lucide-react'
import { config, wa } from '../lib/data'
import { Arrow, Brand} from './ui'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-sky" />
        <div className="hero-topo" />
        <svg className="ridges" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <g className="ridge-a">
            <path
              d="M0 190 L120 170 L260 122 L430 112 L560 118 L640 150 L760 142 L880 98 L1090 90 L1180 110 L1300 104 L1440 132 L1440 320 L0 320Z"
              fill="#2E3A28"
            />
          </g>
          <g className="ridge-b">
            <path
              d="M0 232 L160 214 L300 182 L470 176 L560 200 L700 212 L840 170 L1000 162 L1120 182 L1260 198 L1440 186 L1440 320 L0 320Z"
              fill="#222B20"
            />
            <path
              className="ridge-trail"
              d="M620 320 C 680 292, 800 284, 850 258 S 960 218, 1010 204"
              fill="none"
              stroke="#BD793D"
              strokeOpacity=".7"
              strokeWidth="2.5"
              strokeDasharray="7 7"
            />
          </g>
          <path
            d="M0 284 L180 264 L360 272 L520 250 L700 264 L900 242 L1100 260 L1280 246 L1440 258 L1440 320 L0 320Z"
            fill="#171A15"
          />
        </svg>
      </div>
      {config.heroVideoUrl ? (
        <video
          className="hero-video"
          src={config.heroVideoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      ) : null}
      <div className="hero-shade" aria-hidden="true" />
      {config.heroVideoUrl ? null : (
        <div className="hero-ph" aria-hidden="true">
          <span className="ph-tag">Vídeo de fundo · imagem ilustrativa</span>
        </div>
      )}

      <div className="hero-in">
        <div className="hero-head">
          <Brand />
          <p
            className="hero-coords"
            aria-label="Coordenadas de Delfinópolis: 20 graus, 20 minutos e 38 segundos Sul; 46 graus, 51 minutos e 14 segundos Oeste"
          >
            Delfinópolis · MG<b>20°20′38″ S</b>
            <b>46°51′14″ W</b>
          </p>
          <h1 className="hero-title" id="hero-title">
            <span className="mask">
              <span className="mask-in">Fora do asfalto.</span>
            </span>
            <span className="mask">
              <span className="mask-in l2">Dentro da aventura.</span>
            </span>
          </h1>
        </div>
        <div className="hero-body">
          <div>
            <p className="hero-sub">Delfinópolis &amp; Peixoto</p>
            <p className="hero-desc">
              Três dias de aventura, paisagens incríveis, cachoeiras, gastronomia, música e momentos inesquecíveis em
              família pela Serra da Canastra.
            </p>
          </div>
          <div>
            <ul className="hero-meta">
              <li>
                <Clock {...ICON_PROPS} />
                02 a 04 de abril de 2027
              </li>
              <li>
                <MapPin {...ICON_PROPS} />
                Serra da Canastra — Minas Gerais
              </li>
              <li>
                <Flag {...ICON_PROPS} />
                Pré-evento em 01 de abril
              </li>
            </ul>
            <div className="hero-ctas">
              <a className="btn btn-red btn-lg" href={wa.hero} target="_blank" rel="noopener" data-track="cta_hero">
                Quero participar da expedição
                <Arrow />
              </a>
              <a className="btn btn-ghost btn-lg" href="#roteiro" data-track="cta_hero_roteiro">
                Conheça o roteiro
              </a>
            </div>
          </div>
        </div>
      </div>
      <a className="scrollcue" href="#numeros" aria-label="Rolar para a próxima seção">
        <span>Role</span>
        <i />
      </a>
    </section>
  )
}
