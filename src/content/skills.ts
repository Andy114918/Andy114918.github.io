import type { SkillGroup } from './types'

/**
 * The first four groups match the resume. `provenance` says where a skill was
 * used, and is filled in only where the resume, a repo or a case study backs it.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-ml',
    name: 'AI and machine learning',
    summary: 'Fine-tuned LLMs, RAG and evaluation at Elevance Health; predictive models at Charter.',
    relevance: { data: 2, ai: 3, genai: 3 },
    skills: [
      { name: 'RAG', provenance: 'Data lineage assistant at Elevance Health' },
      { name: 'LoRA / QLoRA fine-tuning', provenance: 'SQL-generating LLM at Elevance Health' },
      { name: 'LLM evaluation', provenance: 'Evaluation framework at Elevance Health' },
      { name: 'Predictive modeling', provenance: 'Next-Best-Action model at Charter' },
      { name: 'Feature engineering', provenance: '50+ features at Charter' },
      { name: 'MLflow', provenance: 'Model registry at Charter' },
      { name: 'LlamaIndex and RAGAS', provenance: 'Dual-routing RAG project' },
      { name: 'LangChain', provenance: 'InsightForge capstone' },
      { name: 'LangGraph', provenance: 'Agent orchestration case study' },
      { name: 'scikit-learn' },
    ],
  },
  {
    id: 'data',
    name: 'Programming and data',
    summary: 'Production pipelines at Elevance Health and Charter.',
    relevance: { data: 3, ai: 3, genai: 2 },
    skills: [
      { name: 'Python', provenance: 'AI pipelines at Elevance Health' },
      { name: 'SQL', provenance: 'Elevance Health, Charter and KVK Tech' },
      { name: 'PySpark', provenance: 'Pipelines at Charter' },
      { name: 'Databricks', provenance: 'Models and pipelines at Charter' },
      { name: 'Snowflake', provenance: 'ML features at Charter' },
      { name: 'Dagster', provenance: 'Pipeline orchestration at Elevance Health' },
      { name: 'Pinecone', provenance: 'Dual-routing RAG project' },
      { name: 'PostgreSQL' },
      { name: 'Scala' },
      { name: 'R' },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud and deployment',
    summary: 'A 5 TB Azure migration at KVK Tech; Spark on Amazon EMR at Charter.',
    relevance: { data: 3, ai: 2, genai: 2 },
    skills: [
      { name: 'AWS: S3, EMR, ECS, SQS', provenance: 'EMR pipelines at Charter' },
      { name: 'Azure: Synapse, Data Factory', provenance: '5 TB migration at KVK Tech' },
      { name: 'Google Cloud: BigQuery, GKE', provenance: 'BigQuery at Indus Valley' },
      { name: 'FastAPI, Docker, Kafka', provenance: 'Dual-routing RAG project' },
      { name: 'Git and GitHub' },
      { name: 'Terraform' },
    ],
  },
  {
    id: 'governance',
    name: 'Analytics and governance',
    summary: 'HIPAA controls at Elevance Health; FDA audit controls at KVK Tech.',
    relevance: { data: 2, ai: 2, genai: 2 },
    skills: [
      { name: 'HIPAA, PII and PHI security', provenance: 'SQL sandbox at Elevance Health' },
      { name: 'Audit trails', provenance: 'Elevance Health and KVK Tech' },
      { name: '21 CFR Part 11', provenance: 'Equipment-tracking app at KVK Tech' },
      { name: 'Model risk' },
      { name: 'Power BI' },
      { name: 'Sigma' },
    ],
  },
  {
    id: 'mcp-tools',
    name: 'MCP and developer tools',
    summary: 'Three MCP servers: job-finder, ai-web-crawler and weather.',
    relevance: { data: 1, ai: 3, genai: 3 },
    skills: [
      { name: 'Model Context Protocol (MCP)', provenance: 'job-finder, ai-web-crawler, weather server' },
      { name: 'TypeScript and Node.js', provenance: 'job-finder, ai-web-crawler' },
      { name: 'Cloudflare Workers and D1', provenance: 'job-finder' },
      { name: 'SQLite', provenance: 'ai-web-crawler' },
      { name: 'GitHub Actions', provenance: 'job-finder, Cloud Atlas, this site' },
      { name: 'Streamlit', provenance: 'InsightForge capstone' },
    ],
  },
]
