export const github = "https://github.com/Vexonova-ai";
export const profile = github + "/.github/blob/main/profile/README.md";
export const teamDirectory = github + "/.github/blob/main/TEAM.md";

export const contact = [
  { label: "GitHub", href: github },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ai-vexonova-iran" },
  { label: "Telegram", href: "https://t.me/project_realtime" },
  { label: "Email", href: "mailto:aibuildersiran@gmail.com" },
];

export const domains = [
  { icon: "scan", title: "Computer Vision", text: "Detection, segmentation and tracking for industrial inspection and workplace safety.", tools: "YOLO · OpenCV · ByteTrack" },
  { icon: "layers", title: "Language Systems", text: "Document retrieval with citations, structured extraction and assistants grounded in team knowledge.", tools: "RAG · LangChain · ChromaDB" },
  { icon: "nodes", title: "Applied Machine Learning", text: "Data preparation, model comparison and evaluation for problems such as transaction classification.", tools: "Python · scikit-learn · Pandas" },
  { icon: "box", title: "AI Infrastructure", text: "Bring models into usable applications with APIs, containers and reproducible evaluation.", tools: "FastAPI · Docker · GitHub Actions" },
] as const;

export const projects = [
  { repo: "IAI-001-Safety-Monitoring-System", concept: "safety", title: "Safety Monitoring System", state: "Completed", category: "Computer vision", icon: "scan", text: "Detects workplace safety events with object tracking and configurable rules, then generates bilingual HSE reports.", language: "Python", topics: ["computer-vision", "fastapi", "llm"] },
  { repo: "PCB-Defect-Detection", concept: "pcb", title: "PCB Defect Detection", state: "Completed", category: "Industrial inspection", icon: "box", text: "Segments circuit boards and detects assembly defects with a two-stage YOLO pipeline and multi-frame tracking.", language: "Python", topics: ["object-detection", "pcb", "yolo"] },
  { repo: "ChemLib-AI", concept: "chemical", title: "ChemLib AI", state: "In development", category: "Document AI", icon: "layers", text: "A chemistry-library demo for asking questions in Persian or English, with citations to books and pages.", language: "Python", topics: ["rag", "llm", "docs"] },
  { repo: "TeamDocs-AI", concept: "docs", title: "TeamDocs AI", state: "In development", category: "Engineering knowledge", icon: "nodes", text: "Answers questions from team documentation with citations and reads repository context through GitHub MCP.", language: "Python", topics: [] },
  { repo: "fraud-detection-ml", concept: "fraud", title: "Fraud Detection ML", state: "Reference project", category: "Applied ML", icon: "nodes", text: "Compares credit-card fraud classifiers on historical transactions and exposes predictions through a REST API.", language: "Jupyter Notebook", topics: ["data-analysis", "ml", "mlops"] },
  { repo: "DiDban-Sanat-Analysis-Humans", concept: "pipeline", title: "DiDban Sanat", state: "Phase 0", category: "Computer vision", icon: "scan", text: "Defines the interfaces and test infrastructure for a planned pipeline for person detection, anonymous tracking and clothing segmentation.", language: "Python", topics: [] },
] as const;

export const roadmap = [
  { title: "Perception", text: "Study how physical systems can interpret camera and sensor data." },
  { title: "Planning", text: "Explore how an autonomous system can choose its next action under changing conditions." },
  { title: "Control", text: "Investigate feedback and safe motion in physical systems." },
];

export const workflow = [
  { title: "Learn", text: "Define the problem and understand the constraints." },
  { title: "Build", text: "Turn ideas into useful prototypes and systems." },
  { title: "Evaluate", text: "Test performance, reliability and limitations." },
  { title: "Deploy", text: "Integrate validated systems into usable environments." },
  { title: "Document", text: "Record the work so others can reproduce it." },
  { title: "Impact", text: "Measure what improves for the people using it." },
];
