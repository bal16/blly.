// Single source for the Selected Work accordion (sitemap §3). The array IS
// the curated list — its order is the accordion order; no featured flag in
// the single-page MVP. Fill the fields manually; the panel body still renders
// a skeleton until real case-study content is wired.
export type Project = {
  /** Short label shown on the strip and the open panel. */
  title: string;
  /** One-line impact statement. */
  summary: string;
  tags: string[];
  /**
   * Required — every project gets a shot (asset under public/, e.g.
   * "/shots/project-01.png"). Rendered as the open panel's backdrop; an
   * empty string falls back to the skeleton until the image is added.
   */
  thumbnail: string;
  /** Live demo, case study, or repo link. */
  href?: string;
};

export const projects: Project[] = [
  { title: 'Project 01', summary: '', tags: [], thumbnail: '' },
  { title: 'Project 02', summary: '', tags: [], thumbnail: '' },
  { title: 'Project 03', summary: '', tags: [], thumbnail: '' },
  { title: 'Project 04', summary: '', tags: [], thumbnail: '' },
];
