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

/** Shown under the name — changes with the selected lens. */
export const headline: Record<Lens, string> = {
  data: 'Data Platform Engineer',
  ai: 'AI Engineer',
  genai: 'Generative AI Engineer',
}

/**
 * The 20-second pitch. Each version is assembled only from claims that appear
 * in the resume or on GitHub.
 */
export const pitch: Record<Lens, string> = {
  data:
    'I build data platforms and pipelines on Databricks, Snowflake, AWS and Azure, with five years ' +
    'of experience across healthcare, telecommunications and pharmaceuticals.',
  ai:
    'I build production AI for regulated healthcare: fine-tuned LLMs, RAG systems and the checks ' +
    'that keep them safe and accurate. Five years of experience across healthcare, ' +
    'telecommunications and pharmaceuticals.',
  genai:
    'I build production generative AI for regulated healthcare: RAG, fine-tuned LLMs, evaluation ' +
    'and MCP tools, on top of five years of AI and data engineering.',
}

/** One line of context under the pitch, per lens. */
export const subPitch: Record<Lens, string> = {
  data: 'Currently at Elevance Health. PhD candidate in Computer Science and published researcher.',
  ai: 'Currently at Elevance Health. PhD candidate in Computer Science and published researcher.',
  genai: 'Currently at Elevance Health. PhD candidate in Computer Science and published researcher.',
}

export const availability = 'Open to AI Engineer, Gen AI Engineer and Data Engineer roles'
