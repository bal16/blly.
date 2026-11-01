import { m, useReducedMotion } from 'motion/react';

import Reveal from '#/components/Reveal';
import { site } from '#/data/site';
import { skills } from '#/data/skills';

// About + Skills & stack digabung jadi satu spread editorial "who I am /
// what I work with": kiri cerita singkat, kanan ledger chip di panel
// `bg-accent` (bahasa Works 4.2 — pemisah surface lewat langkah tone, bukan
// garis). Nav tetap `#about` milik navbar + scroll-spy; Skills & stack kini
// jadi arus kolom kanan dengan heading-nya sendiri (sitemap §3). Data
// driven: kelompok kosong tidak dirender; kelompok baru muncul otomatis.
export default function About() {
  const { about } = site;
  const filled = skills.groups.filter((group) => group.items.length > 0);
  const learning = skills.currently?.length ? skills.currently : undefined;
  const hasLedger = filled.length > 0 || learning !== undefined;
  const reduce = useReducedMotion();

  // Indeks berurutan lintas kelompok -> delay chip rata mengikuti pola
  // PlaygroundTeaser (langkah 40ms, delay global di-cap 0.4s).
  const bases = filled.map((_, index) =>
    filled.slice(0, index).reduce((sum, group) => sum + group.items.length, 0),
  );
  const totalFilled = filled.reduce((sum, group) => sum + group.items.length, 0);
  const chipDelay = (groupIndex: number, itemIndex: number) =>
    Math.min((bases[groupIndex] + itemIndex) * 0.04, 0.4);

  const chipClass = 'rounded-full border px-3 py-1 text-sm text-foreground';
  const learningChipClass =
    'rounded-full border border-dashed px-3 py-1 text-sm text-muted-foreground';

  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        {/* minmax(0,·): tanpa itu track memakai min-content item terlebar
            (URL truncate) dan halaman melebar di mobile. */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 sm:gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          {/* Arus kiri: cerita singkat */}
          <div className="flex flex-col items-start">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                About
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground">
                {about.lead}
              </p>
            </Reveal>
            {about.currently ? (
              <Reveal delay={0.12}>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  {about.currently}
                </p>
              </Reveal>
            ) : null}
            {about.open_to ? (
              <Reveal delay={0.18}>
                {/* Status chip: pemakaian token moss dari design.md §2 (dot
                    "open to work"); pulse halus, berhenti di motion-reduce. */}
                <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium text-foreground">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-moss motion-safe:animate-pulse"
                  />
                  {about.open_to}
                </p>
              </Reveal>
            ) : null}
          </div>

          {/* Arus kanan: Skills & stack */}
          {hasLedger ? (
            <div>
              <Reveal delay={0.12}>
                <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {'Skills & stack'}
                </h3>
                <p className="mt-3 max-w-md text-lg text-muted-foreground">
                  {skills.intro}
                </p>
              </Reveal>
              <div className="mt-8 rounded-3xl bg-accent p-6 sm:p-8">
                {filled.length > 0 && (
                  <dl className="grid gap-6 sm:gap-7">
                    {filled.map((group, groupIndex) => (
                      // <div> pembungkus dt/dd sah dalam <dl> (spec skills).
                      <div key={group.label} className="grid gap-2.5">
                        <dt className="text-sm font-medium text-muted-foreground">
                          {group.label}
                        </dt>
                        <dd>
                          <ul className="flex flex-wrap gap-2">
                            {group.items.map((item, itemIndex) => {
                              const delay = chipDelay(groupIndex, itemIndex);
                              return reduce ? (
                                <li key={item} className={chipClass}>
                                  {item}
                                </li>
                              ) : (
                                <m.li
                                  key={item}
                                  initial={{ opacity: 0, y: 12 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                                  transition={{ duration: 0.35, delay, ease: 'easeOut' }}
                                  className={chipClass}
                                >
                                  {item}
                                </m.li>
                              );
                            })}
                          </ul>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {learning ? (
                  // Penutup ledger: chip dashed + teks muted; pemisah pakai
                  // jarak, bukan garis.
                  <div
                    className={
                      filled.length > 0 ? 'mt-8 grid gap-2.5 sm:mt-10' : 'grid gap-2.5'
                    }
                  >
                    <p className="text-sm font-medium text-muted-foreground">
                      {'Currently learning'}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {learning.map((item, itemIndex) => {
                        const delay = Math.min((totalFilled + itemIndex) * 0.04, 0.4);
                        return reduce ? (
                          <li key={item} className={learningChipClass}>
                            {item}
                          </li>
                        ) : (
                          <m.li
                            key={item}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                            transition={{ duration: 0.35, delay, ease: 'easeOut' }}
                            className={learningChipClass}
                          >
                            {item}
                          </m.li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
