import styles from './Arrival.module.css'
import { arrival } from '../../content/identity'
import { site } from '../../content/site'
import { Reveal } from '../ui/Reveal'
import { SpanMark } from '../visuals/SpanMark'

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
          <p className={styles.location}>{site.location}</p>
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
