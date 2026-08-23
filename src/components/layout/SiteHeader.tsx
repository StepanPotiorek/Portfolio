import styles from './SiteHeader.module.css'
import { site } from '../../content/site'

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#arrival" className={styles.wordmark}>
          {site.name}
        </a>
      </div>
    </header>
  )
}
