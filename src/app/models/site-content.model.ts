export type SitePageKey =
  | 'about'
  | 'doctors'
  | 'treatments'
  | 'conditions'
  | 'gallery'
  | 'articles'
  | 'articleDetail'
  | 'contact';

export interface SitePage {
  eyebrow: string;
  title: string;
  summary: string;
  cards: ContentCard[];
}

export interface ContentCard {
  title: string;
  description: string;
  status?: string;
  href?: string;
}

export interface HospitalProfile {
  name: string;
  location: string;
  address?: string;
  phone?: string;
  email?: string;
  hours?: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  qualifications: string[];
  specialties: string[];
  biography: string;
  imageUrl?: string;
}

export interface Treatment {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
}

export interface ConditionInformation {
  id: string;
  slug: string;
  name: string;
  overview: string;
  disclaimer: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  altText: string;
  caption: string;
}

export interface HealthArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
  reviewStatus?: 'pending' | 'reviewed';
  reviewedBy?: string;
  publishedAt?: string;
}

export interface AppointmentRequest {
  name: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  reason?: string;
}
