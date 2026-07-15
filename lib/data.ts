// lib/data.ts
// Central content file. Update copy, stats, and links here — components read from this.

export const profile = {
  name: "Lisha",
  fullName: "Lisha Talele",
  role: "AI/ML Engineer",
  titles: [
    "AI Engineer",
    "ML Engineer",
    "Computer Vision Enthusiast",
    "Data Science Student",
    "Deep Learning Developer",
  ],
  tagline: "AI/ML Engineer • Machine Learning • Deep Learning • Data Science",
  description:
    "I build AI systems that solve real-world problems — from Alzheimer's disease detection using deep learning to a multilingual agricultural platform. Passionate about taking machine learning models from research to production.",
  location: "Pune, India",
  email: "talelelisha26@gmail.com",
  phone: "+91 8390902126",
  resumeUrl: "/resume/Lisha_Talele_Resume.pdf",
  photoUrl: "/profile/photo.jpg",
  social: {
    github: "https://github.com/lishatalele02",
    linkedin: "https://www.linkedin.com/in/lisha-talele-b93525321",
    smritiCare: "https://smriticare-q3qk.onrender.com",
  },
};

export const stats = [
  { label: "Projects", value: 10, suffix: "+" },
  { label: "Internships", value: 2, suffix: "" },
  { label: "Certificates", value: 8, suffix: "" },
  { label: "Achievements", value: 7, suffix: "" },
];

export const techChips = [
  "Python",
  "TensorFlow",
  "Scikit-learn",
  "XGBoost",
  "OpenCV",
  "LLMs",
  "AWS",
  "SQL",
];

// Wider list for the horizontal marquee strip — repeats/scrolls, so more variety reads better
export const marqueeTech = [
  "Python", "TensorFlow", "PyTorch-ready", "Scikit-learn", "XGBoost", "OpenCV",
  "Pandas", "NumPy", "Keras", "SQL", "MySQL", "Firebase", "AWS", "Streamlit",
  "Tkinter", "Git", "Power BI", "Jupyter",
];

export const heroBadges = [
  "Research Published",
  "2x Internship Experience",
  "Open to Work",
];

export const timeline = [
  { year: "2022", label: "Started Diploma in AI & ML — K.K. Wagh Polytechnic" },
  { year: "2024", label: "AI/ML Internship — YBI Foundation & SachiTech" },
  { year: "2024", label: "Research Paper Published — IJMRSET 2025 (Alzheimer's Prediction)" },
  { year: "2025", label: "Shortlisted — Smart India Hackathon (SIH), top 150+ teams" },
  { year: "2025", label: "Started B.E. in AI & Data Science — NMIET" },
  { year: "2026", label: "Built AgriConnect — multilingual AI marketplace app" },
];

// Real, CV-derived facts only — nothing invented (hobbies/interests need Lisha's own input)
// iconName maps to a lucide-react icon in About.tsx
export const quickFacts = [
  { icon: "GraduationCap", text: "B.E. in AI & Data Science — NMIET (2025–2028)" },
  { icon: "BookOpen", text: "Diploma in AI & ML — K.K. Wagh Polytechnic" },
  { icon: "FlaskConical", text: "Published researcher — IJMRSET 2025" },
  { icon: "Briefcase", text: "2x AI/ML Intern — YBI Foundation & SachiTech" },
  { icon: "Globe", text: "Speaks English, Hindi & Marathi" },
  { icon: "MapPin", text: "Based in Pune, India" },
];

export const education = [
  {
    school: "NMIET, Nutan Maharashtra Institute of Engineering and Technology",
    degree: "B.E. in Artificial Intelligence and Data Science",
    period: "2025 – 2028",
  },
  {
    school: "K.K. Wagh Polytechnic",
    degree: "Diploma in Artificial Intelligence and Machine Learning",
    period: "2022 – 2025",
  },
];

export type ProjectCategory = "ML" | "CV" | "NLP" | "Research" | "Deployment";

export type Project = {
  slug: string;
  name: string;
  featured: boolean;
  period?: string;
  categories: ProjectCategory[];
  summary: string;
  problem: string;
  solution: string;
  features?: string[];
  techStack: string[];
  results: string[];
  githubUrl?: string;
  liveUrl?: string;
  images: string[]; // paths under /public/projects — first image is the cover
};

