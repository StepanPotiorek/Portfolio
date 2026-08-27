import styles from './Arrival.module.css'
import { arrival } from '../../content/identity'
import { site } from '../../content/site'
import { Reveal } from '../ui/Reveal'
import { SpanMark } from '../visuals/SpanMark'

/** External Google Maps destination — opens the map app where available,
 *  new tab on desktop, via a plain URL (no API key, no iframe). */
const locationUrl: string = (() => {
  try {
    return `https://www.google.com/maps?q=${encodeURIComponent(site.location.detail)}`
  } catch {
    return `https://www.google.com/maps?q=${encodeURIComponent(site.location.visible)}`
  }
})()

export function Arrival() {
  const enabledCtas = arrival.ctas.filter((cta) => cta.enabled)

  return (
    <section id="arrival" className={styles.arrival} aria-label={`Introduction — ${site.name}`}>
      <div className={`container ${styles.inner}`}>
        <p className="kicker">{arrival.kicker}</p>

        <Reveal delay={80}>
          <h1 className={styles.title}>{site.name}</h1>
        </Reveal>

        <Reveal delay={200}>
          <p className={styles.statement}>{arrival.statement.text}</p>
        </Reveal>

        <Reveal delay={320}>
          <p className={styles.support}>{arrival.support.text}</p>
        </Reveal>

        <Reveal delay={440}>
          <a className={styles.location} href={locationUrl}>
            <svg
              className={styles.pinIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {site.location.visible}
            <span className={styles.mapsLink}>
              {site.location.mapsLabel}
              <span aria-hidden="true"> →</span>
            </span>
          </a>
        </Reveal>

        <Reveal delay={560}>
          <div className={styles.ctas}>
            {enabledCtas.map((cta) => (
              <a key={cta.href} href={cta.href} className="btn btn-solid">
                {cta.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <div className={`container ${styles.spanWrap}`}>
        <SpanMark
          sideA={arrival.bridge.sideA}
          sideB={arrival.bridge.sideB}
          description={arrival.bridge.description}
        />
      </div>
    </section>
  )
}
