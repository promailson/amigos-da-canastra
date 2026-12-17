import { useEffect, useRef } from 'react'
import { About } from './components/About'
import { Aftermovie } from './components/Aftermovie'
import { FinalCta, Footer, MobileBar, Sponsors, Testimonials } from './components/Closing'
import { Destinations } from './components/Destinations'
import { Faq } from './components/Faq'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Included } from './components/Included'
import { Packages } from './components/Packages'
import { Route } from './components/Route'
import { Stats } from './components/Stats'
import { config } from './lib/data'
import { destroyLenis, initLenis } from './lib/lenis'
import { usePageMotion } from './lib/motion'

export default function App() {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    initLenis()
    return () => destroyLenis()
  }, [])

  usePageMotion(mainRef)

  return (
    <>
      <Header />
      <main className="lp" id="topo" ref={mainRef}>
        <Hero />
        <Stats />
        <About />
        <Route />
        <Destinations />
        <Included />
        <Packages />
        {config.showGaleria ? <Gallery /> : null}
        {config.showAftermovie ? <Aftermovie /> : null}
        <Testimonials />
        <Faq />
        <FinalCta />
        <Sponsors />
        <Footer />
      </main>
      <MobileBar />
    </>
  )
}
