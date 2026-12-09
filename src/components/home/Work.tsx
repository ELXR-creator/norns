import { work } from "@/content/work";
import { WorkSlot } from "./WorkSlot";
import styles from "./Work.module.css";

/**
 * The products. Each brings its own colours, type and site; Norns only
 * provides the frame and the facts.
 */
export function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title" tabIndex={-1}>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Work</p>
          <h2 id="work-title" className="section-head__title">
            Products we build and run.
          </h2>
          <p className="section-head__note">Each one keeps its own name, look and site.</p>
        </header>

        <ol className={styles.list}>
          {work.map((entry) => (
            <li key={entry.id} data-reveal>
              <WorkSlot entry={entry} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
