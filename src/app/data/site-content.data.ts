import { HealthArticle, HospitalProfile, SitePage, SitePageKey } from '../models/site-content.model';

export const HOSPITAL_PROFILE: HospitalProfile = {
  name: 'Mahamuni Homeopathy Hospital',
  location: 'Maharashtra, India'
};

export const SITE_PAGES: Record<SitePageKey, SitePage> = {
  about: {
    eyebrow: 'About the hospital',
    title: 'A closer introduction',
    summary: 'Verified information about the hospital will be added here as it is provided.',
    cards: [
      {
        title: 'Hospital profile',
        description: 'History, facilities and the hospital’s approach to patient care are awaiting confirmation.',
        status: 'Details to be confirmed'
      },
      {
        title: 'Location',
        description: 'Maharashtra, India. The full address and directions have not yet been provided.',
        status: 'Address pending'
      }
    ]
  },
  doctors: {
    eyebrow: 'Our doctors',
    title: 'Meet the care team',
    summary: 'Practitioner profiles will be published after qualifications and profile details are verified.',
    cards: [
      {
        title: 'Practitioner profiles',
        description: 'Names, qualifications, areas of practice and availability will be added when confirmed.',
        status: 'Profiles pending verification'
      }
    ]
  },
  treatments: {
    eyebrow: 'Treatments',
    title: 'Information about care',
    summary: 'Treatment information is being prepared for clinical review. No treatment recommendations are provided here.',
    cards: [
      {
        title: 'Treatment information',
        description: 'Details will be published only after review by an appropriately qualified clinician.',
        status: 'Clinical review pending'
      }
    ]
  },
  conditions: {
    eyebrow: 'Diseases and conditions',
    title: 'Health information, carefully considered',
    summary: 'Condition-specific information is being prepared for clinical review and should not be used to self-diagnose.',
    cards: [
      {
        title: 'Condition information',
        description: 'Reviewed information and guidance on when to seek care will be added after clinical review.',
        status: 'Clinical review pending'
      }
    ]
  },
  gallery: {
    eyebrow: 'Gallery',
    title: 'A look around the hospital',
    summary: 'Hospital-approved images will be added when available.',
    cards: [
      {
        title: 'Images coming soon',
        description: 'Only approved images will be displayed. No patient photographs are shown on this page.',
        status: 'Gallery in preparation'
      }
    ]
  },
  articles: {
    eyebrow: 'Health articles',
    title: 'Patient information',
    summary: 'Health articles will be added after their content has been prepared and reviewed.',
    cards: [
      {
        title: 'Articles in preparation',
        description: 'Patient-friendly health information will be published here after appropriate review.',
        status: 'Coming soon'
      }
    ]
  },
  articleDetail: {
    eyebrow: 'Patient guide',
    title: 'Preparing for a healthcare consultation',
    summary: 'A few practical ways to prepare for a conversation with a healthcare professional.',
    cards: []
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Contact details and directions',
    summary: 'The hospital’s address, phone number, email and opening hours have not yet been provided.',
    cards: [
      {
        title: 'Address',
        description: 'Full hospital address to be confirmed.',
        status: 'Not yet provided'
      },
      {
        title: 'Phone and email',
        description: 'Verified contact details to be added when supplied.',
        status: 'Not yet provided'
      },
      {
        title: 'Opening hours',
        description: 'Clinic hours to be confirmed by the hospital.',
        status: 'Not yet provided'
      }
    ]
  }
};

export const HEALTH_ARTICLES: HealthArticle[] = [];

export function isSitePageKey(value: unknown): value is SitePageKey {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(SITE_PAGES, value);
}
