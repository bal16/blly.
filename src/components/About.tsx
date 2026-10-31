import { site } from '#/data/site';

export default function About() {
  const { about } = site;
  return (
    // id="about": target anchor navbar per sitemap nav-as-section; scroll-mt mengimbangi island
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          About
        </h2>
        <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
          <p className="text-foreground">{about.lead}</p>
          {about.currently ? (
            <p className="text-muted-foreground">{about.currently}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
