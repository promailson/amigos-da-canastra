import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { AVAILABLE, SOLD } from '../lib/data'
import { Ph, WaIcon } from './ui'

const INCLUDED = [
  '2 diárias de hospedagem',
  'Alimentação e bebidas',
  'Passeios e atrações',
  'Kit com 3 camisetas',
  'Assistência e suporte 4x4',
  'Shows e festas',
  'Passeio de chalana',
]

const STEPS = [
  ['1ª', 'Entrada', 'No ato da inscrição'],
  ['2ª', '30 de janeiro', 'Parcela'],
  ['3ª', '28 de fevereiro', 'Parcela'],
  ['4ª', '30 de março', 'Parcela'],
]

export function Packages() {
  const [soldOpen, setSoldOpen] = useState(false)

  return (
    <section className="sec pk" id="pacotes" aria-labelledby="pacotes-title">
      <div className="topo-bg" aria-hidden="true" />
      <div className="wrap relative">
        <div className="pk-head rv">
          <p className="kicker">05 — Pacotes e valores</p>
          <h2 className="h2" id="pacotes-title">
            Escolha sua experiência.
          </h2>
          <p className="lead">Garanta sua participação na próxima expedição Amigos da Canastra.</p>
        </div>

        <div className="pk-cards">
          {AVAILABLE.map((pk) => (
            <article className="pk-card rv" key={pk.id} aria-labelledby={`pk-${pk.id}`}>
              <div className="pk-media">
                <Ph variant={pk.variant} tag={`Foto ilustrativa · ${pk.stay}`} plx />
              </div>
              <div className="pk-body">
                <span className="status">Disponível · sujeito à confirmação</span>
                <h3 className="pk-name" id={`pk-${pk.id}`}>
                  {pk.name}
                </h3>
                <p className="pk-stay">
                  Hospedagem: <strong>{pk.stay}</strong>
                </p>
                <div className="pk-price">
                  <span className="lbl">Valor por pessoa</span>
                  <span className="val">{pk.price}</span>
                  <span className="inst">{pk.inst}</span>
                </div>
                <ul className="pk-list">
                  {INCLUDED.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="pk-act">
                  <a
                    className="btn btn-red btn-lg"
                    href={pk.href}
                    target="_blank"
                    rel="noopener"
                    data-track={`cta_pacote_${pk.id}`}
                  >
                    <WaIcon />
                    Reservar {pk.name}
                  </a>
                  <p>Atendimento direto com a organização. Inscrição sujeita à disponibilidade.</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="pay rv">
          <div className="pay-h">
            <h3>Forma de pagamento</h3>
            <p>4 parcelas via Pix</p>
          </div>
          <ol className="steps">
            {STEPS.map(([n, t, s]) => (
              <li key={n}>
                <b>{n}</b>
                <span>{t}</span>
                <small>{s}</small>
              </li>
            ))}
          </ol>
          <p className="pay-foot">
            Pagamento integral até <strong>01 de abril de 2027</strong>.
          </p>
        </div>

        <div className={`sold ${soldOpen ? 'is-open' : ''}`}>
          <button
            className="sold-toggle"
            type="button"
            aria-expanded={soldOpen}
            aria-controls="sold-body"
            onClick={() => setSoldOpen((v) => !v)}
          >
            <span>
              Demais pacotes<small>7 opções · todas esgotadas</small>
            </span>
            <ChevronDown size={22} strokeWidth={2} aria-hidden />
          </button>
          <div className="sold-body" id="sold-body">
            <div>
              <table>
                <caption className="sr">Pacotes esgotados</caption>
                <thead>
                  <tr>
                    <th scope="col">Categoria</th>
                    <th scope="col">Hospedagem</th>
                    <th scope="col" className="num">
                      Valor por pessoa
                    </th>
                    <th scope="col" className="st">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SOLD.map(([cat, hosp, val]) => (
                    <tr key={cat + hosp}>
                      <td>{cat}</td>
                      <td>{hosp}</td>
                      <td className="num">{val}</td>
                      <td className="st">
                        <span className="stamp">Esgotado</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
