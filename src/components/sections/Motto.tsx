import styles from './Motto.module.css'
import { motto } from '../../content/motto'
import { Reveal } from '../ui/Reveal'

/**
 * The motto's primary, memorable presentation — a quiet editorial moment.
 * Czech wording is rendered verbatim; Jesus is named subtly beneath it.
 */
export function Motto() {
  return (
    <section className={styles.motto} aria-label="Personal motto">
      <div className={`container ${styles.inner}`}>
        <Reveal>
          <span className={styles.mark} aria-hidden="true">
            “
          </span>
          <p className={styles.czech}>{motto.czech}</p>
          <p className={styles.origin}>{motto.origin}</p>
          <span className={styles.rule} aria-hidden="true" />
          <p className={styles.profession}>{motto.profession.text}</p>
        </Reveal>
      </div>
    </section>
  )
}
