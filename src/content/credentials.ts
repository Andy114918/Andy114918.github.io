/**
 * Certificates, transcribed from the certificate files themselves: titles,
 * issuers, dates, IDs and verification links. `covers` says in plain words what
 * the course or exam is about.
 */
export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  covers: string
  /** Base name under /media/certificates (full image and -thumb). */
  image: string
  /** e.g. "Test passed" or "Project passed", as printed on the certificate. */
  result?: string
  credentialId?: string
  verifyUrl?: string
  status?: string
}

export interface CertificateGroup {
  id: string
  name: string
  issuer: string
  summary: string
  certificates: Certificate[]
}

const coursera = (code: string) => `https://coursera.org/verify/${code}`

export const certificateGroups: CertificateGroup[] = [
  {
    id: 'microsoft',
    name: 'Microsoft certification',
    issuer: 'Microsoft',
    summary: 'Earned by passing Microsoft’s proctored DP-600 exam.',
    certificates: [
      {
        id: 'dp-600',
        title: 'Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)',
        issuer: 'Microsoft',
        date: 'Earned April 2024',
        covers:
          'Building analytics solutions on Microsoft Fabric: preparing data, building semantic models, and securing and maintaining analytics assets.',
        image: 'dp-600',
        credentialId: 'F86FE113D7FFE148',
        verifyUrl:
          'https://learn.microsoft.com/en-us/users/anirudhedupuganti-2068/credentials/certification/fabric-analytics-engineer-associate',
        status: 'expired April 2025',
      },
    ],
  },
  {
    id: 'applied-genai',
    name: 'Applied Generative AI Specialization',
    issuer: 'Purdue University Online, delivered by Simplilearn',
    summary:
      'A program on large language models, prompt engineering, transformers, fine-tuning and LLM application development, with a certificate for each course.',
    certificates: [
      {
        id: 'applied-genai',
        title: 'Applied Generative AI Specialization',
        issuer: 'Purdue University / Simplilearn',
        date: 'December 2025',
        covers: 'The program certificate, issued jointly by Purdue University Online and Simplilearn.',
        image: 'applied-genai',
        credentialId: '169601960',
        verifyUrl: 'https://success.simplilearn.com/f7d043f4-9ec6-46a5-abc9-ffbad22bfff9',
      },
      {
        id: 'ags-llm-applications',
        title: 'Building LLM Applications',
        issuer: 'Simplilearn',
        date: 'December 2025',
        covers: 'Designing and building applications on top of large language models.',
        image: 'ags-llm-applications',
        result: 'Project passed',
        credentialId: '9600650',
      },
      {
        id: 'ags-models-architecture',
        title: 'Models and Architecture',
        issuer: 'Simplilearn',
        date: 'December 2025',
        covers: 'How generative models work inside, including transformers and attention.',
        image: 'ags-models-architecture',
        result: 'Test passed',
        credentialId: '9580341',
      },
      {
        id: 'ags-agentic-frameworks',
        title: 'Agentic Frameworks',
        issuer: 'Simplilearn',
        date: 'February 2026',
        covers: 'Frameworks for building AI agents that plan steps and use tools.',
        image: 'ags-agentic-frameworks',
        result: 'Test passed',
        credentialId: '9793996',
      },
      {
        id: 'ags-governance',
        title: 'Generative AI Governance',
        issuer: 'Simplilearn',
        date: 'January 2026',
        covers: 'The ethical, legal and risk side of putting generative AI to work.',
        image: 'ags-governance',
        result: 'Test passed',
        credentialId: '9701857',
      },
      {
        id: 'ags-image-generation',
        title: 'Image Generation Capabilities',
        issuer: 'Simplilearn',
        date: 'January 2026',
        covers: 'Creating images with generative AI models.',
        image: 'ags-image-generation',
        result: 'Test passed',
        credentialId: '9701249',
      },
      {
        id: 'ags-capstone',
        title: 'Capstone Project',
        issuer: 'Simplilearn',
        date: 'January 2026',
        covers: 'The program’s final project. My capstone, InsightForge, is on GitHub.',
        image: 'ags-capstone',
        result: 'Project passed',
        credentialId: '9724484',
      },
      {
        id: 'ags-ai-literacy',
        title: 'AI Literacy',
        issuer: 'Simplilearn',
        date: 'September 2025',
        covers: 'Core AI concepts and vocabulary, as the starting point of the program.',
        image: 'ags-ai-literacy',
        result: 'Project passed',
        credentialId: '9054208',
      },
      {
        id: 'ags-python-basics',
        title: 'Python Basics',
        issuer: 'Simplilearn',
        date: 'September 2025',
        covers: 'Python fundamentals used through the rest of the program.',
        image: 'ags-python-basics',
        result: 'Project passed',
        credentialId: '9011994',
      },
    ],
  },
  {
    id: 'ibm-ai',
    name: 'IBM AI Engineering Professional Certificate',
    issuer: 'IBM, through Coursera',
    summary: 'Six courses on machine learning and deep learning with scikit-learn, Spark, Keras, PyTorch and TensorFlow.',
    certificates: [
      {
        id: 'ibm-ai-engineering',
        title: 'IBM AI Engineering Professional Certificate',
        issuer: 'IBM / Coursera',
        date: 'September 2020',
        covers:
          'The full six-course certificate: classical machine learning, ML pipelines on Spark, and building deep learning models.',
        image: 'ibm-ai-engineering',
        verifyUrl: 'https://coursera.org/verify/professional-cert/9JTM9T3NP755',
      },
      {
        id: 'ibm-ml-python',
        title: 'Machine Learning with Python',
        issuer: 'IBM / Coursera',
        date: 'August 2020',
        covers: 'Regression, classification and clustering with Python.',
        image: 'ibm-ml-python',
        verifyUrl: coursera('3ZLTYVU43X7R'),
      },
      {
        id: 'ibm-spark',
        title: 'Scalable Machine Learning on Big Data using Apache Spark',
        issuer: 'IBM / Coursera',
        date: 'September 2020',
        covers: 'Training models on datasets too large for one machine, using Spark.',
        image: 'ibm-spark',
        verifyUrl: coursera('9Q9GNL8YEEYK'),
      },
      {
        id: 'ibm-intro-deep-learning',
        title: 'Introduction to Deep Learning & Neural Networks with Keras',
        issuer: 'IBM / Coursera',
        date: 'September 2020',
        covers: 'How neural networks learn, and building the first ones in Keras.',
        image: 'ibm-intro-deep-learning',
        verifyUrl: coursera('ZY2EUX89QK8S'),
      },
      {
        id: 'ibm-pytorch',
        title: 'Introduction to Neural Networks and PyTorch',
        issuer: 'IBM / Coursera',
        date: 'September 2020',
        covers: 'Building and training neural networks in PyTorch.',
        image: 'ibm-pytorch',
        verifyUrl: coursera('XV2GFSGT7F4U'),
      },
      {
        id: 'ibm-keras-tensorflow',
        title: 'Deep Learning with Keras and TensorFlow',
        issuer: 'IBM / Coursera',
        date: 'September 2020',
        covers: 'Building deep learning models with Keras and TensorFlow.',
        image: 'ibm-keras-tensorflow',
        verifyUrl: coursera('2URFD74MKUCC'),
      },
      {
        id: 'ibm-capstone',
        title: 'AI Capstone Project with Deep Learning',
        issuer: 'IBM / Coursera',
        date: 'September 2020',
        covers: 'A final project that applies deep learning to a real problem.',
        image: 'ibm-capstone',
        verifyUrl: coursera('NTMKRJUF6AW2'),
      },
    ],
  },
  {
    id: 'foundations',
    name: 'Computer science, research and foundations',
    issuer: 'Harvard, Queen Mary University of London and others',
    summary: 'Broader grounding in programming, statistics, security and research methods.',
    certificates: [
      {
        id: 'cs50x',
        title: 'CS50x: Introduction to Computer Science',
        issuer: 'Harvard University',
        date: '2020',
        covers: 'Harvard’s introduction to computer science. Completed nine problem sets and a final project.',
        image: 'cs50x',
        verifyUrl: 'https://cs50.harvard.edu/certificates/6eeb2d29-dc2a-4c4d-9ba8-95a09116e21e',
      },
      {
        id: 'qmul-research',
        title: 'Research Methodologies',
        issuer: 'Queen Mary University of London / Coursera',
        date: 'December 2025',
        covers: 'Qualitative and quantitative research design, sampling and data collection.',
        image: 'qmul-research',
        verifyUrl: coursera('X1L3DBDJIR57'),
      },
      {
        id: 'gl-statistics-ml',
        title: 'Statistics for Machine Learning',
        issuer: 'Great Learning Academy',
        date: 'July 2020',
        covers: 'Fundamentals of descriptive statistics for machine learning.',
        image: 'gl-statistics-ml',
        verifyUrl: 'https://www.mygreatlearning.com/certificate/YYXLJQQY',
      },
      {
        id: 'gl-python-ml',
        title: 'Python for Machine Learning',
        issuer: 'Great Learning Academy',
        date: 'July 2020',
        covers: 'Using Python for machine learning work.',
        image: 'gl-python-ml',
        verifyUrl: 'https://www.mygreatlearning.com/certificate/ZLUVIMIA',
      },
      {
        id: 'cyber-security',
        title: 'Cyber Security Workshop',
        issuer: 'Hyper Techno Solutions',
        date: 'July 2020',
        covers: 'Three-day workshop, 27–29 July 2020. Certificate of participation.',
        image: 'cyber-security',
      },
    ],
  },
  {
    id: 'conference',
    name: 'Conference presentation',
    issuer: 'ICICT 2026, London',
    summary: 'Presenter card from the 11th International Congress on Information and Communication Technology.',
    certificates: [
      {
        id: 'icict-2026',
        title: 'Paper presenter, ICICT 2026',
        issuer: 'International Congress on Information and Communication Technology',
        date: '24–27 February 2026',
        covers: 'Presented “Adaptive IoT–AI Pest Control System with LLM Integration”, co-authored with James Stephen Meka.',
        image: 'icict-2026',
      },
    ],
  },
]

/** Completed courses without a certificate file on the site. */
export const otherCourses = [
  'Claude 101, Claude Code 101 and Claude Platform 101 (Anthropic)',
  'System Architecture and Next-Best-Action Models (Pegasystems)',
  'Machine Learning & Deep Learning Foundations (Great Learning)',
  'Data Engineering Hands-On (Udemy)',
  'Design Databases with PostgreSQL (Codecademy)',
]

export const certificateCount = certificateGroups
  .filter((g) => g.id !== 'conference')
  .reduce((n, g) => n + g.certificates.length, 0)
