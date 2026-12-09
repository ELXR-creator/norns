import type { WorkEntry } from "@/content/work";
import { WorkEmbed } from "./WorkEmbed";
import styles from "./WorkSlot.module.css";

const host = (href: string) => new URL(href).hostname.replace(/^www\./, "");

/**
 * One product.
 *
 * Private slots are reserved space: no name, no picture, no link — nothing
 * that is not yet true. Public entries bring their own universe (ground,
 * ink, accent, type) through CSS variables scoped to the slot; the Norns
 * frame around them stays the same.
 */
export function WorkSlot({ entry }: { entry: WorkEntry }) {
  if (entry.visibility === "private") {
    return (
      <article className={styles.slot} data-visibility="private" aria-label={`Work ${entry.index}, not yet public`}>
        <div className={`${styles.frame} ${styles.reserved}`}>
          <p className={styles.reservedNote}>Not public yet</p>
        </div>
        <p className={styles.status}>
          <span className="num">{entry.year}</span> · In progress
        </p>
      </article>
    );
  }

  const { universe } = entry;
  const universeStyle = {
    "--u-ground": universe.ground,
    "--u-ink": universe.ink,
    "--u-accent": universe.accent ?? universe.ink,
    "--u-font": universe.fontFamily ?? "var(--font-sans)",
  } as React.CSSProperties;

  const picture = entry.visual ? (
    <picture>
      {entry.visual.srcSmall ? <source media="(max-width: 719px)" srcSet={entry.visual.srcSmall} /> : null}
      <img className={styles.visual} src={entry.visual.src} alt={entry.visual.alt} loading="lazy" decoding="async" />
    </picture>
  ) : entry.logo ? (
    // No picture of the product yet: its mark, on its own ground.
    // eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset
    <img className={styles.emblem} src={entry.logo.src} alt="" width={192} height={192} />
  ) : null;

  return (
    <article className={styles.slot} data-visibility="public" style={universeStyle} aria-labelledby={`${entry.id}-name`}>
      {entry.embed ? (
        <WorkEmbed src={entry.embed.src} title={entry.embed.title} href={entry.href} logo={entry.logo?.src} />
      ) : entry.href ? (
        // The picture opens the product too; the text link below is the one
        // keyboards and screen readers use.
        <a className={styles.frame} href={entry.href} target="_blank" rel="noopener" tabIndex={-1}>
          {picture}
        </a>
      ) : (
        <div className={styles.frame}>{picture}</div>
      )}

      <div className={styles.body}>
        <div className={styles.heading}>
          <h3 id={`${entry.id}-name`} className={styles.name}>
            {entry.logo ? (
              // eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset
              <img className={styles.logo} src={entry.logo.src} alt={entry.logo.alt} width={32} height={32} />
            ) : null}
            {entry.name}
          </h3>
          <p className={styles.tagline}>{entry.tagline}</p>
        </div>

        <div className={styles.text}>
          <p className={styles.summary}>{entry.summary}</p>
          <div className={styles.foot}>
            {entry.href ? (
              <a className="button button--quiet" href={entry.href} target="_blank" rel="noopener">
                {entry.cta ?? `Visit ${host(entry.href)}`}{" "}
                <span className="arrow arrow--out" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
            <p className={styles.status}>
              {entry.href ? (
                <>
                  <span className={styles.liveDot} aria-hidden="true" />
                  Live <span aria-hidden="true">·</span>{" "}
                </>
              ) : null}
              <span className="num">{entry.year}</span>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
