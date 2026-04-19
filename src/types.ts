export type Language = 'ar' | 'en';

export interface NavItem {
  title: Record<Language, string>;
  href: string;
}

export interface Specialty {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
}

export interface Affiliation {
  id: string;
  name: Record<Language, string>;
  description?: Record<Language, string>;
  logo?: string;
}

export interface Translation {
  nav: {
    home: string;
    about: string;
    specialties: string;
    affiliations: string;
    contact: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    introTitle: string;
    introBody: string;
    specialtiesTitle: string;
    trustTitle: string;
    experienceYears: string;
    expertiseTitle: string;
  };
  about: {
    title: string;
    bio: string;
    education: string;
    philosophy: string;
  };
  contact: {
    title: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    submit: string;
    info: string;
    address: string;
    phone: string;
    workingHours: string;
  };
  footer: {
    rights: string;
    links: string;
  };
}
