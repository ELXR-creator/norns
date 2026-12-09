import Link from "next/link";
import { bookingUrl, site } from "@/content/site";
import styles from "./ContactBand.module.css";

/**
 * The one invitation on the page. It sits on the night ground and runs
 * straight into the footer, so the page ends in one dark block.
 */
export function ContactBand() {
  return (
    <section className={styles.band} aria-labelledby="contact-band-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="contact-band-title" className={styles.title} data-reveal>
          Tell us what you&rsquo;re working on.
        </h2>
        <div className={styles.body} data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
          <p className={styles.text}>
            We occasionally work with other organizations, as advisers or as builders. Describe the problem and
            we&rsquo;ll reply from {site.contactEmail}.
          </p>
          <div className={styles.actions}>
            <Link href="/contact/" className="button button--light" prefetch={false}>
              Write to us <span className="arrow arrow--right" aria-hidden="true">→</span>
            </Link>
            {bookingUrl ? (
              <a className="button button--outline-light" href={bookingUrl} target="_blank" rel="noopener">
                Book a call <span className="arrow arrow--out" aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
