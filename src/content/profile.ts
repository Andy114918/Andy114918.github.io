import type { Lens } from './types'

export const profile = {
  name: 'Anirudh Edupuganti',
  location: 'Chicago, IL',
  email: 'anirudh1.edupuganti@gmail.com',
  phone: '+1 331-529-2780',
  linkedin: 'https://www.linkedin.com/in/anirudh-edupuganti-3a7a7827b/',
  siteUrl: 'https://andy114918.github.io',
  resumePath: '/resume.pdf',
  photo: '/media/anirudh.webp',
} as const

/** Shown under the name — changes with the selected lens. */
export const headline: Record<Lens, string> = {
  data: 'Data Platform Engineer',
  ai: 'AI & Data Platform Engineer',
  genai: 'Gen AI & Agent Engineer',
}

/**
 * The 20-second pitch. Each version is assembled only from claims that appear
 * in the resume, the published paper, or the government letter.
 */
export const pitch: Record<Lens, string> = {
  data:
    'Five years building production data platforms across AWS, Azure and GCP — a 5 TB ' +
    'zero-downtime Synapse migration, Databricks and Snowflake pipelines, an ML feature store, ' +
    'and multi-cloud infrastructure as code — in healthcare, telecom and pharma.',
  ai:
    'I build the pipelines that feed models and the systems that serve them. Five years of ' +
    'production data engineering across three clouds, plus RAG, MCP and multi-agent systems ' +
    'carried from proof of concept to deployed service — including a QLoRA-fine-tuned ' +
    'text-to-SQL model with its own evaluation set and hallucination guardrails.',
  genai:
    'RAG pipelines, MCP servers and LangGraph multi-agent orchestration, built on five years of ' +
    'production data infrastructure. I care most about the part most demos skip: golden sets, ' +
    'RAGAS and LLM-as-a-judge regression checks, distributed tracing, and cost accounting.',
}

/** One line of context under the pitch, per lens. */
export const subPitch: Record<Lens, string> = {
  data: 'Currently a PhD candidate in Computer Science. Patent holder and published researcher.',
  ai:
    'PhD candidate, two granted patents, and first author on a field-deployed IoT–AI system ' +
    'funded by the Government of India.',
  genai:
    'PhD candidate. I wrote a book on AI for non-technical readers, and shipped an LLM-driven ' +
    'control system now running in five villages.',
}

export const availability = 'Open to Data Engineer, AI Engineer and Gen AI Engineer roles'
