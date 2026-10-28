export default function About() {
  return (
    // id="about": target anchor navbar per sitemap nav-as-section; scroll-mt mengimbangi island
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 className="text-foreground">About</h2>
        {/* TODO: 2-3 kalimat ringkas + link ke /about — sumber data: site.json (sitemap §3) */}
        <div />
      </div>
    </section>
  );
}
