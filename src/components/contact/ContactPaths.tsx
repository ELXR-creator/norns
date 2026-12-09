import { bookingUrl, profiles, site } from "@/content/site";
import styles from "./ContactPaths.module.css";

type Route = {
  label: string;
  links: { label: string; href: string; external: boolean }[];
};

/**
 * The other ways in, grouped by what the visitor wants to do. A group with
 * no destinations is left out.
 */
function routes(): Route[] {
  const out = (p: { label: string; href: string }) => ({ ...p, external: true });
  const all: Route[] = [
    {
      label: "Email",
      links: [{ label: site.contactEmail, href: `mailto:${site.contactEmail}`, external: false }],
    },
    {
      label: "Talk first",
      links: bookingUrl ? [{ label: "Book a call", href: bookingUrl, external: true }] : [],
    },
    {
      label: "Profiles",
      links: [profiles.linkedin, profiles.github].filter((p) => p.href).map(out),
    },
    {
      label: "Hire through",
      links: [profiles.upwork, profiles.contra].filter((p) => p.href).map(out),
    },
  ];
  return all.filter((route) => route.links.length);
}

export function ContactPaths() {
  return (
    <nav className={styles.paths} aria-labelledby="other-ways">
      <h2 id="other-ways" className={styles.title}>
        Other ways to reach us
      </h2>

      <dl className={styles.routes}>
        {routes().map((route) => (
          <div key={route.label} className={styles.route}>
            <dt className="eyebrow">{route.label}</dt>
            <dd className={styles.links}>
              {route.links.map((link) => (
                <a
                  key={link.href}
                  className={`link ${styles.out}`}
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  {link.label}
                  {link.external ? (
                    <>
                      {" "}
                      <span className="arrow arrow--out" aria-hidden="true">
                        ↗
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </>
                  ) : null}
                </a>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </nav>
  );
}
