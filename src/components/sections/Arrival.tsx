import styles from './Arrival.module.css'
import { site } from '../../content/site'

export function Arrival() {
  return (
    <section id="arrival" className={styles.arrival} aria-label={`Introduction — ${site.name}`}>
      <div className={`container ${styles.inner}`}>
        <p className="kicker">{site.role}</p>
        <h1 className={styles.title}>{site.name}</h1>
        <p className={styles.essence}>{site.essence}</p>
      </div>
    </section>
  )
}
