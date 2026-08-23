import styles from './SiteFooter.module.css'
import { site } from '../../content/site'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.colophon}>{site.colophon}</p>
        <p className={styles.fineprint}>
          © {year} {site.name}
        </p>
      </div>
    </footer>
  )
}
