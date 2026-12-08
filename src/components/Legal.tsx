import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { INSTAGRAM_URL, WHATSAPP_DISPLAY, wa } from '../lib/data'
import { lockScroll } from '../lib/lenis'
import { WaIcon } from './ui'

/* ============================================================
   Documentos (textos de EXEMPLO — revisar com a organização)
   ============================================================ */
type Doc = { id: string; label: string; title: string; updated: string; body: ReactNode }

const DOCS: Doc[] = [
  {
    id: 'regulamento',
    label: 'Regulamento',
    title: 'Regulamento da 17ª Expedição',
    updated: 'Versão de exemplo · dezembro de 2026',
    body: (
      <>
        <h3>1. Do evento</h3>
        <p>
          A 17ª Expedição 4x4 Amigos da Canastra acontece de 02 a 04 de abril de 2027, com pré-evento em 01 de abril, nas
          regiões de Delfinópolis e Peixoto (MG). O roteiro percorre estradas de terra, cachoeiras e pontos turísticos da
          Serra da Canastra.
        </p>
        <h3>2. Dos veículos</h3>
        <ul>
          <li>São aceitos veículos com tração 4x4 ou adequados a estradas de terra, a critério da organização.</li>
          <li>O veículo deve estar com documentação regular, seguro obrigatório em dia e boas condições mecânicas.</li>
          <li>Pneus, freios, iluminação e itens de segurança obrigatórios são de responsabilidade do participante.</li>
        </ul>
        <h3>3. Do comboio</h3>
        <ul>
          <li>Os veículos seguem em comboio, respeitando a ordem e as orientações dos guias.</li>
          <li>O uso do rádio comunicador fornecido pela organização é obrigatório durante os deslocamentos.</li>
          <li>É proibido ultrapassar o veículo guia ou sair do roteiro sem aviso prévio.</li>
          <li>O condutor deve respeitar a legislação de trânsito e os limites de velocidade.</li>
        </ul>
        <h3>4. Da conduta</h3>
        <ul>
          <li>É recomendado não conduzir veículos sob efeito de álcool. As bebidas inclusas são servidas apenas nos eventos noturnos e no encerramento.</li>
          <li>Respeite a natureza: não deixe lixo, não retire plantas e não perturbe a fauna.</li>
          <li>Comportamentos que coloquem em risco outros participantes podem levar à exclusão do evento, sem reembolso.</li>
        </ul>
        <h3>5. Da assistência</h3>
        <p>
          A organização oferece assistência 4x4 durante o percurso e remoção do veículo até a cidade mais próxima em caso de
          pane. Custos de peças, mão de obra e combustível são de responsabilidade do participante.
        </p>
        <h3>6. Do roteiro</h3>
        <p>
          Horários e trajetos podem ser ajustados pela organização por questões climáticas, de segurança ou de logística,
          sem aviso prévio.
        </p>
      </>
    ),
  },
  {
    id: 'termos',
    label: 'Termos de participação',
    title: 'Termos de participação',
    updated: 'Versão de exemplo · dezembro de 2026',
    body: (
      <>
        <h3>1. Inscrição</h3>
        <p>
          A inscrição é feita exclusivamente pelo WhatsApp da organização e só é confirmada após o pagamento da entrada. As
          vagas são limitadas e preenchidas por ordem de confirmação.
        </p>
        <h3>2. Pagamento</h3>
        <ul>
          <li>Valor por pessoa conforme o pacote escolhido, em até 4 parcelas via Pix.</li>
          <li>Entrada no ato da inscrição, 2ª parcela em 30 de janeiro, 3ª em 28 de fevereiro e 4ª em 30 de março.</li>
          <li>O pagamento integral deve ser concluído até 01 de abril de 2027.</li>
        </ul>
        <h3>3. O que está incluso</h3>
        <p>
          Hospedagem, refeições, bebidas, passeios, kit e estrutura listados na seção “O que está incluso”. Combustível,
          pedágios, porções do pré-evento e despesas pessoais não estão inclusos.
        </p>
        <h3>4. Cancelamento e desistência</h3>
        <ul>
          <li>Até 60 dias antes do evento: reembolso de 70% do valor pago.</li>
          <li>Entre 59 e 30 dias antes: reembolso de 40% do valor pago.</li>
          <li>A menos de 30 dias: sem reembolso, mas a vaga pode ser transferida para outra pessoa mediante aviso.</li>
        </ul>
        <h3>5. Responsabilidade</h3>
        <p>
          O participante declara estar ciente dos riscos inerentes a atividades off-road e em ambientes naturais, e se
          responsabiliza por seu veículo, seus acompanhantes e menores de idade sob sua guarda.
        </p>
        <h3>6. Uso de imagem</h3>
        <p>
          Ao participar, você autoriza o uso de fotos e vídeos feitos durante o evento em materiais de divulgação da
          expedição, sem fins de venda da imagem.
        </p>
      </>
    ),
  },
  {
    id: 'privacidade',
    label: 'Política de privacidade',
    title: 'Política de privacidade',
    updated: 'Versão de exemplo · dezembro de 2026',
    body: (
      <>
        <h3>1. Quem somos</h3>
        <p>
          Este site pertence à Expedição 4x4 Amigos da Canastra. Ele é apenas informativo: não tem formulários, cadastro
          nem área de login.
        </p>
        <h3>2. Dados que coletamos</h3>
        <ul>
          <li>Ao clicar em um botão de inscrição, você é levado ao WhatsApp. Os dados que você enviar por lá (nome, telefone, informações dos participantes) são usados só para a sua inscrição.</li>
          <li>O site pode registrar dados anônimos de navegação, como páginas visitadas e cliques em botões, para melhorar a divulgação.</li>
        </ul>
        <h3>3. Como usamos</h3>
        <ul>
          <li>Confirmar sua inscrição, organizar hospedagem, refeições e kits.</li>
          <li>Enviar avisos sobre o evento pelo WhatsApp.</li>
        </ul>
        <h3>4. Compartilhamento</h3>
        <p>
          Seus dados podem ser compartilhados apenas com as pousadas e fornecedores parceiros, na medida necessária para
          prestar os serviços do pacote. Não vendemos dados pessoais.
        </p>
        <h3>5. Seus direitos (LGPD)</h3>
        <p>
          Você pode pedir a qualquer momento acesso, correção ou exclusão dos seus dados pelo WhatsApp {WHATSAPP_DISPLAY}.
        </p>
      </>
    ),
  },
]

