import { skills } from '#/data/skills';

// Baris label + chip per sitemap §3 / design.md 4.6. Kelompok kosong tidak
// dirender — baris muncul otomatis begitu items diisi di #/data/skills.
export default function Skills() {
  const filled = skills.groups.filter((group) => group.items.length > 0);
  const learning = skills.currently?.length ? skills.currently : undefined;

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {'Skills & stack'}
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{skills.intro}</p>

        {filled.length > 0 && (
          <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-[10rem_1fr]">
            {filled.map((group) => (
              // <div> pembungkus dt/dd sah dalam <dl>; sm:contents melepas wrapper
              // ke grid dua kolom di desktop, di mobile label berada di atas chip.
              <div key={group.label} className="grid gap-1 sm:contents">
                <dt className="text-sm font-medium text-muted-foreground">
                  {group.label}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border px-3 py-1 text-sm text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        )}

        {learning && (
          <div className="mt-6 grid gap-1 border-t pt-6 sm:grid-cols-[10rem_1fr] sm:gap-x-8">
            <p className="text-sm font-medium text-muted-foreground">
              {'Currently learning'}
            </p>
            <ul className="flex flex-wrap gap-2">
              {learning.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-dashed px-3 py-1 text-sm text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
