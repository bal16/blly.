export default function Contact() {
  return (
    // id="contact": target anchor navbar per sitemap §2; scroll-mt mengimbangi island navbar
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 className="text-foreground">Contact</h2>
        {/* TODO: email, GitHub, LinkedIn + satu kalimat ajakan — sumber data: src/data/site.ts (sitemap §3).
            Footer dirender terpisah (src/components/Footer.tsx). */}
        <div />
      </div>
    </section>
  );
}
