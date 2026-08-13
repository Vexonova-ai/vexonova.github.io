// All copy below is taken directly from the AI Builders README
// (github.com/AI-Builders-Iran) and TEAM.md. Nothing here is invented.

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

export interface TeamMember {
  name: string;
  role: string;
  github: string;
  bio?: string;
}

const ghAvatar = (username: string) => `https://github.com/${username}.png?size=200`;

export const leadership: TeamMember[] = [
  {
    name: "Hossein Heydari",
    role: "GitHub Organization Administrator — Technical Lead • GitHub Operations Lead",
    github: "HosseinHeydari2004",
    bio: "Works closely with the Organization Founder & CTO, leading GitHub operations, technical coordination, repository management, and cross-team collaboration.",
  },
  {
    name: "Amir Mohammad Hatamzadeh",
    role: "Organization Founder — Founder • Chief Technology Officer (CTO) • Head of Engineering",
    github: "hatamzadeh86",
    bio: "Leads the organization's vision, technical strategy, engineering teams, and open-source initiatives.",
  },
];

export const advisoryAndOps: TeamMember[] = [
  {
    name: "Farid Jafari",
    role: "Strategic & Technical Advisor",
    github: "faridjb",
    bio: "Provides strategic guidance, technical expertise, and advisory support to the organization and its leadership team. Contributes to technical decision-making, long-term planning, and the development of engineering and AI initiatives.",
  },
  {
    name: "Eyna Shabani",
    role: "Executive Coordinator & Community Manager",
    github: "Eyna-A",
    bio: "Strategic Coordination • Executive Support • Organization Operations • Issue & Pull Request Management • Discussions • Contributor Support • Repository Maintenance. Works closely with the Organization Administrator and maintains active coordination with the Founder and Team Lead.",
  },
  {
    name: "Mahsa Shadi",
    role: "Director of Strategic Partnerships",
    github: "Mahsa-Shadi",
    bio: "Leads strategic collaborations, partnership negotiations, and external relations with companies, organizations, universities, and open-source communities.",
  },
];

// Note: Mahsa Shadi appears in both the "Strategic Partnerships" role and the
// Core Team list in TEAM.md. She's shown once above under her named role to
// avoid duplicating the same person twice on the page.
export const coreTeam: TeamMember[] = [
  { name: "Ahmad JeddiZahed", role: "Core Member", github: "AhmadJeddi" },
  { name: "Alireza Taherkho", role: "Core Member", github: "Alireza-Taherkho" },
  { name: "Ali Sattari", role: "Core Member", github: "AliSattari1" },
  { name: "Camelia", role: "Core Member", github: "cmliaa" },
  { name: "Erfan Jenab", role: "Core Member", github: "Erfanjenab" },
  { name: "Farshad Zargari", role: "Core Member", github: "farshadz1997" },
  { name: "Maral Farahmandfar", role: "Core Member", github: "MaralFarahmandfar" },
  { name: "Mohadese Mohamadiha", role: "Core Member", github: "Mohii722" },
  { name: "Negin", role: "Core Member", github: "negin20000" },
  { name: "Nelisa Zarenejad", role: "Core Member", github: "Nellshere" },
  { name: "Sanay & Sonay Hajirezaei", role: "Core Member", github: "Mhajirezaei" },
  { name: "Seyede Reyhane Khorashadizade", role: "Core Member", github: "Seyede-Reyhane-Khorashadizade" },
  { name: "Faribanass", role: "Core Member", github: "faribanass" },
  { name: "Fateme Amlahi", role: "Core Member", github: "FatemeAmlahi" },
  { name: "Fatemeh", role: "Core Member", github: "SabzkariFatemeh" },
  { name: "Mohammdz1997", role: "Core Member", github: "mohammdz1997" },
  { name: "Nastaranyavari", role: "Core Member", github: "Nastaranyavari" },
];

export const teamAvatar = ghAvatar;
