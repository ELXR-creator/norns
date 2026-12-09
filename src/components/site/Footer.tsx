import Link from "next/link";
import { NornsMark } from "@/components/brand/NornsMark";
import { elsewhere, index, legal, site } from "@/content/site";
import { publicProducts } from "@/content/work";
import styles from "./Footer.module.css";

type Column = { title: string; links: { label: string; href: string; external: boolean }[] };

/**
 * Every way onward, in three short columns, then the small print.
 */
export function Footer() {
  const columns: Column[] = [
    { title: "Norns", links: index.map((item) => ({ ...item, external: false })) },
    { title: "Products", links: publicProducts.map((p) => ({ label: p.name, href: p.href, external: true })) },
    { title: "Elsewhere", links: elsewhere.map((item) => ({ ...item, external: true })) },
  ].filter((column) => column.links.length);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.home} aria-label={`${site.name}, home`} prefetch={false}>
            <NornsMark className={styles.mark} />
            <span aria-hidden="true">{site.name}</span>
          </Link>
          <p className={styles.line}>An independent technology company.</p>
        </div>

        <div className={styles.columns}>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className={styles.column}>
              <p className={styles.columnTitle}>{column.title}</p>
              <ul className={styles.list}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a className={styles.item} href={link.href} target="_blank" rel="noopener">
                        {link.label}
                        <span className={`arrow arrow--out ${styles.out}`} aria-hidden="true">
                          ↗
                        </span>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link className={styles.item} href={link.href} prefetch={false}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={styles.base}>
          <p>
            © {site.year} {site.legalName}
          </p>
          <a className={styles.small} href={`mailto:${site.contactEmail}`}>
            {site.contactEmail}
          </a>
          {legal.map((item) => (
            <Link key={item.href} className={styles.small} href={item.href} prefetch={false}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
