import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactPaths } from "@/components/contact/ContactPaths";
import { site } from "@/content/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Bring Norns a problem worth solving.",
  alternates: { canonical: "/contact/" },
};

/**
 * The form, and beside it (below it on phones) every other way in.
 */
export default function ContactPage() {
  return (
    <section className={styles.contact} aria-labelledby="contact-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
          <header className={styles.head}>
            <p className="eyebrow">Contact</p>
            <h1 id="contact-title" className={styles.title}>
              Tell us what you&rsquo;re trying to solve.
            </h1>
            <p className={styles.note}>
              A few sentences is enough. The reply will come from {site.contactEmail}.
            </p>
          </header>

          <ContactForm email={site.contactEmail} endpoint={site.formEndpoint || undefined} />
        </div>

        <aside className={styles.aside}>
          <ContactPaths />
        </aside>
      </div>
    </section>
  );
}
