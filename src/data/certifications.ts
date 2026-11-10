export type Certification = {
  label: string;
  href: string;
  issuer?: string;
};

export const certifications: Certification[] = [
  {
    label: 'Credly',
    href: 'https://www.credly.com/users/ahmad-hamid-balya/badges/credly',
    issuer: 'Credly',
  },
  {
    label: 'Google Cloud Skills Boost',
    href: 'https://www.skills.google/public_profiles/56da1121-8762-46c4-88d5-f970eb2c172a',
    issuer: 'Google Cloud',
  },
  {
    label: 'Dicoding',
    href: 'https://www.dicoding.com/users/bal-balyaaa',
    issuer: 'Dicoding',
  },
  {
    label: 'Others',
    href: 'https://www.linkedin.com/in/ahmad-hamid-balya-17313b327/details/certifications',
    issuer: 'LinkedIn',
  },
];
