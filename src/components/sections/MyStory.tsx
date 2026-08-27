import styles from './MyStory.module.css'
import { story } from '../../content/story'
import { Reveal } from '../ui/Reveal'
import { RevealList } from '../ui/RevealList'

export function MyStory() {
  return (
    <section id="my-story" className={styles.section} aria-labelledby="my-story-title">
      <div className="container">
        {/* Beat 1 — the thesis: a title is not the full person. */}
        <div className={styles.headerInner}>
          <Reveal>
            <p className="kicker">{story.kicker}</p>
            <h2 id="my-story-title" className={`reveal-type ${styles.thesis}`}>
              {story.title}
            </h2>
            <p className={styles.lead}>{story.thesis.text}</p>
          </Reveal>
        </div>

        {/* Beat 2 — Coordinator, redefined (the strongest professional insight). */}
        <div className={styles.compare}>
          <Reveal>
            <div className={styles.compareHead}>
              <p className={`kicker ${styles.compareKicker}`}>{story.coordinator.kicker}</p>
              <p className={styles.compareIntro}>{story.coordinator.intro}</p>
            </div>
          </Reveal>

          <RevealList className={`${styles.compareGrid} reveal-list`}>
            <div className={`${styles.side} ${styles.sideBefore} reveal-item`}>
              <p className={styles.sideLabel}>{story.coordinator.contrast.before.label}</p>
              <ul className={styles.sideList}>
                {story.coordinator.contrast.before.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className={`${styles.side} ${styles.sideAfter} reveal-item`}>
              <p className={styles.sideLabel}>{story.coordinator.contrast.after.label}</p>
              <ul className={styles.sideList}>
                {story.coordinator.contrast.after.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </RevealList>

          <Reveal delay={120}>
            <p className={styles.memory}>{story.coordinator.memory.text}</p>
          </Reveal>
        </div>

        {/* Beat 3 — how I actually work: one verb at a time. */}
        <div className={styles.verbs}>
          <Reveal>
            <p className="kicker">{story.verbs.kicker}</p>
          </Reveal>
          <RevealList stagger={110}>
            {story.verbs.items.map((item) => (
              <div key={item.verb} className={`${styles.verbItem} reveal-item`}>
                <span className={styles.verb}>{item.verb}</span>
                <span className={styles.verbNote}>{item.note}</span>
              </div>
            ))}
          </RevealList>
        </div>

        {/* Beat 4 — Filipino workers, people not a category. */}
        <div className={styles.filipino}>
          <Reveal>
            <p className="kicker">{story.filipino.kicker}</p>
            <h3 className={styles.filipinoTitle}>{story.filipino.title}</h3>
            <p className={styles.filipinoLead}>{story.filipino.lead.text}</p>
          </Reveal>

          <RevealList className={styles.themes} stagger={60}>
            {story.filipino.themes.map((theme) => (
              <span key={theme} className={`${styles.themeTag} reveal-item`}>
                {theme}
              </span>
            ))}
          </RevealList>

          <Reveal delay={60}>
            <p className={styles.placeholder}>{story.filipino.placeholderNote}</p>
          </Reveal>
        </div>

        {/* Departure — quiet handoff toward the deeper foundation. */}
        <Reveal>
          <p className={styles.departure}>{story.departure.text}</p>
        </Reveal>
      </div>
    </section>
  )
}
