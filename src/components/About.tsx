import {
  RiArrowRightUpLine,
  RiCloudLine,
  RiCodeLine,
  RiLightbulbLine,
  RiPuzzleLine,
  RiTerminalBoxLine,
  RiVerifiedBadgeLine,
} from '@remixicon/react';
import { m, useReducedMotion } from 'motion/react';

import { BrandIcon, getCertIcon, getSkillIcon } from '#/components/icons';
import Reveal from '#/components/Reveal';
import { sectionsById } from '#/data/sections';
import { site } from '#/data/site';
import { skills } from '#/data/skills';

const GROUP_ICONS: Record<string, typeof RiCodeLine> = {
  Languages: RiCodeLine,
  'Cloud & infrastructure': RiCloudLine,
  'DevOps tooling': RiTerminalBoxLine,
  'Frameworks & libraries': RiPuzzleLine,
};

export default function About() {
  const { about, certifications } = site;
  const filled = skills.groups.filter((group) => group.items.length > 0);
  const learning = skills.currently?.length ? skills.currently : undefined;
  const hasLedger = filled.length > 0 || learning !== undefined;
  const reduce = useReducedMotion();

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
    <section
      id={sectionsById.about.id}
      className="scroll-mt-24 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="mb-12 flex items-end justify-between gap-6 sm:mb-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {'01 / About'}
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {'Build software. Keep it running.'}
            </h2>
          </div>
          <span className="hidden pb-1 font-mono text-xs text-muted-foreground sm:block">
            {'ahmad@portfolio:~$'}
          </span>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 sm:gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="flex flex-col items-start">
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
                <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium text-foreground">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-moss motion-safe:animate-pulse"
                  />
                  {about.open_to}
                </p>
              </Reveal>
            ) : null}
            {certifications.length > 0 ? (
              <Reveal delay={0.24}>
                <div className="mt-8">
                  <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                    <RiVerifiedBadgeLine aria-hidden="true" className="size-4" />
                    {'Certifications'}
                  </p>
                  <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {certifications.map((item) => {
                      const certIcon = getCertIcon(item.label);
                      return (
                        <li key={item.href}>
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-base text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                          >
                            {certIcon ? (
                              <BrandIcon
                                name={certIcon}
                                className="size-4 text-foreground"
                              />
                            ) : null}
                            {item.label}
                            <RiArrowRightUpLine
                              aria-hidden="true"
                              className="size-4 text-muted-foreground"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ) : null}
          </div>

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
              <div className="mt-8 border-y border-border py-6 sm:py-8">
                {filled.length > 0 && (
                  <dl className="grid gap-6 sm:gap-7">
                    {filled.map((group, groupIndex) => {
                      const GroupIcon = GROUP_ICONS[group.label];
                      return (
                        // A <div> around dt/dd is valid markup inside a <dl>.
                        <div key={group.label} className="grid gap-2.5">
                          <dt className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                            {GroupIcon ? (
                              <GroupIcon aria-hidden="true" className="size-4" />
                            ) : null}
                            {group.label}
                          </dt>
                          <dd>
                            <ul className="flex flex-wrap gap-2">
                              {group.items.map((item, itemIndex) => {
                                const delay = chipDelay(groupIndex, itemIndex);
                                const skillIcon = getSkillIcon(item);
                                const chipContent = (
                                  <>
                                    {skillIcon ? (
                                      <BrandIcon
                                        name={skillIcon}
                                        className="mr-1.5 size-3.5"
                                      />
                                    ) : null}
                                    {item}
                                  </>
                                );
                                return reduce ? (
                                  <li key={item} className={chipClass}>
                                    {chipContent}
                                  </li>
                                ) : (
                                  <m.li
                                    key={item}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                                    transition={{
                                      duration: 0.35,
                                      delay,
                                      ease: 'easeOut',
                                    }}
                                    className={chipClass}
                                  >
                                    {chipContent}
                                  </m.li>
                                );
                              })}
                            </ul>
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                )}

                {learning ? (
                  <div
                    className={
                      filled.length > 0 ? 'mt-8 grid gap-2.5 sm:mt-10' : 'grid gap-2.5'
                    }
                  >
                    <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                      <RiLightbulbLine aria-hidden="true" className="size-4" />
                      {'Currently learning'}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {learning.map((item, itemIndex) => {
                        const delay = Math.min((totalFilled + itemIndex) * 0.04, 0.4);
                        const learningIcon = getSkillIcon(item);
                        const chipContent = (
                          <>
                            {learningIcon ? (
                              <BrandIcon
                                name={learningIcon}
                                className="mr-1.5 size-3.5"
                              />
                            ) : null}
                            {item}
                          </>
                        );
                        return reduce ? (
                          <li key={item} className={learningChipClass}>
                            {chipContent}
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
                            {chipContent}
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
