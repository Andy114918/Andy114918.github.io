import type { Lens } from './types'

export const profile = {
  name: 'Anirudh Edupuganti',
  location: 'Chicago, IL',
  email: 'anirudh1.edupuganti@gmail.com',
  phone: '+1 331-529-2780',
  linkedin: 'https://www.linkedin.com/in/anirudh-edupuganti-3a7a7827b/',
  github: 'https://github.com/Andy114918',
  resumePdf: '/Anirudh_Edupuganti_Resume.pdf',
  siteUrl: 'https://andy114918.github.io',
  photo: '/media/anirudh.webp',
} as const

/** Shown under the name; changes with the selected lens. */
export const headline: Record<Lens, string> = {
  data: 'Data and AI platforms for regulated healthcare',
  ai: 'AI Engineer for regulated healthcare',
  genai: 'Generative AI for regulated healthcare',
}

/** Two sentences, assembled only from claims that appear in the resume. */
export const pitch: Record<Lens, string> = {
  data:
    'I build the data platforms that production AI runs on, with the controls that HIPAA-protected ' +
    'data needs. Five years across healthcare, telecom and pharma, now at Elevance Health.',
  ai:
    'I build production AI for healthcare claims: fine-tuned LLMs, RAG, and the controls that ' +
    'HIPAA-protected data needs. Five years across healthcare, telecom and pharma, now at Elevance Health.',
  genai:
    'I build production generative AI for healthcare claims: RAG, fine-tuned LLMs, and the evaluation ' +
    'that keeps them accurate. Five years across healthcare, telecom and pharma, now at Elevance Health.',
}

/** States the target level. It is not a claim about a title already held. */
export const availability = 'Open to Staff-level AI engineering roles in regulated healthcare'
