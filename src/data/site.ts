export type CertificationLink = {
  label: string;
  href: string;
};

export type Site = {
  name: string;
  role: string;
  about: {
    lead: string;
    currently?: string;
    open_to?: string;
  };
  // Public profile links only. Badge/certificate data lives on the issuing
  // platform, so the site stays a quiet pointer instead of a badge gallery.
  certifications: CertificationLink[];
  contact: {
    email?: string;
    github: string;
    linkedin?: string;
  };
};

export const site: Site = {
  name: 'Ahmad Hamid Balya',
  role: 'Software developer and Cloud & DevOps engineer',
  about: {
    lead:
      "I'm a fresh IT graduate who enjoys building software and caring about what happens " +
      "after the code is written: how it's deployed, monitored, and kept running.",
    currently:
      "Right now I'm deepening my cloud and DevOps fundamentals — containers, " +
      "infrastructure as code, and CI/CD — and putting them to work on this site's own deployment.",
    open_to: 'Open to junior software, cloud, and DevOps roles.',
  },
  certifications: [
    {
      label: 'Credly',
      href: 'https://www.credly.com/users/ahmad-hamid-balya/badges/credly',
    },
  ],
  contact: {
    email: 'ahmadhamidbalya@gmail.com',
    github: 'https://github.com/bal16',
    linkedin: 'https://www.linkedin.com/in/ahmad-hamid-balya-17313b327/',
  },
};
