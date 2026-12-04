// ─── All portfolio content lives here. Edit this file to update the site. ────

export const profile = {
  name: 'Ishaan Verma',
  role: 'Full Stack AI Engineer',
  location: 'New Delhi, India',
  email: 'ishaan.verma2003@gmail.com',
  phone: '+91 9811540193',
  github: 'https://github.com/IshaanVerma2204',
  linkedin: 'https://linkedin.com',
  summary:
    'CS undergrad at VIT Bhopal building end-to-end AI products: multi-agent orchestration, RAG pipelines, LLM infrastructure, and the full-stack platforms that put them in front of real users.',
};

export const stats = [
  { value: 3, suffix: '', label: 'Internships' },
  { value: 12, suffix: '', label: 'Projects shipped' },
  { value: 500, suffix: '+', label: 'DSA problems solved' },
  { value: 8.96, suffix: '', label: 'CGPA at VIT', decimals: 2 },
];

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary?: string;
  metrics?: { value: string; label: string }[];
  points: string[];
  stack: string[];
}

export const experience: Experience[] = [
  {
    company: 'Work2Hire Technologies',
    role: 'Full Stack Development Intern',
    period: 'Oct 2026 – Present',
    location: 'On-site',
    current: true,
    summary: 'AI resume-intelligence platform used by candidates and placement teams across 25 institutions.',
    metrics: [
      { value: '1,700+', label: 'Candidates served' },
      { value: '9,200+', label: 'Resumes processed' },
      { value: '180K+', label: 'API requests' },
      { value: '99.93%', label: 'Uptime' },
    ],
    points: [
      'Supported an AI resume-intelligence platform serving 1,700+ candidates across 25 institutions, processing 9,200+ resumes with ATS scoring and LLM rewriting.',
      'Contributed to serverless AWS infrastructure (Lambda, API Gateway, DynamoDB, S3, SQS) spanning 221 APIs and 30+ tables.',
      'Enabled async uploads of 1,000-resume batches across 41 placement drives and multi-LLM JD matching for 132 roles.',
      'Built out mentorship operations covering 2,500+ sessions and 760+ booking slots.',
    ],
    stack: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'SQS', 'LLMs', 'Serverless'],
  },
  {
    company: 'Zetheta Algorithms',
    role: 'Full Stack Developer',
    period: 'Jul 2026 – Present',
    location: 'Remote',
    points: [
      'Developed a production-style stock screener dashboard supporting 5,000+ simulated stocks with advanced search, filtering, sorting, pagination, and persistent watchlists.',
      'Built an interactive analytics dashboard with portfolio insights, market overview, sector allocation, and stock detail visualisations using Recharts.',
      'Designed a responsive, component-driven architecture with Zustand for state management, deployed on Vercel.',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Zustand', 'Recharts', 'Tailwind CSS', 'Vercel'],
  },
  {
    company: 'MPOnline Limited',
    role: 'AI Engineer Intern',
    period: 'May 2026 – Aug 2026',
    location: 'Remote',
    points: [
      'Developed backend components in .NET for an AI-powered job application platform, implementing server-side logic and REST APIs for application management and status tracking.',
      'Contributed to application lifecycle, interview tracking, follow-up scheduling, reminders, dashboard retrieval, and resume/document workflows.',
      'Collaborated with frontend developers on API integration and validation.',
    ],
    stack: ['.NET', 'C#', 'REST APIs', 'SQL', 'AI Workflows'],
  },
];

export interface Project {
  title: string;
  type: string;
  year?: string;
  desc: string;
  highlights?: string[];
  tags: string[];
  link?: string;
}

export const featuredProjects: Project[] = [
  {
    title: 'MedFlow AI',
    type: 'Agentic Healthcare Workflow Assistant',
    year: '2026',
    desc: 'Healthcare platform using LangGraph multi-agent orchestration and RAG for medical-document ingestion, analysis, and context-aware patient queries.',
    highlights: [
      'Patient-isolated semantic retrieval on PostgreSQL + pgvector',
      'Structured clinical entity extraction with async Celery workflows',
      'Human-in-the-loop checkpoints for medication discrepancies and risk flags',
    ],
    tags: ['LangGraph', 'RAG', 'FastAPI', 'Next.js', 'pgvector', 'Celery', 'Docker'],
    link: 'https://github.com/IshaanVerma2204/medflow-ai',
  },
  {
    title: 'LLM Gateway',
    type: 'Cost-Saving AI Proxy & Observability',
    year: '2026',
    desc: 'Go-based LLM API gateway with a unified provider interface, routing, and automatic fallback across LLM providers.',
    highlights: [
      'Two-layer cache: Redis exact-match + pgvector semantic match',
      'Lua token-bucket rate limiting and automated provider failover',
      'Next.js dashboard for traces, cache hit rate, latency, and cost saved',
    ],
    tags: ['Go', 'Redis', 'PostgreSQL', 'pgvector', 'Next.js', 'Docker'],
    link: 'https://github.com/IshaanVerma2204/LLM-Gateway',
  },
  {
    title: 'TrialBridge AI',
    type: 'Clinical Trial Matching Engine',
    year: '2026',
    desc: 'Clinical-trial matching platform with patient and admin dashboards, structured onboarding, and semantic trial discovery.',
    highlights: [
      'Qdrant vector search over 5,000+ clinical records',
      'Similarity-based ranking and genomic-profile matching',
      'Sub-50ms search latency, 90%+ matching precision',
    ],
    tags: ['Next.js', 'FastAPI', 'Qdrant', 'NLP Embeddings', 'TypeScript'],
    link: 'https://github.com/IshaanVerma2204/TrialBridge-AI',
  },
];

