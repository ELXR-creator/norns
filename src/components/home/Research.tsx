import { research } from "@/content/research";
import styles from "./Research.module.css";

/**
 * Writing from the work. A piece that isn't published says so and is not a
 * link: nothing is presented as existing before it does.
 */
export function Research() {
  const published = research.filter((entry) => entry.href).length;

  return (
    <section id="research" className="section" aria-labelledby="research-title" tabIndex={-1}>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Research</p>
          <h2 id="research-title" className="section-head__title">
            Notes and essays from the work.
          </h2>
          <p className="section-head__note">
            {published
              ? "Published as each piece is finished."
              : "Nothing is published yet. These are being written now."}
          </p>
        </header>

        <ol className={styles.list}>
          {research.map((entry) => {
            const body = (
              <>
                <span className={styles.title}>{entry.title}</span>
                <span className={styles.kind}>{entry.kind}</span>
                <span className={styles.status}>
                  {entry.href ? (
                    <>
                      {entry.minutes ? <span className="num">{entry.minutes} min read</span> : "Read"}{" "}
                      <span className="arrow arrow--right" aria-hidden="true">
                        →
                      </span>
                    </>
                  ) : (
                    "In progress"
                  )}
                </span>
              </>
            );
            return (
              <li key={entry.id} className={styles.row}>
                {entry.href ? (
                  <a href={entry.href} className={`${styles.entry} ${styles.published}`}>
                    {body}
                  </a>
                ) : (
                  <div className={styles.entry}>{body}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
