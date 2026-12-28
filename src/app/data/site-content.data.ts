import { HealthArticle, HospitalProfile, SitePage, SitePageKey } from '../models/site-content.model';

export const HOSPITAL_PROFILE: HospitalProfile = {
  name: 'Mahamuni Homeopathy Hospital',
  location: 'Maharashtra, India'
};

export const SITE_PAGES: Record<SitePageKey, SitePage> = {
  about: {
    eyebrow: 'About the hospital',
    title: 'A closer introduction',
    summary: 'Mahamuni Homeopathy Hospital is based in Maharashtra, India. Additional hospital details will be added as they are confirmed.',
    cards: [
      {
        title: 'Hospital profile',
        description: 'The hospital’s history, facilities and services have not yet been provided.',
        status: 'Details to be confirmed'
      },
      {
        title: 'Location',
        description: 'The hospital is in Maharashtra, India. Its street address and directions have not yet been provided.',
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
    title: 'Make informed care decisions',
    summary: 'Details of the hospital’s services are not yet available. Before starting or changing care, discuss your individual situation with a qualified healthcare professional.',
    cards: [
      {
        title: 'Ask about your options',
        description: 'You can ask what a proposed plan involves, what benefits and risks are expected, what alternatives are available and when to follow up.',
        status: 'Patient guidance'
      },
      {
        title: 'Share your health information',
        description: 'Tell your healthcare professionals about medicines, supplements, allergies and other care you receive.',
        status: 'Patient guidance'
      },
      {
        title: 'Do not change prescribed care on your own',
        description: 'Speak with the clinician responsible for your care before stopping or changing prescribed medicines or treatment.',
        status: 'Patient safety'
      }
    ]
  },
  conditions: {
    eyebrow: 'Diseases and conditions',
    title: 'Information is not a diagnosis',
    summary: 'No condition-specific hospital guidance is available yet. A website cannot assess your individual symptoms or replace care from a qualified healthcare professional.',
    cards: [
      {
        title: 'When to seek care',
        description: 'For severe, sudden or worsening symptoms, seek urgent medical care through local emergency services or an appropriate nearby facility.',
        status: 'General safety information'
      },
      {
        title: 'Before making a health decision',
        description: 'Discuss questions about symptoms, diagnosis or treatment with a qualified healthcare professional who can consider your circumstances.',
        status: 'General safety information'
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
    summary: 'General guides to help you prepare for conversations about your health. These drafts are not a substitute for individual medical advice.',
    cards: [
      {
        title: 'Preparing for a healthcare consultation',
        description: 'A practical checklist for questions and information to discuss with your clinician.',
        status: 'Clinical review pending',
        href: '/articles/preparing-for-a-healthcare-consultation'
      },
      {
        title: 'Taking part in care decisions',
        description: 'Questions you may wish to ask when discussing a proposed care plan.',
        status: 'Clinical review pending',
        href: '/articles/taking-part-in-care-decisions'
      },
      {
        title: 'Using online health information',
        description: 'Ways to treat online health information cautiously and discuss it with a clinician.',
        status: 'Clinical review pending',
        href: '/articles/using-online-health-information'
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

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'preparing-for-a-healthcare-consultation',
    slug: 'preparing-for-a-healthcare-consultation',
    title: 'Preparing for a healthcare consultation',
    summary: 'A practical checklist for questions and information to discuss with your clinician.',
    reviewStatus: 'pending',
    sections: [
      {
        heading: 'Before your visit',
        paragraphs: [
          'Write down the questions or concerns you would like to discuss. If helpful, note when a concern began and how it has changed.',
          'Make a current list of medicines and supplements you use, and note any known allergies. Share this information with your healthcare professional.'
        ]
      },
      {
        heading: 'During the conversation',
        paragraphs: [
          'Ask for an explanation of the options being discussed, including expected benefits, possible risks, alternatives and follow-up.',
          'Tell the clinician about other care you receive. Do not stop or change prescribed medicines without first discussing it with the clinician responsible for your care.'
        ]
      },
      {
        heading: 'If you need care sooner',
        paragraphs: [
          'This guide cannot assess your health. For severe, sudden or worsening symptoms, seek urgent medical care through local emergency services or an appropriate nearby facility.'
        ]
      }
    ]
  },
  {
    id: 'taking-part-in-care-decisions',
    slug: 'taking-part-in-care-decisions',
    title: 'Taking part in care decisions',
    summary: 'Questions that can help you understand a proposed care plan.',
    reviewStatus: 'pending',
    sections: [
      {
        heading: 'Questions you can ask',
        paragraphs: [
          'You may ask what a proposed plan is intended to address, what benefits and risks are expected, what other options may be available, and when you should follow up.',
          'If any part of the explanation is unclear, ask for it to be explained in a different way or written down.'
        ]
      },
      {
        heading: 'Share relevant information',
        paragraphs: [
          'Tell each healthcare professional about medicines, supplements, allergies and other treatments or care you receive.',
          'Do not stop, start or change prescribed medicines based only on website information. Discuss changes with the clinician responsible for your care.'
        ]
      }
    ]
  },
  {
    id: 'using-online-health-information',
    slug: 'using-online-health-information',
    title: 'Using online health information',
    summary: 'A cautious approach to health information found on the internet.',
    reviewStatus: 'pending',
    sections: [
      {
        heading: 'Check what you are reading',
        paragraphs: [
          'Look for who created the information, when it was published or updated, and whether it explains its sources. Be cautious of promises of guaranteed results or advice to stop prescribed care.',
          'Online information cannot consider your full health history or determine what is right for you. Discuss questions with a qualified healthcare professional.'
        ]
      },
      {
        heading: 'Do not delay urgent care',
        paragraphs: [
          'Do not use a website to decide whether severe, sudden or worsening symptoms can wait. Seek urgent medical care through local emergency services or an appropriate nearby facility.'
        ]
      }
    ]
  }
];

export function isSitePageKey(value: unknown): value is SitePageKey {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(SITE_PAGES, value);
}