/* ============================================================
   Links do rodapé + modal (desktop) / sheet (mobile)
   ============================================================ */
export function LegalLinks() {
  const [openId, setOpenId] = useState<string | null>(null)
  const doc = DOCS.find((d) => d.id === openId)

  useEffect(() => lockScroll(!!openId), [openId])

  return (
    <>
      <ul>
        {DOCS.map((d) => (
          <li key={d.id}>
            <button type="button" className="foot-link" onClick={() => setOpenId(d.id)}>
              {d.label}
            </button>
          </li>
        ))}
      </ul>
      <Dialog.Root open={!!doc} onOpenChange={(o) => !o && setOpenId(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="legal-overlay" />
          {doc ? <LegalPanel doc={doc} onClose={() => setOpenId(null)} /> : null}
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}

function LegalPanel({ doc, onClose }: { doc: Doc; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ y: number; dy: number } | null>(null)

  // Arrastar para baixo fecha o sheet (só no mobile, onde o painel encosta na base da tela).
  const onDown = (e: PointerEvent) => {
    if (window.matchMedia('(min-width: 900px)').matches) return
    // Não captura o ponteiro quando o toque começa no botão X (senão o clique não chega nele).
    if ((e.target as HTMLElement).closest('button, a')) return
    drag.current = { y: e.clientY, dy: 0 }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onMove = (e: PointerEvent) => {
    if (!drag.current || !panelRef.current) return
    drag.current.dy = Math.max(0, e.clientY - drag.current.y)
    panelRef.current.style.transform = `translateY(${drag.current.dy}px)`
    panelRef.current.style.transition = 'none'
  }
  const onUp = () => {
    if (!drag.current || !panelRef.current) return
    const { dy } = drag.current
    drag.current = null
    panelRef.current.style.transition = ''
    panelRef.current.style.transform = ''
    if (dy > 110) onClose()
  }

  return (
    <Dialog.Content ref={panelRef} className="legal" aria-describedby={undefined}>
      <div className="legal-head" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <span className="legal-grab" aria-hidden="true" />
        <div>
          <p className="legal-kicker">{doc.updated}</p>
          <Dialog.Title className="legal-title">{doc.title}</Dialog.Title>
        </div>
        <Dialog.Close className="legal-close" aria-label="Fechar">
          <X size={20} strokeWidth={2} aria-hidden />
        </Dialog.Close>
      </div>
      <div className="legal-body" data-lenis-prevent>
        <p className="legal-note">
          Texto de exemplo. O conteúdo definitivo será publicado pela organização.
        </p>
        {doc.body}
      </div>
      <div className="legal-foot">
        <a className="btn btn-wa" href={wa.footer} target="_blank" rel="noopener">
          <WaIcon size={20} />
          Dúvidas? {WHATSAPP_DISPLAY}
        </a>
        <a className="legal-ig" href={INSTAGRAM_URL} target="_blank" rel="noopener">
          @expedicoesamigosdacanastra
        </a>
      </div>
    </Dialog.Content>
  )
}
