/**
 * Projects that live on GitHub, plus the weather MCP server that runs locally.
 *
 * Every count here was checked against the repository it describes. When a repo
 * changes, update this file and nothing else.
 */
export type Diagram =
  | { kind: 'flow'; steps: { title: string; detail: string }[]; label: string }
  | { kind: 'match'; heading: string; rows: { from: string; to: string }[]; label: string }

export interface GithubProject {
  id: string
  name: string
  tagline: string
  problem: string
  features: string[]
  stack: string[]
  /** Unset when the code is not published. */
  repoUrl?: string
  liveUrl?: string
  liveLabel?: string
  /** Featured projects lead with one result and a small diagram. */
  featured?: {
    result: string
    resultLabel: string
    points: [string, string]
    diagram: Diagram
  }
  note?: string
}

export interface Experiment {
  id: string
  name: string
  summary: string
  stack: string[]
  repoUrl: string
}

const GH = 'https://github.com/Andy114918'

export const githubUrl = GH

export const githubProjects: GithubProject[] = [
  {
    id: 'job-finder',
    name: 'job-finder',
    featured: {
      result: 'Every hour',
      resultLabel: 'new US job postings, minus the ones already applied to',
      points: [
        'Recognizes the same job when another vendor reposts it under a new title',
        'Claude prepares each application; nothing is emailed until the user approves',
      ],
      diagram: {
        kind: 'flow',
        label: 'How job-finder works',
        steps: [
          { title: 'Job boards and career pages', detail: 'collected hourly' },
          { title: 'Private MCP server', detail: 'filters and removes reposts' },
          { title: 'Claude', detail: 'search, tailor, apply' },
        ],
      },
    },
    tagline: 'A private job-search server that works inside Claude',
    problem:
      'The same contract role is often reposted by several vendors, so it is easy to apply twice. ' +
      'job-finder finds fresh US postings, hides the ones already applied to, and helps prepare each application.',
    features: [
      'Collects contract and full-time postings every hour from job boards and company career pages',
      'Recognizes reposts of the same job, even under a new title or vendor',
      'Filters by role, visa status, job type, pay and location',
      'Gives Claude 12 MCP tools and 4 skills; emails go out only after the user approves',
    ],
    stack: ['TypeScript', 'Python', 'MCP', 'Cloudflare Workers', 'D1', 'GitHub Actions'],
    repoUrl: `${GH}/job-finder`,
  },
  {
    id: 'ai-web-crawler',
    name: 'ai-web-crawler',
    featured: {
      result: 'No API key',
      resultLabel: 'needed to let Claude, Cursor or VS Code read websites',
      points: [
        'Runs on your own computer and saves pages, so asking again is instant',
        'Shows what changed on a page since the last visit',
      ],
      diagram: {
        kind: 'flow',
        label: 'How ai-web-crawler works',
        steps: [
          { title: 'Claude, Cursor or VS Code', detail: 'asks for a page' },
          { title: 'Crawler on your computer', detail: 'six MCP tools' },
          { title: 'Clean text', detail: 'saved and searchable' },
        ],
      },
    },
    tagline: 'A web crawler that runs on your own computer, for any MCP app',
    problem:
      'AI tools usually need a paid service to read websites. This one gives Claude, Cursor or VS Code ' +
      'a crawler with no API key and no account.',
    features: [
      'Six MCP tools: scrape, batch scrape, crawl, map, search saved pages and check changes',
      'Saves pages in SQLite, so asking again is instant and only changed pages are downloaded where sites support it',
      'Opens pages that need JavaScript in the installed browser',
      'Respects robots.txt and refuses private network addresses',
    ],
    stack: ['TypeScript', 'Node.js', 'MCP', 'SQLite', 'Vitest'],
    repoUrl: `${GH}/ai-web-crawler`,
  },
  {
    id: 'cloud-atlas',
    name: 'Cloud Atlas',
    featured: {
      result: '643 services',
      resultLabel: 'across Google Cloud, AWS and Azure, in one search',
      points: [
        'Shows what each service is called on the other two clouds',
        'Covers 119 everyday tasks and 17 job roles with worked projects',
      ],
      diagram: {
        kind: 'match',
        label: 'Example comparison from Cloud Atlas',
        heading: 'Data warehouse',
        rows: [
          { from: 'Google Cloud', to: 'BigQuery' },
          { from: 'AWS', to: 'Amazon Redshift' },
          { from: 'Azure', to: 'Microsoft Fabric' },
        ],
      },
    },
    tagline: 'One place to look up any Google Cloud, AWS or Azure service',
    problem:
      'Each cloud has its own name for the same thing. Cloud Atlas shows what a service does and what ' +
      'it is called on the other two clouds.',
    features: [
      '643 services with a quick-reference page each',
      '141 side-by-side comparisons across the three clouds',
      '119 everyday tasks, from “I need to…” to the right service',
      '17 role guides with worked projects and interview questions',
    ],
    stack: ['JavaScript', 'Node.js', 'GitHub Pages', 'GitHub Actions'],
    repoUrl: `${GH}/cloud-atlas`,
    liveUrl: 'https://andy114918.github.io/cloud-atlas/',
    liveLabel: 'Open the live site',
  },
  {
    id: 'data-ingestion',
    name: 'Data Ingestion with AI',
    tagline: 'Merges CSV files whose columns do not match',
    problem:
      'Two vendors call the same column “CID” and “Customer ID”. Instead of hand-written mapping rules, ' +
      'an LLM reads the headers and maps them to one schema.',
    features: [
      'Sends only the column headers to Gemini, never the rows',
      'Renames and merges the files into one clean dataset with pandas',
      'Sample run turns two sales files into one 54,999-row dataset',
    ],
    stack: ['Python', 'pandas', 'Gemini API'],
    repoUrl: `${GH}/Data-ingestion-with-AI`,
  },
  {
    id: 'weather-mcp',
    name: 'Weather MCP server',
    tagline: 'Live US weather inside Claude',
    problem:
      'My first MCP server, built by following the official Model Context Protocol guide. It connects ' +
      'Claude Desktop to live data from the US National Weather Service.',
    features: [
      'Runs locally over stdio and starts with Claude Desktop',
      'Needs no API key: the data comes from the public api.weather.gov',
      'Returns a clear error when the weather service cannot be reached',
    ],
    stack: ['Python', 'MCP Python SDK', 'uv', 'National Weather Service API'],
    note: 'Runs on my computer; the code is not on GitHub.',
  },
]

export const experiments: Experiment[] = [
  {
    id: 'insightforge',
    name: 'InsightForge',
    summary:
      'Capstone for the Applied Generative AI Specialization: ask questions about sales data in plain English and get answers and charts.',
    stack: ['Streamlit', 'LangChain', 'Gemini', 'Plotly'],
    repoUrl: `${GH}/AGS-capstone-project`,
  },
  {
    id: 'restaurant-agent',
    name: 'Restaurant voice agent',
    summary:
      'Product requirements for an AI that answers a restaurant’s phone and takes orders. Written spec only, no code in the repo.',
    stack: ['Voice agent', 'Requirements'],
    repoUrl: `${GH}/Restaurant-Agent-Repo`,
  },
  {
    id: 'portfolio',
    name: 'This website',
    summary: 'The source of the page you are reading, tested and deployed on every change.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Vitest'],
    repoUrl: `${GH}/Andy114918.github.io`,
  },
]
