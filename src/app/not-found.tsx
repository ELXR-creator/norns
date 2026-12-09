import Link from "next/link";

export default function NotFound() {
  return (
    <section className="plain" aria-labelledby="nf-title">
      <div className="container plain__layout">
        <header className="plain__head">
          <p className="eyebrow">404</p>
          <h1 id="nf-title" className="plain__title">
            This page doesn&rsquo;t exist.
          </h1>
        </header>
        <div className="plain__body">
          <p>It may have moved, or the address may be mistyped.</p>
          <p>
            <Link href="/" className="button button--quiet">
              Back to the homepage
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
