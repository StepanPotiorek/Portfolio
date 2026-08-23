import styles from './SiteHeader.module.css'
import { navItems, site } from '../../content/site'

export function SiteHeader() {
  const enabled = navItems.filter((item) => item.enabled)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#arrival" className={styles.wordmark}>
          {site.name}
        </a>
        <nav aria-label="Sections">
          <ul className={styles.nav}>
            {enabled.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