export const moreProjects: Project[] = [
  {
    title: 'Fact Knowledge Layer',
    type: 'Knowledge Systems',
    desc: 'Knowledge graph and fact-retrieval layer linking named entities to a persistent fact store for LLM grounding.',
    tags: ['Python', 'Knowledge Graphs', 'NLP'],
    link: 'https://github.com/IshaanVerma2204/fact-knowledge-layer',
  },
  {
    title: 'DivyaDhrishti',
    type: 'Assistive Computer Vision',
    desc: 'Visual assistance system for visually impaired users: real-time object detection, scene understanding, and feedback.',
    tags: ['Python', 'OpenCV', 'Deep Learning'],
    link: 'https://github.com/IshaanVerma2204/DivyaDhrishti',
  },
  {
    title: 'Deepfake Image Detection',
    type: 'Computer Vision · CNN',
    desc: 'CNN pipeline with feature extraction and augmentation that flags AI-generated faces.',
    tags: ['TensorFlow', 'CNN', 'OpenCV'],
    link: 'https://github.com/IshaanVerma2204/Deepfake-Image-Detection-using-CNN',
  },
  {
    title: 'E-Commerce ML Pipeline',
    type: 'Data Science',
    desc: 'Segmentation, purchase prediction, churn analysis, and recommendations with Scikit-learn.',
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    link: 'https://github.com/IshaanVerma2204/ecommerce-ml-pipeline',
  },
  {
    title: 'PulseFlow Analytics',
    type: 'Analytics Dashboard',
    desc: 'Real-time metrics dashboard with time-series trend detection and anomaly alerting.',
    tags: ['Python', 'Time Series', 'Dashboards'],
    link: 'https://github.com/IshaanVerma2204/pulseflow-analytics',
  },
  {
    title: 'SurgeFlow',
    type: 'Flow Analytics',
    desc: 'Detects demand surges, traffic spikes, and anomalous patterns across datasets.',
    tags: ['Python', 'Anomaly Detection'],
    link: 'https://github.com/IshaanVerma2204/surgeflow',
  },
  {
    title: 'HelpDesk Management',
    type: 'Full Stack · .NET',
    desc: 'Ticketing system with assignment, prioritisation, SLA tracking, and an admin dashboard.',
    tags: ['C#', '.NET', 'SQL Server'],
    link: 'https://github.com/IshaanVerma2204/HelpDeskManagement',
  },
  {
    title: 'OpenCV Vision Lab',
    type: 'Computer Vision',
    desc: 'Experiments in real-time detection, edge detection, contours, and image transforms.',
    tags: ['Python', 'OpenCV', 'NumPy'],
    link: 'https://github.com/IshaanVerma2204/genericopencvproject',
  },
];

export const skills: Record<string, string[]> = {
  Languages: ['Python', 'Go', 'TypeScript', 'JavaScript', 'Java', 'C#', 'SQL'],
  'AI / ML': ['LangGraph', 'RAG', 'Multi-Agent LLMs', 'TensorFlow', 'Scikit-learn', 'NLP Embeddings', 'OpenCV'],
  'Web & Backend': ['Next.js', 'React', 'FastAPI', '.NET', 'NestJS', 'Tailwind CSS', 'Zustand', 'Celery'],
  'Data & Cloud': ['PostgreSQL', 'pgvector', 'Qdrant', 'Redis', 'DynamoDB', 'Docker', 'AWS', 'Vercel'],
};

export const marquee = [
  'LangGraph', 'RAG', 'Go', 'FastAPI', 'Next.js', 'pgvector', 'Qdrant', 'Redis',
  'AWS Lambda', 'DynamoDB', 'Docker', 'TypeScript', '.NET', 'PostgreSQL', 'Celery',
];

export const education = {
  school: 'Vellore Institute of Technology, Bhopal',
  degree: 'B.Tech, Computer Science & Engineering',
  period: 'Aug 2023 – Jan 2027',
  gpa: '8.96',
  school2: 'Apeejay School, Panchsheel Park',
  class12: '92%',
  class10: '92.5%',
};

export const certs = [
  { name: 'Oracle Certified Foundations Associate: Agentic AI', issuer: 'Oracle', date: 'Jul 2026', score: '92%' },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', date: '', score: '90%' },
  { name: 'McKinsey Forward Program', issuer: 'McKinsey & Company', date: 'Jun 2026' },
  { name: 'Marketing Analysis (Top 5%)', issuer: 'NPTEL', date: 'May 2026' },
  { name: 'Introduction to Machine Learning', issuer: 'NPTEL', date: 'May 2025' },
  { name: 'Internal Audit, Controllers & Risk Simulations', issuer: 'Goldman Sachs · Forage', date: 'Dec 2025' },
  { name: 'Google IT Support', issuer: 'Google · Coursera', date: 'Dec 2025' },
  { name: 'Bits and Bytes of Computer Networking', issuer: 'Coursera', date: 'Nov 2024' },
];
