import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { config } from '../lib/data'
import { lockScroll } from '../lib/lenis'
import { Ph } from './ui'

export function Aftermovie() {
  const [open, setOpen] = useState(false)
  useEffect(() => lockScroll(open), [open])

  return (
    <section className="am" id="aftermovie" aria-labelledby="am-title">
      <Ph variant="v-earth" plx />
      <div className="am-shade" aria-hidden="true" />
      <span className="ph-tag" aria-hidden="true">
        Foto ilustrativa · frame do aftermovie
      </span>
      <div className="wrap">
        <p className="kicker justify-center">Aftermovie · edições anteriores</p>
        <h2 className="am-title rv" id="am-title">
          Não dá para explicar.<span className="l2">Tem que viver.</span>
        </h2>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="play" aria-label="Assistir ao aftermovie" data-track="play_aftermovie">
            <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
            </svg>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content className="lb" aria-describedby={undefined} data-lenis-prevent>
              <div className="lb-top">
                <Dialog.Title>AFTERMOVIE</Dialog.Title>
                <Dialog.Close className="icon-btn" aria-label="Fechar vídeo">
                  <X size={22} strokeWidth={2} aria-hidden />
                </Dialog.Close>
              </div>
              <div className="lb-stage">
                <div className="vm-box">
                  {config.aftermovieUrl ? (
                    <video src={config.aftermovieUrl} controls autoPlay playsInline preload="none" />
                  ) : (
                    <div className="vm-empty">
                      <h3>Aftermovie em breve</h3>
                      <p>
                        O vídeo oficial das edições anteriores será publicado aqui. Ele só carrega quando você clicar em
                        reproduzir.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <p className="am-hint">Assista ao aftermovie · com som</p>
      </div>
    </section>
  )
}
