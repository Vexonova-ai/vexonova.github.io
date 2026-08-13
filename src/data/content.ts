// All copy below is taken directly from the AI Builders README
// (github.com/AI-Builders-Iran). Nothing here is invented —
// no fabricated project list or member names, since the README
// does not list individual repos or members by name (it links out
// to a separate TEAM.md instead, referenced below).

export const org = {
  name: "AI Builders",
  githubUrl: "https://github.com/AI-Builders-Iran",
  teamUrl: "https://github.com/AI-Builders-Iran/.github/blob/main/TEAM.md",
  linkedinUrl: "https://www.linkedin.com/company/ai-builders-iran/",
  telegramUrl: "https://t.me/project_realtime",
  email: "aibuildersiran@gmail.com",
  tagline: "From Ideas to Intelligent Systems.",
  quote: "The best way to master AI is to build it together.",
  kicker: "Build • Learn • Collaborate • Grow",
  about:
    "AI Builders is an open and collaborative AI engineering community where passionate students, researchers, and developers build practical Artificial Intelligence solutions together. We believe that real learning begins when knowledge meets implementation. Instead of learning AI only through tutorials and courses, our members collaborate on complete engineering projects that reflect real industry workflows — from data collection to deployment.",
  vision:
    "To build one of the most active AI engineering communities where learning happens through collaboration, open-source development, and real-world problem solving. We aim to help aspiring AI engineers gain practical experience while contributing to impactful projects.",
};

export const mission: string[] = [
  "Build real AI products",
  "Learn through collaboration",
  "Share knowledge openly",
  "Contribute to open source",
  "Prepare members for industry",
  "Participate in competitions and research",
  "Continuously improve engineering skills",
];

export const domains: string[] = [
  "Computer Vision",
  "Large Language Models (LLMs)",
  "Deep Learning",
  "Machine Learning",
  "Natural Language Processing",
  "MLOps",
  "Cloud Deployment",
  "AI APIs",
  "AI Applications",
  "AI Research",
];

export const domainsNote =
  "While we explore many AI domains, our primary focus is developing production-ready Computer Vision systems integrated with modern AI technologies.";

export interface TechGroup {
  label: string;
  items: string[];
}

export const techStack: TechGroup[] = [
  { label: "Programming Languages", items: ["Python"] },
  { label: "Machine Learning & Deep Learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "LightGBM"] },
  { label: "Computer Vision", items: ["OpenCV", "Ultralytics", "ONNX", "OpenVINO"] },
  { label: "LLM & NLP", items: ["Hugging Face", "Transformers", "LangChain", "FAISS", "ChromaDB"] },
  { label: "Backend & APIs", items: ["FastAPI", "REST API"] },
  { label: "MLOps & Deployment", items: ["Docker", "MLflow", "GitHub Actions", "CUDA"] },
  { label: "Data Science", items: ["Pandas", "NumPy", "Matplotlib", "Plotly"] },
  { label: "Development Tools", items: ["Git", "GitHub", "Jupyter", "VS Code"] },
];

export const workflow: string[] = [
  "Problem Definition",
  "Dataset Collection",
  "Data Annotation",
  "Data Cleaning & Analysis",
  "Feature Engineering",
  "Model Development",
  "Training & Fine-tuning",
  "Evaluation",
  "Optimization",
  "API Development",
  "Deployment",
  "Documentation",
];

export const culture: string[] = [
  "Professional teamwork",
  "Engineering mindset",
  "Responsibility",
  "Respect",
  "Constructive feedback",
  "Continuous learning",
  "Clean and maintainable code",
  "Knowledge sharing",
  "Curiosity",
  "Growth through practice",
];

export const contribute: string[] = [
  "Build ML/DL models",
  "Develop Computer Vision pipelines",
  "Train and evaluate models",
  "Create datasets",
  "Annotate data",
  "Improve documentation",
  "Build APIs",
  "Optimize performance",
  "Review pull requests",
  "Write tests",
  "Design user interfaces",
  "Conduct research",
  "Fix bugs",
];

export const whoCanJoin: string[] = [
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Large Language Models",
  "NLP",
  "Data Science",
  "MLOps",
  "Backend Development",
  "Research",
];

export const gain: string[] = [
  "Practical AI engineering experience",
  "Real collaborative development",
  "GitHub portfolio projects",
  "Production workflow experience",
  "Code review experience",
  "Research skills",
  "Better software engineering practices",
  "Networking with AI enthusiasts",
  "Open-source contributions",
  "Career-ready experience",
];

export const principles: string[] = [
  "Curiosity",
  "Collaboration",
  "Creativity",
  "Engineering",
  "Continuous Learning",
  "Open Source",
  "Community",
];

export interface Stat {
  label: string;
  value: string;
}

export const stats: Stat[] = [
  { label: "Founded", value: "2026" },
  { label: "Community", value: "Open Source" },
  { label: "Contributors", value: "Always Welcome" },
  { label: "Repositories", value: "Growing" },
  { label: "Project Stars", value: "Community Driven" },
  { label: "Forks", value: "Expanding" },
  { label: "Active Projects", value: "Multiple AI Domains" },
];
