import type { ReactNode } from 'react'
import type { Variant } from '../lib/data'

/** Placeholder fotográfico (gradiente + curvas de nível). Passe `src` quando houver foto real. */
export function Ph({
  variant,
  tag,
  plx,
  src,
  srcSet,
  sizes,
  position,
  alt = '',
  className = '',
  as: Tag = 'div',
  children,
}: {
  variant: Variant
  tag?: string
  plx?: boolean
  src?: string
  srcSet?: string
  sizes?: string
  /** `object-position` da foto, para manter o assunto no recorte. */
  position?: string
  alt?: string
  className?: string
  as?: 'div' | 'span'
  children?: ReactNode
}) {
  return (
    <Tag className={`ph ${variant} ${className}`}>
      <Tag className={`ph-fill${plx ? ' plx' : ''}`}>
        {src ? (
          <img
            className="ph-img"
            sizes={sizes}
            srcSet={srcSet}
            src={src}
            alt={alt}
            style={position ? { objectPosition: position } : undefined}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </Tag>
      {tag ? <span className="ph-tag">{tag}</span> : null}
      {children}
    </Tag>
  )
}

/** Ícone do WhatsApp em traço (mesmo desenho do layout). */
export function WaIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.6L3 21z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8a3.5 3.5 0 0 1-1.7-1.7l.8-1-1-2L9 9.5z" />
    </svg>
  )
}

export function Arrow({ size = 20 }: { size?: number }) {
  return (
    <svg
      className="arr"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Brand({ className = '' }: { className?: string }) {
  return (
    <div className={`brand ${className}`}>
      <img
        className="brand-logo"
        src="/img/logo.webp"
        width={520}
        height={529}
        alt="Logo da Expedição 4x4 Amigos da Canastra"
      />
      <div className="brand-txt">
        <span className="brand-ed">
          17ª<small>edição</small>
        </span>
        <p className="brand-name">
          <span>Expedição 4x4</span>
          <span className="w">Amigos da Canastra</span>
        </p>
      </div>
    </div>
  )
}

/** Ícone do Instagram em traço (o Lucide 1.x não traz ícones de marca). */
export function IgIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}
