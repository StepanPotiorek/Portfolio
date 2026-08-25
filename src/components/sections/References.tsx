import styles from './References.module.css'
import { references } from '../../content/references'
import type { ReferenceCategory } from '../../types/content'
import { Reveal } from '../ui/Reveal'

const categoryLabels = references.categoryLabels

function attributionParts(ref: (typeof references.entries)[number]): string[] {
  return [
    ref.role,
    ref.organization,
    ref.category ? categoryLabels[ref.category as ReferenceCategory] : undefined,
  ].filter((part): part is string => Boolean(part))
}

export function References() {
  const published = references.entries.filter((entry) => entry.kind === 'fact')

  // Integrity gate: nothing renders until a real, consented reference exists.
  if (published.length === 0) return null

  return (
    <section id="references" className={styles.section} aria-labelledby="references-title">
      <div className="container">
        <Reveal>
          <p className="kicker">{references.kicker}</p>
          <h2 id="references-title" className={`reveal-type ${styles.title}`}>
            {references.title}
          </h2>
          <p className={styles.lead}>{references.lead.text}</p>
        </Reveal>

        <div className={styles.list}>
          {published.map((ref) => (
            <Reveal key={ref.id}>
              <figure className={styles.figure}>
                <span className={styles.mark} aria-hidden="true">
                  “
                </span>
                <blockquote className={styles.quote}>
                  <p>{ref.quote}</p>
                </blockquote>
                <figcaption className={styles.attrib}>
                  <span className={styles.name}>{ref.name}</span>
                  <span className={styles.meta}>{attributionParts(ref).join(' · ')}</span>
                  {ref.profileUrl && (
                    <a
                      className={styles.profile}
                      href={ref.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn profile<span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
