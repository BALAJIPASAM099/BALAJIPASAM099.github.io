export interface SkillCategory {
  id: string;
  label: string;
  shortLabel: string;
  accent: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  shortName: string;
  title: string;
  description: string;
  highlights: string[];
  keyAreas: string[];
  technologies: string[];
  visualType: "neurosql" | "trusyshield" | "rag" | "prepiq";
  /**
   * Configure real repository or live deployment URLs below or via
   * NEXT_PUBLIC_* environment variables. Leave null when not yet published.
   */
  githubUrl: string | null;
  liveUrl: string | null;
  statusNote: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  year: string;
  focus: string;
}

export interface InterestItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accent: "blue" | "purple" | "cyan";
}

export const PORTFOLIO_CONFIG = {
  personal: {
    name: "Pasam Balaji",
    initials: "PB",
    title: "AI/ML Developer",
    company: "SmartGrow Infotech",
    experience: "6 Months",
    location: "Andhra Pradesh, India",
    languages: ["Telugu", "English"],
    identity:
      "I am an AI/ML Developer passionate about building intelligent applications and transforming complex ideas into practical AI-powered solutions.",
    goal: "Build intelligent, scalable, real-world AI solutions using modern technologies.",
    photoPath: "/images/pasam-balaji.jpg",
    resumePath: "/resume.pdf",
    resumeAvailable: true,
  },

  /**
   * Contact & Social Configuration
   * Email is populated from Pasam Balaji's verified resume.
   * Set NEXT_PUBLIC_LINKEDIN_URL and NEXT_PUBLIC_GITHUB_URL in .env.local
   * (or replace the fallback values below) when ready to publish profile links.
   */
  contact: {
    email: "balajipasam099@gmail.com",
    phone: "+91 9502164965",
    linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/pasam-balaji",
    githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/BALAJIPASAM099",
  },

  hero: {
    mainHeading: "HELLO, I'M PASAM BALAJI.",
    secondaryHeading: "AI/ML DEVELOPER",
    statementTop: "Building Intelligent Systems.",
    statementBottom: "Creating What's Next.",
    description:
      "I develop intelligent applications using Machine Learning, Generative AI, and modern software technologies to solve real-world problems.",
  },

  about: {
    heading: "Beyond the Code.",
    paragraphs: [
      "I'm Pasam Balaji, an AI/ML Developer currently working at SmartGrow Infotech.",
      "I work on developing, training, and fine-tuning machine learning models while exploring the evolving world of Artificial Intelligence.",
      "My interests include building intelligent applications, working with Large Language Models, implementing Retrieval-Augmented Generation systems, and transforming innovative ideas into practical solutions.",
      "I believe technology becomes powerful when intelligence meets creativity.",
    ],
  },

  skillCategories: [
    {
      id: "programming",
      label: "PROGRAMMING",
      shortLabel: "Core Code",
      accent: "#00D4FF",
      description: "Foundational languages for data pipelines, algorithms, and structured querying.",
      skills: ["Python", "SQL"],
    },
    {
      id: "machine-learning",
      label: "MACHINE LEARNING",
      shortLabel: "ML Core",
      accent: "#8B5CF6",
      description: "End-to-end classical modeling, experimentation, training, and evaluation.",
      skills: [
        "Supervised Learning",
        "Unsupervised Learning",
        "Classification",
        "Regression",
        "Model Training",
        "Model Evaluation",
      ],
    },
    {
      id: "data-science",
      label: "DATA SCIENCE",
      shortLabel: "Data Prep",
      accent: "#00FFF0",
      description: "Transforming raw datasets into clean, structured, model-ready features.",
      skills: [
        "NumPy",
        "Pandas",
        "Data Cleaning",
        "Data Preprocessing",
        "Exploratory Data Analysis",
      ],
    },
    {
      id: "deep-learning",
      label: "DEEP LEARNING",
      shortLabel: "Neural Nets",
      accent: "#00D4FF",
      description: "Designing and training layered neural architectures for complex patterns.",
      skills: ["Neural Networks", "TensorFlow", "Keras"],
    },
    {
      id: "generative-ai",
      label: "GENERATIVE AI",
      shortLabel: "GenAI & RAG",
      accent: "#8B5CF6",
      description: "Grounded LLM workflows, semantic retrieval, and domain-aware assistants.",
      skills: [
        "Large Language Models",
        "Prompt Engineering",
        "Embeddings",
        "Retrieval-Augmented Generation",
        "Domain-Specific Chatbots",
      ],
    },
    {
      id: "backend",
      label: "BACKEND",
      shortLabel: "APIs",
      accent: "#00FFF0",
      description: "Serving ML models and intelligent pipelines through clean REST services.",
      skills: ["FastAPI", "Flask", "REST APIs"],
    },
    {
      id: "dev-tools",
      label: "DEPLOYMENT & TOOLS",
      shortLabel: "Tooling",
      accent: "#00D4FF",
      description: "Containerized deployment, model/API serving, and version-controlled workflows.",
      skills: ["Docker", "Model/API Deployment", "Git", "GitHub", "VS Code"],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: "neurosql",
      index: "01",
      shortName: "NEUROSQL",
      title: "NeuroSQL — Intelligent Database Querying Using Natural Language",
      description:
        "An intelligent NL2SQL web application that enables users to query relational databases or uploaded CSV/Excel datasets using plain English instead of writing SQL manually.",
      highlights: [
        "Translates natural-language questions into validated, dialect-aware SQL queries with RAG schema retrieval and self-correction.",
        "Includes a Schema Explorer, visual result charts, query history, export tools (CSV/Excel/JSON/PDF), and a live Demo mode.",
      ],
      keyAreas: [
        "Natural Language Processing",
        "Natural Language to SQL",
        "RAG Schema Retrieval",
        "AI-powered Interaction",
      ],
      technologies: ["Python", "Flask", "SQL", "Gemini AI", "RAG", "SQLAlchemy"],
      visualType: "neurosql",
      githubUrl:
        process.env.NEXT_PUBLIC_PROJECT_NEUROSQL_GITHUB ||
        "https://github.com/BALAJIPASAM099/neurosql",
      liveUrl:
        process.env.NEXT_PUBLIC_PROJECT_NEUROSQL_DEMO ||
        "https://neurosql-mme3.onrender.com",
      statusNote: "Live on Render — source code on GitHub",
    },
    {
      id: "trusyshield-ai",
      index: "02",
      shortName: "TRUSTSHIELD AI",
      title: "TrustShield AI — Multilingual Digital Fraud Protection",
      description:
        "A multilingual AI-powered digital safety application that helps protect users against fraudulent UPI requests, suspicious SMS messages, and QR-code scams with explainable risk scoring.",
      highlights: [
        "Evaluates suspicious SMS messages, QR codes, and UPI payment requests in real time with a 0–100 Fraud Risk Score.",
        "Delivers explainable safety guidance in English, Hindi, and Telugu using ML classifiers and Gemini vision/chat.",
      ],
      keyAreas: [
        "Artificial Intelligence",
        "Machine Learning",
        "Fraud Detection",
        "Multilingual Processing",
        "Digital Security",
      ],
      technologies: ["Python", "Flask", "Machine Learning", "NLP", "Gemini AI", "REST APIs"],
      visualType: "trusyshield",
      githubUrl:
        process.env.NEXT_PUBLIC_PROJECT_TRUSYSHIELD_GITHUB ||
        "https://github.com/BALAJIPASAM099/trustshield-ai",
      liveUrl:
        process.env.NEXT_PUBLIC_PROJECT_TRUSYSHIELD_DEMO ||
        "https://trustshield-ai-8eql.onrender.com",
      statusNote: "Live on Render — source code on GitHub",
    },
    {
      id: "rag-chatbot",
      index: "03",
      shortName: "MEDEXPLAIN-RAG",
      title: "MedExplain-RAG — Explainable Medical RAG Chatbot",
      description:
        "An evidence-grounded multimodal health information assistant combining FAISS semantic retrieval, Gemini embeddings, and transparent explainability scoring for domain-specific Q&A.",
      highlights: [
        "Pairs FAISS dense vector search and curated medical knowledge retrieval with explainable symptom-to-evidence scoring.",
        "Supports multimodal text and image symptom analysis, rule-based safety triage, and citable evidence links.",
      ],
      keyAreas: [
        "Large Language Models",
        "Retrieval-Augmented Generation",
        "FAISS Semantic Search",
        "Explainable AI",
        "Multimodal Input",
      ],
      technologies: ["Python", "Flask", "FAISS", "Embeddings", "RAG", "Gemini AI"],
      visualType: "rag",
      githubUrl:
        process.env.NEXT_PUBLIC_PROJECT_RAG_GITHUB ||
        "https://github.com/BALAJIPASAM099/medexplain-rag",
      liveUrl:
        process.env.NEXT_PUBLIC_PROJECT_RAG_DEMO ||
        "https://medexplain-rag-czrp.onrender.com",
      statusNote: "Live on Render — source code on GitHub",
    },
    {
      id: "prepiq",
      index: "04",
      shortName: "PREPIQ",
      title: "PrepIQ — AI-Powered Campus Placement Preparation Platform",
      description:
        "A centralized placement preparation platform where students practice aptitude, coding, and AI mock interviews, analyze resumes against job descriptions, and track a unified Placement Readiness Score.",
      highlights: [
        "Combines AI resume analysis, job-description matching, mock interviews, and a weighted Placement Readiness Score.",
        "Includes an in-browser coding judge, gamified XP/streaks, job application tracker, and placement officer analytics.",
      ],
      keyAreas: [
        "Placement Readiness",
        "Resume & JD Matching",
        "AI Mock Interviews",
        "Coding Practice",
        "Analytics",
      ],
      technologies: ["Python", "Flask", "PostgreSQL", "Gemini AI", "Docker", "Tailwind CSS"],
      visualType: "prepiq",
      githubUrl:
        process.env.NEXT_PUBLIC_PROJECT_PREPIQ_GITHUB ||
        "https://github.com/BALAJIPASAM099/prepiq",
      liveUrl:
        process.env.NEXT_PUBLIC_PROJECT_PREPIQ_DEMO ||
        "https://prepiq-dpz5.onrender.com",
      statusNote: "Live on Render — source code on GitHub",
    },
  ] satisfies ProjectItem[],

  experience: {
    heading: "Where I Build Intelligence.",
    company: "SmartGrow Infotech",
    position: "AI/ML Developer",
    duration: "6 Months",
    summary:
      "Working on AI/ML development activities, including machine learning model training, development, and fine-tuning. Continuously exploring AI technologies and developing practical knowledge through real-world development tasks.",
    responsibilities: [
      "Working on AI/ML projects involving model development, training, testing, and fine-tuning to support project requirements.",
      "Performing data preparation and preprocessing to organize input data for machine learning workflows.",
      "Experimenting with machine learning models and evaluating their suitability for different problem statements.",
    ],
    focusAreas: [
      "Model Development",
      "Training & Fine-Tuning",
      "Data Preprocessing",
      "Model Evaluation",
    ],
  },

  education: [
    {
      degree: "B.Tech — Computer Science and Engineering",
      institution: "Sri Venkateswara College of Engineering & Technology",
      location: "Chittoor",
      year: "2025",
      focus: "Core computer science foundations, software engineering, and AI/ML exploration.",
    },
    {
      degree: "Intermediate",
      institution: "Sri Chaithanya Junior College",
      location: "Nellore",
      year: "2020",
      focus: "Mathematics, Physics, and analytical problem solving.",
    },
    {
      degree: "SSC",
      institution: "Don Bosco EM High School",
      year: "2018",
      focus: "Secondary school foundation.",
    },
  ] satisfies EducationItem[],

  interests: [
    {
      id: "generative-ai",
      title: "Generative AI",
      subtitle: "Creative Synthesis",
      description:
        "Exploring foundation models, controlled generation, and practical multimodal workflows.",
      accent: "blue",
    },
    {
      id: "ai-agents",
      title: "AI Agents",
      subtitle: "Autonomous Tool Use",
      description:
        "Investigating multi-step reasoning, tool calling, and structured agentic orchestration.",
      accent: "purple",
    },
    {
      id: "llm-applications",
      title: "LLM Applications",
      subtitle: "Applied Intelligence",
      description:
        "Designing reliable interfaces, prompt patterns, and evaluation loops around language models.",
      accent: "cyan",
    },
    {
      id: "rag-architectures",
      title: "RAG Architectures",
      subtitle: "Grounded Knowledge",
      description:
        "Refining chunking strategies, vector indexing, and retrieval ranking for accurate context.",
      accent: "blue",
    },
    {
      id: "deep-learning",
      title: "Deep Learning",
      subtitle: "Neural Representations",
      description:
        "Studying neural architectures, representation learning, and fine-tuning dynamics.",
      accent: "purple",
    },
    {
      id: "computer-vision",
      title: "Computer Vision",
      subtitle: "Visual Perception",
      description:
        "Exploring image understanding, detection pipelines, and visual feature extraction.",
      accent: "cyan",
    },
    {
      id: "intelligent-automation",
      title: "Intelligent Automation",
      subtitle: "Adaptive Workflows",
      description:
        "Connecting ML models and APIs to automate repetitive cognitive and data workflows.",
      accent: "blue",
    },
  ] satisfies InterestItem[],
} as const;
