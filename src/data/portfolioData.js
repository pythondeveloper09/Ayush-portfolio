export const profileData = {
  name: 'Ayush Vikrant',
  initials: 'AV',
  location: 'Bangalore, India',
  tagline: 'Data Scientist | Data Analyst | Generative AI & ML Developer',
  rotatingRoles: [
    'Data Scientist',
    'Data Analyst',
    'Generative AI & ML Developer',
  ],
  resumeUrl: '/Ayush_Data_Scientist.pdf',
  resumeFilename: 'Ayush_Data_Scientist.pdf',
  email: 'Ayushvikrant@gmail.com',
  phone: '+91 8709472405',
  phoneHref: 'tel:+918709472405',
  linkedin: 'https://linkedin.com/in/ayush-9140a223a',
  github: 'https://github.com/pythondeveloper09',
  aboutSummary: [
    'I bridge business analytics and production AI—combining hands-on financial operations experience in MIS reporting, KPI tracking, and credit risk validation with end-to-end Machine Learning and Generative AI engineering.',
    'Based in Bangalore, India, I build retrieval-augmented generation (RAG) systems fortified with guardrails and automated evaluation, predictive ML pipelines with Scikit-learn, and clean analytical workflows across Python, SQL, Power BI, and Excel.',
  ],
  aboutPillars: [
    {
      title: 'Generative AI & RAG',
      description:
        'LangChain, FAISS vector search, Google Gemini, prompt engineering, input/output guardrails, and automated RAG evaluation.',
      accent: 'cyan',
    },
    {
      title: 'Machine Learning & DL',
      description:
        'EDA, feature engineering, Scikit-learn tuning (GridSearchCV, RandomizedSearchCV), plus TensorFlow/Keras neural architectures.',
      accent: 'blue',
    },
    {
      title: 'Data Analytics & BI',
      description:
        'Advanced SQL (Window Functions, CTEs), Power BI, MS Excel MIS automation, and Salesforce data integrity workflows.',
      accent: 'sky',
    },
  ],
};

export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const skillTabs = [
  'All',
  'Programming & SQL',
  'Generative AI',
  'Machine Learning & DL',
  'BI & Visualization',
];

export const skillGroups = [
  {
    id: 'programming-databases',
    title: 'Programming & Databases',
    tab: 'Programming & SQL',
    description: 'Core analytical programming, data wrangling, and relational querying.',
    skills: [
      { name: 'Python', featured: true },
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Scikit-learn' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
      { name: 'SQL', featured: true },
      { name: 'Joins' },
      { name: 'Aggregations' },
      { name: 'Window Functions' },
      { name: 'Subqueries' },
      { name: 'CTE' },
    ],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    tab: 'Generative AI',
    description: 'LLM orchestration, vector retrieval, safety guardrails, and RAG evaluation.',
    skills: [
      { name: 'LangChain', featured: true },
      { name: 'FAISS', featured: true },
      { name: 'Google Gemini', featured: true },
      { name: 'RAG Pipelines', featured: true },
      { name: 'Prompt Engineering' },
      { name: 'Guardrails & Evaluation' },
      { name: 'Ollama' },
      { name: 'Langflow' },
    ],
  },
  {
    id: 'ml-statistics',
    title: 'Machine Learning & Statistics',
    tab: 'Machine Learning & DL',
    description: 'Supervised & unsupervised modeling, feature pipelines, and validation.',
    skills: [
      { name: 'Regression', featured: true },
      { name: 'Classification', featured: true },
      { name: 'Clustering' },
      { name: 'Feature Engineering' },
      { name: 'EDA' },
      {
        name: 'Hyperparameter Tuning',
        detail: 'GridSearchCV, RandomizedSearchCV',
        featured: true,
      },
      { name: 'Model Evaluation' },
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    tab: 'Machine Learning & DL',
    description: 'Neural network architectures for tabular, vision, and sequential tasks.',
    skills: [
      { name: 'TensorFlow', featured: true },
      { name: 'Keras', featured: true },
      { name: 'ANN' },
      { name: 'CNN' },
      { name: 'RNN' },
      { name: 'LSTM' },
      { name: 'GRU' },
    ],
  },
  {
    id: 'bi-visualization',
    title: 'Data Visualization & BI',
    tab: 'BI & Visualization',
    description: 'Executive reporting, operational trackers, and CRM pipeline governance.',
    skills: [
      { name: 'Power BI', featured: true },
      {
        name: 'MS Excel',
        detail: 'Dashboards, VLOOKUP, Pivot Tables, MIS Reporting',
        featured: true,
      },
      { name: 'Salesforce', featured: true },
    ],
  },
];

export const experienceData = [
  {
    id: 'kotak-mahindra-prime',
    role: 'Junior Associate',
    company: 'Kotak Mahindra Prime Ltd.',
    location: 'Gurgaon',
    period: '07/2025 – 03/2026',
    domain: 'Credit Analytics & Operations',
    highlights: [
      'Built MS Excel trackers (VLOOKUP, Pivot Tables) for MIS reporting, KPI tracking, and credit eligibility analysis (FOIR, LTV) on Loan Against Property cases.',
      'Managed Salesforce loan pipelines, performing data cleaning and data validation (KYC, CIBIL, bank statements) across Credit and Operations teams to maintain data integrity and improve TAT.',
    ],
    tags: [
      'MIS Reporting',
      'KPI Tracking',
      'FOIR & LTV Analysis',
      'MS Excel (VLOOKUP, Pivot Tables)',
      'Salesforce',
      'Data Cleaning & Validation',
    ],
  },
];

export const certificationsData = [
  {
    id: 'bcg-x-forage',
    title: 'BCG X Data Science Job Simulation',
    issuer: 'Forage',
    date: 'December 2026',
    credentialId: '6b11633f3fb7caaec6301cf0',
    summary:
      'Completed practical tasks in business problem framing, Exploratory Data Analysis (EDA), data cleaning, feature engineering, and predictive modeling & evaluation.',
    skills: [
      'Business Problem Framing',
      'EDA',
      'Data Cleaning',
      'Feature Engineering',
      'Predictive Modeling & Evaluation',
    ],
  },
];

export const educationData = [
  {
    id: 'imarticus-pg',
    degree: 'Postgraduate Program in Data Science & Analytics with Gen AI',
    institution: 'Imarticus Learning',
    period: '03/2026 – Present',
    status: 'In Progress',
    focus: 'Applied Machine Learning, SQL, BI & Generative AI Systems',
  },
  {
    id: 'gl-bajaj-pgdm',
    degree: 'PGDM (Data Analytics & Marketing)',
    institution: 'G.L. Bajaj Institute of Management and Research',
    period: '2023 – 2025',
    status: 'Completed',
    focus: 'Data Analytics, Marketing Strategy & Quantitative Decision Making',
  },
  {
    id: 'ln-mishra-bba',
    degree: 'BBA (Business Management)',
    institution: 'L.N. Mishra College of Business Management',
    period: '2019 – 2022',
    status: 'Completed',
    focus: 'Business Foundations, Operations & Management',
  },
];
