import styles from './WhoIAm.module.css'
import { whoIAm } from '../../content/identity'
import { Reveal } from '../ui/Reveal'

export function WhoIAm() {
  return (
    <section id="who-i-am" className={styles.section} aria-labelledby="who-i-am-title">
      <div className="container">
        <Reveal>
          <p className="kicker">{whoIAm.kicker}</p>
          <h2 id="who-i-am-title" className={`reveal-type ${styles.title}`}>
            {whoIAm.title}
          </h2>
        </Reveal>

        <div className={`prose ${styles.body}`}>
          {whoIAm.paragraphs.map((paragraph) => (
            <Reveal key={paragraph.text.slice(0, 24)}>
              <p className={styles.paragraph}>{paragraph.text}</p>
            </Reveal>
          ))}

          <Reveal delay={120}>
            <p className={styles.authorNote}>{whoIAm.authorNote}</p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <p className={styles.teaser}>{whoIAm.foundationTeaser.text}</p>
        </Reveal>
      </div>
    </section>
  )
}
