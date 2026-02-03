
export type Language = 'en' | 'mm' | 'th';

export interface TrilingualText {
  en: string;
  mm: string;
  th: string;
}

export interface EducationEntry {
  year: string;
  degree: TrilingualText;
  school: TrilingualText;
}

export interface ExperienceEntry {
  role: TrilingualText;
  org: TrilingualText;
  period: string;
  desc: TrilingualText;
}

export interface PublicationEntry {
  title: TrilingualText;
  abstract: TrilingualText;
  link: string;
  gemLink?: string;
  year: string;
}

export interface ContactInfo {
  phone: string[];
  email: string[];
  social: {
    facebook: string;
    line: string;
  };
}

export interface Profile {
  name: TrilingualText;
  alias: TrilingualText;
  title: TrilingualText;
  location: TrilingualText;
  bio: TrilingualText;
  fullBio: { en: string[]; mm: string[]; th: string[] };
  education: EducationEntry[];
  experience: ExperienceEntry[];
  publications: PublicationEntry[];
  contact: ContactInfo;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
