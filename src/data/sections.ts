export type Section = {
  readonly id: string;
  readonly label: string;
};

/**
 * The single ordered source of truth for the page's anchored sections.
 * Nav hrefs, the scroll-spy order and each `<section id>` derive from this
 * list, so adding or renaming a section is one edit — not four.
 */
export const sections = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'playground', label: 'Playground' },
  { id: 'contact', label: 'Contact' },
] as const satisfies readonly Section[];

export type SectionId = (typeof sections)[number]['id'];

/**
 * Keyed view for the section components, derived from the ordered list so a
 * component never repeats its own id. The cast only restores what
 * `Object.fromEntries` widens away; the member set is exhaustive by
 * construction because every key comes from `sections`.
 */
export const sectionsById = Object.fromEntries(
  sections.map((section) => [section.id, section]),
) as { [K in SectionId]: Extract<(typeof sections)[number], { id: K }> };
