import { profiles, site } from "@/content/site";
import { publicProducts } from "@/content/work";
import styles from "./About.module.css";

/**
 * The company, plainly: who runs it, what it has made, where to write.
 */
export function About() {
  const people = [profiles.linkedin, profiles.github].filter((p) => p.href);

  return (
    <section id="about" className="section" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="section-head__title">
            {site.name} is an independent technology company.
          </h2>
          <p className="section-head__note">
            We create products, systems and research around problems we believe are worth solving.
          </p>
        </header>

        <dl className={styles.facts}>
          <div className={styles.fact}>
            <dt className="eyebrow">Founded and led by</dt>
            <dd className={styles.value}>{site.founder}</dd>
            {people.length ? (
              <dd className={styles.links}>
                {people.map((p) => (
                  <a key={p.href} className="link" href={p.href} target="_blank" rel="noopener">
                    {p.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </dd>
            ) : null}
          </div>
          {publicProducts.length ? (
            <div className={styles.fact}>
              <dt className="eyebrow">Products</dt>
              <dd className={styles.value}>
                {publicProducts.map((p, i) => (
                  <span key={p.id}>
                    {i ? ", " : ""}
                    <a className="link" href={p.href} target="_blank" rel="noopener">
                      {p.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </span>
                ))}
              </dd>
            </div>
          ) : null}
          <div className={styles.fact}>
            <dt className="eyebrow">Write to</dt>
            <dd className={styles.value}>
              <a className="link" href={`mailto:${site.contactEmail}`}>
                {site.contactEmail}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
