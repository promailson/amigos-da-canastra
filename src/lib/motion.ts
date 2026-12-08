import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Todas as animações de entrada e de scroll da página (GSAP + ScrollTrigger).
 * Respeita prefers-reduced-motion: nesse caso nada é animado.
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(scope)
        const ease = 'power3.out'

        /* ---------- hero: entrada ---------- */
        const intro = gsap.timeline({ defaults: { ease } })
        intro
          .from('.hero .brand-logo', { opacity: 0, scale: 0.86, rotate: -4, duration: 1.1 }, 0.05)
          .from('.hero .brand-txt', { opacity: 0, y: 24, duration: 0.9 }, 0.2)
          .from('.hero .mask-in', { yPercent: 104, duration: 1.1, stagger: 0.14 }, 0.3)
          .from(['.hero-sub', '.hero-desc', '.hero-meta', '.hero-ctas'], { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 }, 0.45)
          .from(['.hero-coords', '.scrollcue'], { opacity: 0, duration: 1.2, ease: 'none' }, 1)
          .from('.ridge-trail', { strokeDashoffset: 140, duration: 2.4, ease: 'none' }, 0.6)

        /* ---------- hero: parallax ao rolar ---------- */
        const heroScroll = { trigger: '.hero', start: 'top top', end: '+=900', scrub: true }
        gsap.to('.hero-sky', { yPercent: 14, ease: 'none', scrollTrigger: heroScroll })
        gsap.to('.ridge-a', { yPercent: 8, ease: 'none', scrollTrigger: heroScroll })
        gsap.to('.ridge-b', { yPercent: 4, ease: 'none', scrollTrigger: heroScroll })
        gsap.to('.hero-in', {
          opacity: 0.15,
          y: -40,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top+=200 top', end: '+=700', scrub: true },
        })

        /* ---------- revelações ---------- */
        q('.rv').forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 24,
            duration: 0.9,
            ease,
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          })
        })

        q('.rv-img').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(14% 0% 0% 0%)', scale: 1.04 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 55%', scrub: 0.6 },
            },
          )
        })

        /* ---------- parallax de fotos e curvas de nível ---------- */
        q('.plx').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })

        q('.sec > .topo-bg, .foot > .topo-bg').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })

        /* ---------- números ---------- */
        gsap.from('.st-lead-n', {
          opacity: 0,
          y: 40,
          duration: 1,
          ease,
          scrollTrigger: { trigger: '.st-lead', start: 'top 85%', once: true },
        })
        gsap.from('.st-row', {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease,
          stagger: 0.09,
          scrollTrigger: { trigger: '.st-list', start: 'top 85%', once: true },
        })
        gsap.fromTo(
          '.st-rings',
          { rotate: -14 },
          {
            rotate: 14,
            ease: 'none',
            scrollTrigger: { trigger: '.stats', start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
        const counters = q('[data-count]')
        ScrollTrigger.create({
          trigger: '#numeros',
          start: 'top 65%',
          once: true,
          onEnter: () => {
            counters.forEach((el) => {
              const target = Number(el.dataset.count)
              const o = { v: 0 }
              gsap.to(o, {
                v: target,
                duration: 1.5,
                ease: 'power3.out',
                onUpdate: () => {
                  el.textContent = String(Math.round(o.v))
                },
              })
            })
          },
        })

        /* ---------- roteiro: trilha preenchendo ---------- */
        gsap.fromTo(
          '.track-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.days', start: 'top 70%', end: 'bottom 60%', scrub: true },
          },
        )
        q('.day-marker').forEach((el) => {
          gsap.from(el, {
            scale: 0.4,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          })
        })
        q('.day-info').forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 32,
            duration: 0.9,
            ease,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          })
        })

        /* ---------- percurso: paradas em sequência ---------- */
        q('.stops').forEach((el) => {
          gsap.from(el.children, {
            opacity: 0,
            x: -16,
            duration: 0.5,
            ease,
            stagger: 0.07,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })

        /* ---------- pagamento ---------- */
        gsap.from('.steps li', {
          opacity: 0,
          y: 20,
          duration: 0.7,
          ease,
          stagger: 0.1,
          scrollTrigger: { trigger: '.steps', start: 'top 88%', once: true },
        })

        /* ---------- trilhas de pneu ---------- */
        q('.tracks').forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -4 },
            {
              xPercent: 4,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })

      // Recalcula posições quando as fontes terminam de carregar.
      document.fonts?.ready.then(() => ScrollTrigger.refresh())

      return () => mm.revert()
    },
    { scope },
  )
}
