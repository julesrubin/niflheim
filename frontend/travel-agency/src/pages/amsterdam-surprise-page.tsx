import { Fragment } from "react"

import { assetUrl } from "@/data/trips"
import "@/styles/amsterdam-surprise.css"

const DETAILS = [
  ["Passagère", "Lucie"],
  ["Départ", "Ven. 26 mars 2027"],
  ["Retour", "Lun. 29 mars 2027"],
  ["Transport", "Voiture"],
  ["Siège", "1A · Copilote"],
  ["Occasion", "Week-end de Pâques"],
] as const

const STUB = [
  ["Passagère", "Lucie"],
  ["Destination", "AMS"],
  ["Siège", "1A"],
] as const

const PHOTOS = [
  {
    file: "amsterdam-1e-fois.webp",
    alt: "Lucie et Jules devant Amsterdam Centraal",
    position: "55% 50%",
    caption: "Amsterdam, 1ère fois",
    side: "left",
  },
  {
    file: "amsterdam-2e-fois.webp",
    alt: "Un canal d'Amsterdam au coucher du soleil",
    position: "50% 65%",
    caption: "Amsterdam, 2e fois",
    side: "right",
  },
] as const

/** Unlisted boarding-pass announcement for Lucie: no link points here. */
export default function AmsterdamSurprisePage() {
  return (
    <div className="surprise-page">
      <title>Embarquement immédiat</title>
      <meta name="robots" content="noindex, nofollow" />

      <main className="surprise">
        <p className="surprise__brand">Abad Travel Agency</p>
        <h1 className="surprise__title">Embarquement immédiat</h1>

        <section className="ticket" aria-label="Carte d'embarquement">
          <div className="ticket__main">
            <div className="ticket__header">
              <span className="ticket__airline">Abad Travel Agency</span>
              <span className="ticket__class">Carte d'embarquement</span>
            </div>

            <div className="ticket__route">
              <div className="ticket__city">
                <span className="ticket__code">LIL</span>
                <span className="ticket__name">Lille</span>
              </div>
              <div className="ticket__car" aria-hidden="true">🚗</div>
              <div className="ticket__city">
                <span className="ticket__code">AMS</span>
                <span className="ticket__name">Amsterdam</span>
              </div>
            </div>

            <dl className="ticket__details">
              {DETAILS.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ticket__stub">
            {STUB.map(([label, value]) => (
              <Fragment key={label}>
                <span className="ticket__stub-label">{label}</span>
                <span className="ticket__stub-value">{value}</span>
              </Fragment>
            ))}
            <div className="ticket__barcode" aria-hidden="true" />
          </div>
        </section>

        <section className="message">
          <p>Lucie,</p>
          <p>
            Bon. Tu organises des voyages pour tout le monde depuis des années, et là j'ai décidé de te piquer le job.
            Destination : <strong>Amsterdam</strong>.
          </p>
          <p>Oui, là où on avait dansé sur du Doc Gynéco. Mais cette fois, pas de copains. Juste toi, moi et la voiture.</p>
          <p>
            C'est le week-end de Pâques, donc au programme : des chocolats, du croque-monsieur et des blagues pourries à
            3 € le calembour.
          </p>
          <p>Je conduis, tu choisis la musique. Pour le reste, c'est surprise.</p>
          <p className="message__ps">PS : n'oublie pas ta carte d'identité, cette fois.</p>
          <p>Je t'aime 🌷</p>
          <p className="message__signature">
            À très vite,
            <br />
            Ton chauffeur râleur
          </p>
        </section>

        <section className="polaroids" aria-label="Photos">
          {PHOTOS.map((photo) => (
            <figure key={photo.file} className={`polaroid polaroid--${photo.side}`}>
              <div className="polaroid__photo">
                <img src={assetUrl(photo.file)} alt={photo.alt} style={{ objectPosition: photo.position }} />
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </section>
      </main>
    </div>
  )
}
