import styles from "./WhatWeDo.module.css";

/* The kinds of work Norns does. A project often needs more than one. */
const areas = [
  {
    name: "Knowledge",
    text: "Making what an organization knows explicit: its concepts, the names it uses for them, and how they connect.",
  },
  {
    name: "Data",
    text: "Systems that keep data consistent and traceable as it changes, so every decision about it can be explained later.",
  },
  {
    name: "AI",
    text: "Models that draft and check work on top of that structure, with a person deciding what is accepted.",
  },
  {
    name: "Products",
    text: "Software we design, build and run ourselves, from the first sketch to the live service.",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="section" aria-labelledby="what-title" tabIndex={-1}>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">What we do</p>
          <h2 id="what-title" className="section-head__title">
            Four kinds of work, often in the same project.
          </h2>
          <p className="section-head__note">
            We decide the form after we understand the problem. Sometimes that&rsquo;s a product, sometimes a data
            model, sometimes advice.
          </p>
        </header>

        <ul className={styles.areas}>
          {areas.map((area, i) => (
            <li
              key={area.name}
              className={styles.area}
              data-reveal
              style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
            >
              <h3 className={styles.name}>{area.name}</h3>
              <p className={styles.text}>{area.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
