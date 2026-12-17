import * as Accordion from '@radix-ui/react-accordion'
import { config, FAQ, wa } from '../lib/data'
import { WaIcon } from './ui'

export function Faq() {
  return (
    <section className="sec faq on-sand" id="duvidas" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="faq-grid">
          <div className="faq-aside rv">
            <p className="kicker">{config.showGaleria ? '07' : '06'} — Perguntas frequentes</p>
            <h2 className="h2" id="faq-title">
              Tudo o que você precisa saber antes de pegar a estrada.
            </h2>
            <a className="btn btn-wa btn-lg" href={wa.faq} target="_blank" rel="noopener" data-track="cta_faq">
              <WaIcon />
              Ainda tem dúvidas? Fale com a organização.
            </a>
          </div>
          <Accordion.Root type="single" collapsible>
            {FAQ.map((f, i) => (
              <Accordion.Item className="qa" value={`q${i}`} key={f.q}>
                <Accordion.Header asChild>
                  <h3>
                    <Accordion.Trigger className="qa-trigger">
                      {f.q}
                      <span className="plus" aria-hidden="true" />
                    </Accordion.Trigger>
                  </h3>
                </Accordion.Header>
                <Accordion.Content className="qa-content">
                  <p>
                    {f.a}
                    {f.link ? (
                      <>
                        {' '}
                        <a href={wa.faq} target="_blank" rel="noopener">
                          {f.link}
                        </a>
                        {f.after ?? '.'}
                      </>
                    ) : null}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  )
}