export const projects: Project[] = [
  {
    slug: "smriticare",
    name: "SmritiCare — Alzheimer's Disease Prediction",
    featured: true,
    period: "Apr 2024 – Jul 2024",
    categories: ["CV", "Research", "Deployment"],
    summary:
      "Published deep learning research for early Alzheimer's detection from MRI scans, deployed as a live diagnosis web app.",
    problem:
      "Early, reliable Alzheimer's diagnosis from MRI scans is difficult to scale without an automated, clinically-informed pipeline.",
    solution:
      "Architected a CNN-RNN hybrid model and built the full pipeline — preprocessing, augmentation, training, and REST API deployment — then shipped it as a live app where a user fills a diagnosis form, uploads an MRI scan, and receives a stage prediction with a doctor recommendation, prescribed care, and precautions.",
    features: [
      "MRI upload + patient detail form",
      "Automated dementia-stage classification",
      "Plain-language explanation of the result",
      "Doctor recommendation and care plan",
      "Downloadable PDF diagnosis report",
    ],
    techStack: ["CNN", "RNN", "TensorFlow", "Deep Learning"],
    results: [
      "Classifies MRI scans into 4 dementia stages, targeting >90% precision",
      "Published in IJMRSET 2025",
    ],
    githubUrl: "https://github.com/lishatalele02",
    liveUrl: "https://smriticare-q3qk.onrender.com",
    images: ["/projects/smriticare-form.png", "/projects/smriticare-report.png"],
  },
  {
    slug: "emotion-detector",
    name: "Emotion Detector",
    featured: true,
    categories: ["CV", "ML"],
    summary:
      "Computer vision app that classifies human facial expressions into 7 emotional states in real time.",
    problem:
      "Needed an accessible way to demo real-time emotion recognition without a web backend.",
    solution:
      "Built a lightweight Tkinter desktop GUI on top of a scikit-learn classifier trained on facial expression data, with OpenCV handling real-time webcam capture and preprocessing, and joblib for model serialization.",
    features: [
      "7 emotional states classification",
      "Real-time webcam processing",
      "Interactive GUI for testing",
      "Model serialization for deployment",
      "Detailed performance metrics",
    ],
    techStack: ["Python", "OpenCV", "scikit-learn", "Tkinter", "joblib"],
    results: [
      "Classifies across 7 emotion categories",
      "Interactive desktop GUI built with Tkinter",
    ],
    githubUrl: "https://github.com/lishatalele02",
    liveUrl: "",
    images: ["/projects/emotion-detector-happy.png", "/projects/emotion-detector-sad.png"],
  },
  {
    slug: "text-to-sql",
    name: "Text-to-SQL System",
    featured: true,
    period: "Oct 2025 – Dec 2025",
    categories: ["NLP", "ML"],
    summary:
      "Hybrid LLM + ML query engine that turns natural-language questions into executable SQL.",
    problem:
      "Non-technical users need a way to query relational databases without writing SQL by hand.",
    solution:
      "Designed a hybrid pipeline combining a local LLM (phi3 via Ollama) with XGBoost, using Sentence-BERT embeddings and cosine similarity for accuracy, wrapped in a Streamlit interface with MySQL execution and a SQL validation layer.",
    techStack: ["LLM", "XGBoost", "Sentence-BERT", "Streamlit", "MySQL", "Python"],
    results: [
      "Query accuracy improved by 30% via embedding similarity matching",
      "Deployed end-to-end with a validation layer",
    ],
    githubUrl: "https://github.com/lishatalele02",
    liveUrl: "",
    images: ["/projects/text-to-sql.png"],
  },
  {
    slug: "agriconnect",
    name: "AgriConnect — AI-Powered Farmer-to-Consumer Platform",
    featured: true,
    period: "Jan 2026 – Apr 2026",
    categories: ["ML", "Deployment"],
    summary:
      "Multilingual farmer-to-consumer app with a voice assistant, role-based dashboards, and market intelligence.",
    problem:
      "Farmers and buyers lacked a trusted digital marketplace that was accessible across languages and roles, with safeguards against fraud.",
    solution:
      "Built a multilingual app (English, Marathi, Hindi) with a voice assistant for hands-free use, separate dashboards for Farmer, Buyer, Inspector, and Transport roles, crop and demand management, live weather and market price tracking, and government scheme information — backed by demand forecasting and fraud detection models, with Firebase powering real-time sync across roles.",
    features: [
      "Multilingual UI — English, Marathi, Hindi",
      "Voice assistant for hands-free use",
      "Role-based dashboards: Farmer, Buyer, Inspector, Transport",
      "Crop management and demand tracking",
      "Live weather and market price updates",
      "Government scheme information",
    ],
    techStack: ["Machine Learning", "Firebase"],
    results: [
      "Built for 100+ farmer, buyer, inspector, and transport users",
      "Multilingual support removes language as a barrier to adoption",
    ],
    githubUrl: "https://github.com/lishatalele02",
    liveUrl: "",
    images: ["/projects/agriconnect-roles.png", "/projects/agriconnect-dashboard.png"],
  },
  {
    slug: "wine-quality-prediction",
    name: "Wine Quality Prediction",
    featured: false,
    categories: ["ML"],
    summary:
      "Command-line ML tool that predicts wine quality from its physicochemical properties.",
    problem:
      "Wanted a simple way to test a trained quality-prediction model against real chemical measurements.",
    solution:
      "Trained a classifier on physicochemical wine data — fixed/volatile acidity, citric acid, residual sugar, chlorides, free sulfur dioxide, density, pH, sulphates, and alcohol — then built a command-line interface that takes those 9 inputs and returns a quality prediction.",
    techStack: ["Python", "Scikit-learn", "Pandas"],
    results: ["Predicts wine quality (e.g. Poor/Good) from 9 physicochemical inputs"],
    githubUrl: "https://github.com/lishatalele02",
    liveUrl: "",
    images: ["/projects/wine-quality-input.png", "/projects/wine-quality-result.png"],
  },
  {
    slug: "firewall-simulator",
    name: "Firewall Simulator",
    featured: false,
    categories: ["Deployment"],
    summary:
      "Network security simulator demonstrating firewall functionality with configurable rules and real-time traffic monitoring.",
    problem:
      "Needed a hands-on way to demonstrate how firewalls evaluate, log, and can conflict on network traffic rules.",
    solution:
      "Built a Tkinter desktop app where users add allow/block rules by IP, domain, and port, simulate traffic against those rules in real time, get warned on rule conflicts, and see every connection attempt logged to file.",
    features: [
      "Allow/block rule management",
      "Real-time traffic simulation",
      "Rule conflict detection",
      "Connection attempt logging",
      "Educational interface",
    ],
    techStack: ["Python", "Tkinter", "Socket", "Network Security"],
    results: [
      "Evaluates and logs traffic decisions in real time",
      "Rule conflict detection prevents contradictory allow/block entries",
    ],
    githubUrl: "https://github.com/lishatalele02",
    liveUrl: "",
    images: ["/projects/firewall-simulator-rules.png", "/projects/firewall-simulator-log.png"],
  },
];

