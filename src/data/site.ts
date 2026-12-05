import type { SiteConfig } from '#/data/types';

export type { Certification, Site, SiteConfig } from '#/data/types';

export const siteConfig: SiteConfig = {
  name: 'Ahmad Hamid Balya',
  role: 'Software developer and Cloud & DevOps engineer',
  about: {
    lead:
      "I'm a fresh IT graduate who builds web apps, APIs, and cloud setups. " +
      'What interests me most happens after the code is written: deploying it and keeping it running.',
    currently:
      "Right now I'm focused on containers, infrastructure as code, and CI/CD, " +
      "putting those fundamentals to work on this site's own deployment.",
    open_to: 'Open to junior software, cloud, and DevOps roles.',
  },
  contact: {
    email: 'ahmadhamidbalya@gmail.com',
    github: 'https://github.com/bal16',
    linkedin: 'https://www.linkedin.com/in/ahmad-hamid-balya-17313b327/',
  },
};
