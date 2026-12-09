import Link from "next/link";
import { research } from "@/content/research";
import { publicProducts } from "@/content/work";
import styles from "./Hero.module.css";

const host = (href: string) => new URL(href).hostname.replace(/^www\./, "");

/**
 * The opening: what Norns is, in one sentence, and what exists today.
 * The strip under it is a short index of what's live, so a first visitor
 * sees real things before they scroll.
 */
export function Hero() {
  const writing = research.filter((entry) => !entry.href).length;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.top}`}>
        <p className={`eyebrow ${styles.kicker}`}>An independent technology company</p>
        <h1 id="hero-title" className={styles.title}>
          <span className={styles.line}>We start with the problem,</span>{" "}
          <span className={styles.line}>then build what it&nbsp;needs.</span>
        </h1>
        <p className={styles.lead}>
          Norns makes its own software, and occasionally works with other organizations on problems in data,
          knowledge and AI.
        </p>
        <div className={styles.actions}>
          <Link href="/contact/" className="button" prefetch={false}>
            Start a conversation
          </Link>
          <a href="#work" className="button button--quiet">
            See the work <span className="arrow arrow--down" aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="container">
        <ul className={styles.now} aria-label="Live now">
          {publicProducts.map((product) => (
            <li key={product.id} className={styles.item}>
              <a href={product.href} className={styles.itemLink} target="_blank" rel="noopener">
                <span className={styles.itemName}>
                  <span
                    className={styles.dot}
                    style={{ background: product.universe.accent ?? product.universe.ink }}
                    aria-hidden="true"
                  />
                  {product.name}
                </span>
                <span className={styles.itemNote}>{product.tagline}</span>
                <span className={styles.itemWhere}>
                  {host(product.href)} <span className="arrow arrow--out" aria-hidden="true">↗</span>
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
          {writing ? (
            <li className={styles.item}>
              <a href="#research" className={styles.itemLink}>
                <span className={styles.itemName}>
                  <span className={`${styles.dot} ${styles.dotOpen}`} aria-hidden="true" />
                  Research
                </span>
                <span className={styles.itemNote}>
                  {writing === 1 ? "One piece" : `${writing} pieces`} being written
                </span>
                <span className={styles.itemWhere}>
                  See the list <span className="arrow arrow--down" aria-hidden="true">↓</span>
                </span>
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