export const experience = [
  {
    org: "YBI Foundation",
    role: "AI/ML Intern",
    period: "Jun 2024 – Jul 2024",
    responsibilities: [
      "Engineered end-to-end classification pipelines achieving 90% precision on all test datasets",
      "Implemented TensorFlow models with hyperparameter tuning, reducing validation loss by 18%",
      "Collaborated with a 4-person team to deploy models",
    ],
    technologies: [
      "SQL",
      "Machine Learning",
      "Deep Learning",
      "LLMs",
      "NLP",
      "Computer Vision",
      "Scikit-learn",
      "XGBoost",
    ],
  },
  {
    org: "SachiTech",
    role: "Data Science / ML Intern",
    period: "Jun 2024 – Jul 2024",
    responsibilities: [
      "Engineered ML models on 10,000+ record datasets, boosting prediction accuracy by 12%",
      "Automated feature engineering pipeline using Pandas and NumPy, cutting preprocessing time by 25%",
      "Optimized Scikit-learn classifiers via cross-validation, improving F1-score on unseen data",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
  },
];

export const research = {
  title: "Alzheimer's Disease Prediction using Deep Learning",
  publication: "IJMRSET 2025",
  authors: ["H. M. Gaikwad", "D. S. Chopada", "Lisha Talele", "Niki Ghate", "Anushka Kendre"],
  institution: "K.K. Wagh Polytechnic, Nashik — Dept. of AI & ML",
  abstract:
    "A CNN-RNN hybrid model for classifying brain MRI scans into four dementia stages — non-demented, very mild, mild, and moderate. CNNs (ResNet/VGGNet-based) extract structural features from each scan, while an RNN with LSTM layers models how those features change across the disease's progression, targeting a precision rate above 90%.",
  keyFindings: [
    "Classifies MRI scans into 4 dementia stages: non-demented, very mild, mild, moderate",
    "Targets a precision rate above 90% (CNN + RNN/LSTM hybrid)",
    "Trained on MRI data from ADNI and OASIS, with a 70/20/10 train/validation/test split",
    "Outputs a diagnosis report: predicted stage, plain-language explanation, and precautions",
  ],
  // TODO: no DOI yet — add one if/when the paper gets an indexed DOI
  doi: "",
  pdfUrl: "/research/Alzheimer_Research_Paper.pdf",
  paperImage: "/research/paper-cover.png",
  architectureDiagram: "/research/architecture-diagram.png",
  citation:
    "Gaikwad, H.M., Chopada, D.S., Talele, L., Ghate, N., & Kendre, A. (2025). Alzheimer's Disease Prediction using Deep Learning. International Journal of Multidisciplinary Research in Science, Engineering and Technology (IJMRSET).",
};

export const achievements = [
  "Research Paper Publication — Alzheimer's Disease Prediction using Deep Learning",
  "SIH 2025 — Shortlisted out of 150+ teams",
  "1st Prize — Avishkar Poster Competition",
  "Top 3 — Alzheimer's Project Competition",
  "Consolation Prize — Sanjivani Tech-Mantra",
  "Symbiosis ProTech 2025 Project Competition",
  "Synergy-2025 National Level Project Competition",
];

// logo points to a real local image in /public/certifications where we have one
export const certifications = [
  { name: "AWS Academy Cloud Foundations", issuer: "AWS", url: "", logo: "/certifications/aws.png" },
  { name: "Fundamentals of Responsible Generative AI", issuer: "Microsoft", url: "", logo: "/certifications/microsoft.png" },
  { name: "Data Analytics Job Simulation", issuer: "Deloitte (Forage)", url: "", logo: "/certifications/deloitte.png" },
  { name: "Web Development Basics", issuer: "IBM SkillsBuild", url: "", logo: "/certifications/ibm.png" },
  { name: "Java Training", issuer: "IIT Bombay (Spoken Tutorial)", url: "", logo: "/certifications/spoken-tutorial.png" },
  { name: "Power BI Workshop", issuer: "OfficeMaster", url: "", logo: "/certifications/officemaster.png" },
];

// Proficiency is self-assessed — adjust the `level` numbers (0-100) to match your own judgment
export const skillCategories = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python", level: 92 },
      { name: "SQL", level: 78 },
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "TensorFlow", level: 85 },
      { name: "Scikit-learn", level: 88 },
      { name: "XGBoost", level: 80 },
      { name: "Pandas", level: 90 },
      { name: "NumPy", level: 88 },
      { name: "Keras", level: 78 },
      { name: "OpenCV", level: 75 },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", level: 75 },
      { name: "SQLite", level: 70 },
      { name: "MongoDB", level: 65 },
      { name: "Firebase", level: 72 },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Streamlit", level: 80 },
      { name: "Git", level: 82 },
      { name: "AWS (EC2 / S3)", level: 68 },
      { name: "Power BI", level: 70 },
      { name: "Jupyter Notebook", level: 90 },
      { name: "Tkinter", level: 75 },
    ],
  },
];

export const spokenLanguages = ["English", "Hindi", "Marathi"];

