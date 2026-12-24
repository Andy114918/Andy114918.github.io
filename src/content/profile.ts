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

/**
 * Shown under the name; changes with the selected lens. "Staff-level" describes
 * scope and target. Held titles are in experience.ts and stay as they are.
 */
export const headline: Record<Lens, string> = {
  data: 'Staff-level Data and AI Engineer, regulated healthcare',
  ai: 'Staff-level AI Engineer, regulated healthcare',
  genai: 'Staff-level Generative AI Engineer, regulated healthcare',
}

/** Two short sentences, so the results still fit on a phone's first screen. */
export const pitch: Record<Lens, string> = {
  data:
    'I build the data platforms that production healthcare AI runs on. I set technical direction, ' +
    'lead design reviews and mentor engineers.',
  ai:
    'I build production AI for healthcare claims: fine-tuned LLMs, RAG and HIPAA controls. ' +
    'I set technical direction, lead design reviews and mentor engineers.',
  genai:
    'I build production generative AI for healthcare claims: RAG, fine-tuned LLMs and evaluation. ' +
    'I set technical direction, lead design reviews and mentor engineers.',
}

/** The level he is looking for. */
export const availability = 'Open to Staff AI engineering roles'

export const current = 'Now at Elevance Health, with five years in healthcare, telecom and pharma'
