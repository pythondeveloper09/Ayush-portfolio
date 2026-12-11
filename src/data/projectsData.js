/**
 * Portfolio Projects Data
 *
 * Add new projects (e.g., SQL/Power BI dashboards, Streamlit apps, Deep Learning models)
 * by appending an object matching the structure below.
 * Filter categories in Projects.jsx are automatically synchronized with `PROJECT_CATEGORIES`
 * and any unique `category` values added here.
 */

export const BASE_PROJECT_CATEGORIES = ['All', 'Generative AI', 'Machine Learning'];

export const projectsData = [
  {
    id: 'multi-pdf-rag-chatbot',
    title: 'Multi-PDF RAG Chatbot with Guardrails & Evaluation',
    category: 'Generative AI',
    badge: 'GenAI • Production Safety',
    shortDescription:
      'Multi-PDF retrieval-augmented generation pipeline with source-page citations, prompt-injection & PII guardrails, and automated RAG quality evaluation.',
    techStack: ['LangChain', 'FAISS', 'Google Gemini Embeddings', 'Python', 'RAG'],
    highlights: [
      'Built a multi-PDF processing pipeline with document chunking, vector search, and context-aware Q&A with source document & page citations.',
      'Integrated input/output guardrails for prompt injection detection, PII masking, and hallucination checks.',
      'Implemented automated evaluation (Precision@K, Recall@K, Faithfulness, Relevance, Correctness) and token usage tracking.',
    ],
    problemStatement:
      'Enterprise teams querying multi-document PDF repositories need verifiable answers grounded in exact source pages—while preventing prompt injection attacks, leaking sensitive PII, or surfacing unsupported LLM hallucinations.',
    architectureWorkflow: [
      {
        step: '01',
        title: 'Multi-PDF Ingestion & Chunking',
        detail:
          'Parses multiple PDF documents concurrently, splits text into overlapping semantic chunks, and preserves filename and page-number metadata.',
      },
      {
        step: '02',
        title: 'Embeddings & FAISS Vector Indexing',
        detail:
          'Generates dense representations via Google Gemini Embeddings and indexes vectors in FAISS for fast top-K similarity retrieval.',
      },
      {
        step: '03',
        title: 'Input & Output Guardrails',
        detail:
          'Screens incoming queries for prompt injection patterns and masks PII before inference; validates generated answers against retrieved context for hallucinations.',
      },
      {
        step: '04',
        title: 'Grounded Q&A & Citation Synthesis',
        detail:
          'Produces context-aware responses anchored with explicit source document names and page citations alongside real-time token usage tracking.',
      },
      {
        step: '05',
        title: 'Automated RAG Evaluation Suite',
        detail:
          'Benchmarks retrieval and generation quality systematically using Precision@K, Recall@K, Faithfulness, Relevance, and Correctness metrics.',
      },
    ],
    keyMetrics: [
      { label: 'Retrieval Metrics', value: 'Precision@K & Recall@K' },
      { label: 'Generation Metrics', value: 'Faithfulness, Relevance & Correctness' },
      { label: 'Safety Layer', value: 'Prompt Injection, PII Masking & Hallucination Checks' },
      { label: 'Observability', value: 'Source + Page Citations & Token Tracking' },
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'employee-turnover-prediction',
    title: 'Employee Turnover Intention Prediction',
    category: 'Machine Learning',
    badge: 'Classification • Model Tuning',
    shortDescription:
      'End-to-end supervised ML pipeline predicting employee attrition risk from workplace and mental health indicators with systematic hyperparameter tuning.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    highlights: [
      'Performed EDA, categorical encoding, and feature importance analysis on workplace and mental health factors.',
      'Built Logistic Regression and Decision Tree models, tuned hyperparameters using GridSearchCV and RandomizedSearchCV to reduce overfitting, achieving ~76.67% test accuracy.',
    ],
    problemStatement:
      'Unexpected employee attrition creates operational disruption and hiring overhead. Organizations need interpretable predictive models that surface workplace and mental health drivers of turnover intention before resignation occurs.',
    architectureWorkflow: [
      {
        step: '01',
        title: 'Exploratory Data Analysis (EDA)',
        detail:
          'Analyzed workforce distributions, attrition class balance, and relationships across workplace and mental health factors using Matplotlib and Seaborn.',
      },
      {
        step: '02',
        title: 'Feature Encoding & Importance',
        detail:
          'Transformed categorical features cleanly and evaluated feature importance scores to isolate high-signal attrition drivers.',
      },
      {
        step: '03',
        title: 'Model Training & Benchmarking',
        detail:
          'Trained interpretable Logistic Regression and Decision Tree classifiers in Scikit-learn to establish baseline and non-linear decision boundaries.',
      },
      {
        step: '04',
        title: 'Hyperparameter Tuning & Generalization',
        detail:
          'Applied GridSearchCV and RandomizedSearchCV across regularization and tree-depth parameters to curb overfitting, reaching ~76.67% test accuracy.',
      },
    ],
    keyMetrics: [
      { label: 'Test Accuracy', value: '~76.67%' },
      { label: 'Models Evaluated', value: 'Logistic Regression & Decision Tree' },
      { label: 'Optimization', value: 'GridSearchCV & RandomizedSearchCV' },
      { label: 'Focus Areas', value: 'EDA, Encoding & Overfitting Reduction' },
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
];
