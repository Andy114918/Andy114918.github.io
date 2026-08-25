import type { Role } from './types'

/**
 * Every bullet is tagged with the lenses it is relevant to, so the Experience
 * section shows a genuinely different (and shorter) read per hiring track
 * rather than dumping all bullets and hoping the reader filters.
 */
export const roles: Role[] = [
  {
    id: 'elevance',
    title: 'AI / Data Platform Engineer (Data Engineer IV)',
    company: 'Elevance Health',
    location: 'Chicago, IL',
    period: '02/2024 – Present',
    summary:
      'Fine-tuned and shipped an in-house text-to-SQL model with its own evaluation set, ' +
      'guardrails and a HIPAA-compliant execution sandbox.',
    stack: ['QLoRA', 'Claude Code', 'MCP', 'RAG', 'Vector embeddings', 'T-SQL', 'CI/CD'],
    bullets: [
      {
        text:
          'Replaced manual SSMS development by fine-tuning an open-source LLM via QLoRA on ' +
          'curated query pairs, enabling autonomous generation, optimization and execution of ' +
          'complex SQL data-cleansing procedures.',
        lenses: ['ai', 'genai'],
      },
      {
        text:
          'Built a sandboxed execution environment with dynamic schema validation that rejects ' +
          'hallucinated columns and syntax errors instantly, maintaining HIPAA/BAA compliance ' +
          'through role-scoped credentials and complete audit trails.',
        lenses: ['ai', 'genai', 'data'],
      },
      {
        text:
          'Partnered with claims operations and actuarial teams to translate payer business ' +
          'rules — eligibility, COB, provider hierarchy — into structured specs and labeled ' +
          'examples, creating the evaluation set for the text-to-SQL model.',
        lenses: ['ai', 'genai'],
      },
      {
        text:
          'Defined success metrics (execution accuracy, hallucinated-column rate, analyst rework ' +
          'hours) and ran a continuous SME review loop, driving accuracy improvements across ' +
          'iterative model releases.',
        lenses: ['ai', 'genai'],
      },
      {
        text:
          'Authored custom Claude Code skills enforcing Agentic Test-Driven Development, ' +
          'requiring the model to write and pass SME-supplied business-rule test cases for every ' +
          'generated query before commit.',
        lenses: ['genai', 'ai'],
      },
      {
        text:
          'Deployed an MCP-enabled RAG chatbot over a centralized lineage vector store, letting ' +
          'business users self-serve questions on data lineage, table semantics and field ' +
          'definitions — deflecting manual analyst requests.',
        lenses: ['ai', 'genai'],
      },
      {
        text:
          'Encoded proprietary claims, member and provider data dictionaries as vector ' +
          'embeddings, giving agents the domain context to map ambiguous source fields and flag ' +
          'schema drift before it reached regulatory reporting.',
        lenses: ['ai', 'data'],
      },
      {
        text:
          'Integrated Claude Code into the ETL CI/CD pipeline as an orchestration layer for ' +
          'daily data validation and database routing, with deterministic guardrails on schema ' +
          'changes and production writes.',
        lenses: ['data', 'genai'],
      },
      {
        text:
          'Owned an end-to-end AI-driven healthcare platform, from problem framing with clinical ' +
          'stakeholders to shipping autonomous agentic data workflows into production.',
        lenses: ['data', 'ai', 'genai'],
      },
      {
        text:
          'Orchestrated AI-assisted weekly production releases across 3 environments, cutting ' +
          'release defects by 60% and deployment time from 5 hours to 2.',
        lenses: ['data', 'ai'],
      },
    ],
    metrics: [
      {
        id: 'elevance-defects',
        value: '60%',
        label: 'fewer release defects',
        context: 'AI-assisted weekly releases across three environments',
        source: 'resume',
        sourceNote: 'Resume — Elevance Health',
        lenses: ['data', 'ai'],
        measured: true,
      },
      {
        id: 'elevance-deploy',
        value: '5h → 2h',
        label: 'deployment time',
        context: 'Weekly production release orchestration',
        source: 'resume',
        sourceNote: 'Resume — Elevance Health',
        lenses: ['data'],
        measured: true,
      },
    ],
  },
  {
    id: 'charter',
    title: 'Data Platform Engineer (Data Engineer IV)',
    company: 'Charter Communications',
    location: 'Stamford, CT',
    period: '07/2022 – 01/2024',
    summary:
      'Built a predictive risk model and ML feature store feeding Next-Best-Action decisions ' +
      'into PEGA, on Databricks and Snowflake.',
    stack: ['Databricks', 'Snowflake', 'MLflow', 'PySpark', 'AWS EMR', 'Terraform', 'PEGA'],
    bullets: [
      {
        text:
          'Developed a predictive risk model in Databricks on historical Snowflake data, serving ' +
          'inferences via REST APIs into PEGA as Next-Best-Action recommendations that reduced ' +
          'manual business reviews by 30%.',
        lenses: ['ai', 'data', 'genai'],
      },
      {
        text:
          'Designed a centralized ML feature store in Snowflake with domain SMEs, standardizing ' +
          'business logic across 50+ curated features for consistent reuse across downstream ' +
          'models.',
        lenses: ['ai', 'data'],
      },
      {
        text:
          'Integrated MLflow across Databricks and Snowflake for model registry and versioning, ' +
          'cutting production deployment time from weeks to days.',
        lenses: ['ai', 'genai', 'data'],
      },
      {
        text:
          'Orchestrated end-to-end data architectures via AWS REST integrations — extracting ' +
          'PEGA process data, transforming it in Databricks PySpark, loading to Snowflake for 5 ' +
          'downstream consumer apps.',
        lenses: ['data', 'ai'],
      },
      {
        text:
          'Engineered scalable ETL pipelines on Databricks and Amazon EMR, turning high-volume ' +
          'raw data into modeling-ready datasets with automated quality checks mapped to ' +
          'compliance rules.',
        lenses: ['data', 'ai'],
      },
      {
        text:
          'Provisioned enterprise ML and data infrastructure on AWS with Terraform, managing the ' +
          'full lifecycle of Databricks workspaces, EMR clusters and Snowflake stages.',
        lenses: ['data', 'genai'],
      },
      {
        text:
          'Tuned compute across Databricks clusters and Snowflake warehouses, cutting AWS spend ' +
          'by 30% and ML pipeline runtime by 20% through autoscaling, spot instances and Spark ' +
          'partition strategies.',
        lenses: ['data', 'ai'],
      },
      {
        text:
          'Accelerated deployment timelines by 60% with automated CI/CD, Docker containerization ' +
          'and queue-based AWS async processing for high-throughput PEGA ML inference.',
        lenses: ['data', 'ai', 'genai'],
      },
    ],
    metrics: [
      {
        id: 'charter-nba',
        value: '30%',
        label: 'fewer manual business reviews',
        context: 'Databricks risk model served into PEGA as Next-Best-Action recommendations',
        source: 'resume',
        sourceNote: 'Resume — Charter Communications',
        lenses: ['ai', 'genai', 'data'],
        measured: true,
      },
      {
        id: 'charter-mlflow',
        value: 'weeks → days',
        label: 'model deployment time',
        context: 'MLflow model registry and versioning across Databricks and Snowflake',
        source: 'resume',
        sourceNote: 'Resume — Charter Communications',
        lenses: ['ai', 'genai'],
        measured: true,
      },
      {
        id: 'charter-features',
        value: '50+',
        label: 'curated ML features',
        context: 'Centralized feature store in Snowflake, standardized with domain SMEs',
        source: 'resume',
        sourceNote: 'Resume — Charter Communications',
        lenses: ['ai', 'data'],
        measured: true,
      },
      {
        id: 'charter-spend',
        value: '30%',
        label: 'lower cloud spend',
        context: 'Databricks and Snowflake tuning via autoscaling, spot capacity and partitioning',
        source: 'resume',
        sourceNote: 'Resume — Charter Communications',
        lenses: ['data', 'ai'],
        measured: true,
      },
      {
        id: 'charter-runtime',
        value: '20%',
        label: 'shorter ML pipeline runtime',
        context: 'Same compute tuning programme',
        source: 'resume',
        sourceNote: 'Resume — Charter Communications',
        lenses: ['data'],
        measured: true,
      },
      {
        id: 'charter-deploy',
        value: '60%',
        label: 'faster deployments',
        context: 'Automated CI/CD, Docker, queue-based async processing',
        source: 'resume',
        sourceNote: 'Resume — Charter Communications',
        lenses: ['data', 'genai'],
        measured: true,
      },
    ],
  },
  {
    id: 'kvk',
    title: 'Data Engineer / Developer',
    company: 'KVK Tech',
    location: 'Newtown, PA',
    period: '12/2021 – 07/2022',
    summary: 'Led a 5 TB zero-downtime warehouse migration and built the Azure platform under it.',
    stack: ['Azure Synapse', 'ADLS Gen2', 'Data Factory', 'Dataproc', 'Spark', 'Key Vault'],
    bullets: [
      {
        text:
          'Led the zero-downtime migration of a 5 TB legacy warehouse to Azure Synapse ' +
          'Analytics — mapping reporting sources with finance operations, designing distribution ' +
          'keys and implementing workload management — cutting query latency by 80%.',
        lenses: ['data', 'ai'],
      },
      {
        text:
          'Architected an end-to-end Azure platform spanning ADLS Gen2 landing zones, Synapse ' +
          'dedicated pools and Key Vault integration, right-sizing compute against stakeholder ' +
          'SLAs and budget constraints.',
        lenses: ['data'],
      },
      {
        text:
          'Engineered Azure Data Factory pipelines with self-hosted integration runtimes, ' +
          'parameterized templates and incremental watermark loads, reducing manual reprocessing ' +
          'by 40%.',
        lenses: ['data'],
      },
      {
        text:
          'Built high-volume pipelines on Google Dataproc integrating Spark and Hadoop, ' +
          'optimizing executor memory and shuffle partitions on ephemeral clusters and cutting ' +
          'GCP compute costs by 25%.',
        lenses: ['data', 'ai'],
      },
      {
        text:
          'Developed custom Spark UDFs and DataFrame transformations encoding business rules — ' +
          'equipment utilization windows, calibration intervals — into reusable feature sets for ' +
          'downstream predictive models.',
        lenses: ['data', 'ai'],
      },
      {
        text:
          'Translated 21 CFR Part 11 requirements into an FDA-compliant equipment-tracking ' +
          'application with strict audit trails, replacing manual spreadsheet logs across ' +
          'multiple sites.',
        lenses: ['data'],
      },
    ],
    metrics: [
      {
        id: 'kvk-migration',
        value: '5 TB',
        label: 'warehouse migrated',
        context: 'To Azure Synapse Analytics with zero downtime',
        source: 'resume',
        sourceNote: 'Resume — KVK Tech',
        lenses: ['data'],
        measured: true,
      },
      {
        id: 'kvk-latency',
        value: '80%',
        label: 'lower query latency',
        context: 'Post-migration, via distribution keys and workload management',
        source: 'resume',
        sourceNote: 'Resume — KVK Tech',
        lenses: ['data', 'ai'],
        measured: true,
      },
      {
        id: 'kvk-reprocessing',
        value: '40%',
        label: 'less manual reprocessing',
        context: 'Azure Data Factory incremental watermark loads and parameterized templates',
        source: 'resume',
        sourceNote: 'Resume — KVK Tech',
        lenses: ['data'],
        measured: true,
      },
      {
        id: 'kvk-gcp',
        value: '25%',
        label: 'lower GCP compute cost',
        context: 'Dataproc executor memory and shuffle-partition tuning on ephemeral clusters',
        source: 'resume',
        sourceNote: 'Resume — KVK Tech',
        lenses: ['data'],
        measured: true,
      },
    ],
  },
  {
    id: 'indus',
    title: 'Data Engineer Intern',
    company: 'Indus Valley',
    location: 'Miamisburg, OH',
    period: '09/2021 – 11/2021',
    summary: 'Automated ETL, Airflow orchestration and BigQuery modeling on GCP.',
    stack: ['GCP', 'Dataproc', 'PySpark', 'BigQuery', 'Airflow', 'Terraform', 'Tableau'],
    bullets: [
      {
        text:
          'Engineered PySpark jobs on Dataproc for complex transformations, handling null ' +
          'imputation and schema validation.',
        lenses: ['data', 'ai'],
      },
      {
        text:
          'Authored advanced SQL in BigQuery to build optimized star-schema models, accelerating ' +
          'dashboard rendering times.',
        lenses: ['data'],
      },
      {
        text:
          'Orchestrated batch ETL workflows with Apache Airflow, implementing error handling and ' +
          'task dependency tracking.',
        lenses: ['data'],
      },
      {
        text:
          'Provisioned cloud infrastructure with Terraform and integrated CI/CD for pipeline ' +
          'code using Git.',
        lenses: ['data'],
      },
      {
        text: 'Developed product dashboards in Tableau over classified, organized data assets.',
        lenses: ['data'],
      },
    ],
    metrics: [],
  },
  {
    id: 'isro',
    title: 'Software Programming Intern',
    company: 'ISRO — Indian Space Research Organisation',
    location: 'Hyderabad, India',
    period: '01/2019 – 04/2019',
    summary: 'Deep learning for automated cloud cover detection on Sentinel satellite imagery.',
    stack: ['Python', 'Deep learning', 'Sentinel imagery'],
    bullets: [
      {
        text: 'Developed a Python-based deep learning solution for automated cloud cover detection.',
        lenses: ['data', 'ai', 'genai'],
      },
      {
        text:
          'Engineered a data transformation pipeline for processing raw Sentinel satellite images.',
        lenses: ['data', 'ai'],
      },
      {
        text: 'Trained and evaluated the image recognition model to 78% detection accuracy.',
        lenses: ['ai', 'genai'],
      },
    ],
    metrics: [
      {
        id: 'isro-accuracy',
        value: '78%',
        label: 'cloud detection accuracy',
        context: 'Deep learning model on raw Sentinel satellite imagery',
        source: 'resume',
        sourceNote: 'Resume — ISRO internship',
        lenses: ['ai'],
        measured: true,
      },
    ],
  },
]
