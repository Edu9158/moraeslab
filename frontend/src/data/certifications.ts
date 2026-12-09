export type Certification = {
  id: string;
  title: string;
  issuer: string;
  period: string;
  skills: string[];
  url?: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'if-goiano-informatica',
    title: 'Technical Course in Informatics for the Internet',
    issuer: 'IF Goiano — Campus Ceres',
    period: '2020 – 2023',
    skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Databases'],
  },
];
