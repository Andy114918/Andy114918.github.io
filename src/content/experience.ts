import type { Lens, Role } from './types'

/**
 * Work history, matching the downloadable resume line for line. Each bullet has
 * a short label so the section can be scanned in a few seconds. The two
 * internships are older roles that the one-page resume leaves out.
 */
const ALL: Lens[] = ['data', 'ai', 'genai']

export const roles: Role[] = [
  {
    id: 'elevance',
    title: 'AI / Data Platform Engineer (Data Engineer IV)',
    company: 'Elevance Health',
    industry: 'Healthcare',
    location: 'Chicago, IL',
    period: 'Feb 2024 – Present',
    summary:
      'I build generative AI systems for healthcare claims, with the safety checks that HIPAA-protected data needs.',
    stack: ['Python', 'Dagster', 'QLoRA', 'RAG', 'SQL', 'LLM evaluation'],
    bullets: [
      {
        label: 'AI pipelines',
        extra: true,
        text:
          'Built production generative AI pipelines for healthcare claims using Python and Dagster, with automated alerts, drift detection, and staged releases with rollback.',
        lenses: ALL,
      },
      {
        label: 'Fine-tuning',
        text:
          'Fine-tuned an open-source LLM using QLoRA to generate complex SQL, reducing manual query development time by 25%.',
        lenses: ALL,
      },
      {
        label: 'Safe SQL sandbox',
        extra: true,
        text:
          'Built a SQL execution sandbox with schema validation, prompt-injection defenses, role-based access, and audit trails for HIPAA-protected data.',
        lenses: ALL,
      },
      {
        label: 'RAG for data lineage',
        text:
          'Deployed a RAG system that lets people look up table and field definitions themselves, reducing ad hoc analyst requests by 20%.',
        lenses: ALL,
      },
      {
        label: 'LLM evaluation',
        text:
          'Built an evaluation framework with the actuarial and claims teams that tracks accuracy, false positives, and rework hours. Reduced rework by 20%.',
        lenses: ALL,
      },
    ],
    metrics: [
      {
        id: 'elevance-sql',
        value: '25%',
        label: 'less manual query development time',
        context: 'QLoRA fine-tuned open-source LLM that generates complex SQL',
        source: 'resume',
        sourceNote: 'Resume, Elevance Health',
        lenses: ALL,
        measured: true,
      },
      {
        id: 'elevance-requests',
        value: '20%',
        label: 'fewer ad hoc analyst requests',
        context: 'RAG system over a centralized data lineage store',
        source: 'resume',
        sourceNote: 'Resume, Elevance Health',
        lenses: ALL,
        measured: true,
      },
      {
        id: 'elevance-rework',
        value: '20%',
        label: 'less rework',
        context: 'LLM evaluation framework built with actuarial and claims teams',
        source: 'resume',
        sourceNote: 'Resume, Elevance Health',
        lenses: ALL,
        measured: true,
      },
      {
        id: 'elevance-teams',
        value: '2 teams',
        label: 'on the LLM evaluation framework I built',
        context: 'Actuarial and claims; tracks accuracy, false positives and rework hours',
        source: 'resume',
        sourceNote: 'Resume, Elevance Health',
        lenses: ALL,
        heroOnly: true,
        measured: true,
      },
    ],
  },
  {
    id: 'charter',
    title: 'Data Platform Engineer (Data Engineer IV)',
    company: 'Charter Communications',
    industry: 'Telecommunications',
    location: 'Stamford, CT',
    period: 'Jul 2022 – Jan 2024',
    summary:
      'I built the predictive model, reusable features and pipelines behind next-best-action recommendations.',
    stack: ['Databricks', 'Snowflake', 'MLflow', 'PySpark', 'SQL', 'Amazon EMR', 'Pega'],
    bullets: [
      {
        label: 'Predictive model',
        text:
          'Deployed a Next-Best-Action predictive model in Databricks using Snowflake data, reducing manual business reviews by 30%.',
        lenses: ALL,
      },
      {
        label: 'Feature engineering',
        text:
          'Curated 50+ reusable ML features in Snowflake and translated Pega operational workflows into model inputs.',
        lenses: ALL,
      },
      {
        label: 'MLOps',
        text:
          'Integrated MLflow for model versioning and registry management, reducing deployment cycles from weeks to days.',
        lenses: ALL,
      },
      {
        label: 'Data pipelines',
        extra: true,
        text:
          'Built PySpark and SQL pipelines on Databricks and Amazon EMR with automated data quality checks.',
        lenses: ALL,
      },
    ],
    metrics: [
      {
        id: 'charter-nba',
        value: '30%',
        label: 'fewer manual business reviews',
        context: 'Next-Best-Action predictive model in Databricks',
        source: 'resume',
        sourceNote: 'Resume, Charter Communications',
        lenses: ALL,
        measured: true,
      },
      {
        id: 'charter-features',
        value: '50+',
        label: 'reusable ML features',
        context: 'Curated in Snowflake',
        source: 'resume',
        sourceNote: 'Resume, Charter Communications',
        lenses: ALL,
        measured: true,
      },
      {
        id: 'charter-mlflow',
        value: 'weeks → days',
        label: 'model deployment cycle',
        context: 'MLflow model versioning and registry',
        source: 'resume',
        sourceNote: 'Resume, Charter Communications',
        lenses: ALL,
        measured: true,
      },
    ],
  },
  {
    id: 'kvk',
    title: 'Data Engineer / Developer',
    company: 'KVK Tech',
    industry: 'Pharmaceuticals',
    location: 'Newtown, PA',
    period: 'Dec 2021 – Jul 2022',
    summary:
      'I moved a financial reporting warehouse to the cloud and built an equipment-tracking app for an FDA-regulated manufacturer.',
    stack: ['Azure Synapse', 'Apache Spark', 'SQL', '21 CFR Part 11'],
    bullets: [
      {
        label: 'Cloud migration',
        text:
          'Migrated a 5 TB financial reporting warehouse to Azure Synapse with zero downtime and reduced query latency by 80%.',
        lenses: ALL,
      },
      {
        label: 'Spark features',
        extra: true,
        text: 'Developed Spark UDFs for equipment utilization and calibration features.',
        lenses: ALL,
      },
      {
        label: 'Regulated application',
        text: 'Built an equipment-tracking application with 21 CFR Part 11 audit controls.',
        lenses: ALL,
      },
    ],
    metrics: [
      {
        id: 'kvk-migration',
        value: '5 TB',
        label: 'warehouse moved with zero downtime',
        context: 'Financial reporting warehouse moved to Azure Synapse',
        source: 'resume',
        sourceNote: 'Resume, KVK Tech',
        lenses: ALL,
        measured: true,
      },
      {
        id: 'kvk-latency',
        value: '80%',
        label: 'lower query latency',
        context: 'After the Azure Synapse migration',
        source: 'resume',
        sourceNote: 'Resume, KVK Tech',
        lenses: ALL,
        measured: true,
      },
      {
        id: 'kvk-part11',
        value: 'Part 11',
        label: 'audit controls built in',
        context: 'Equipment-tracking app for FDA 21 CFR Part 11 records',
        source: 'resume',
        sourceNote: 'Resume, KVK Tech',
        lenses: ALL,
        measured: true,
      },
    ],
  },
  {
    id: 'indus',
    title: 'Data Engineer Intern',
    company: 'Indus Valley',
    location: 'Miamisburg, OH',
    period: 'Sep – Nov 2021',
    early: true,
    summary: 'Built PySpark jobs on Dataproc, BigQuery models and Airflow workflows on Google Cloud.',
    stack: ['Google Cloud', 'PySpark', 'BigQuery', 'Airflow', 'Terraform'],
    bullets: [
      {
        text: 'Built PySpark jobs on Dataproc, BigQuery models and Airflow workflows on Google Cloud.',
        lenses: ALL,
      },
    ],
    metrics: [],
  },
  {
    id: 'isro',
    title: 'Software Programming Intern',
    company: 'ISRO',
    location: 'Hyderabad, India',
    period: 'Jan – Apr 2019',
    early: true,
    summary: 'Trained a deep learning model that detects cloud cover in Sentinel satellite images.',
    stack: ['Python', 'Deep learning', 'Satellite imagery'],
    bullets: [
      {
        text: 'Trained a deep learning model that detects cloud cover in Sentinel satellite images.',
        lenses: ALL,
      },
    ],
    metrics: [],
  },
]
