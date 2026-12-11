/**
 * Single source of truth for all portfolio content.
 * Every fact here is taken directly from Resume.pdf — edit this file to update the site.
 */

export const profile = {
    name: "Anand Jonnadula",
    firstName: "Anand",
    lastName: "Jonnadula",
    initials: "AJ",
    role: "Full-Stack Developer & AI Engineer",
    roleParts: ["Full-Stack Developer", "AI Engineer"],
    tagline:
        "I build and deploy complete products end to end — from a tested MERN community platform to calibrated deep-learning medical-imaging systems.",
    summary:
        "Full-stack developer and AI engineer (B.Tech, AI & DS, 2026) who builds and deploys complete products end to end: a MERN community platform backed by 400+ automated API tests, a live 12-portal university ERP in Next.js, and calibrated deep-learning medical-imaging systems in Python/TensorFlow. Comfortable across React, Node.js/Express, MongoDB/SQL, REST API design, Docker and CI, and works AI-first with Claude and OpenAI Codex. Certified in IBM Web Development Fundamentals, Google AI Professional and AWS AI Practitioner. Former President of the Student Activities Council. Available to join immediately.",
    location: "Bengaluru, India (open to relocation)",
    portfolio: "https://anandjonnadula-portfolio.vercel.app",
    email: "anandjonn8@gmail.com",
    phone: "+91 7893409087",
    phoneSecondary: "+91 7569895886",
    github: "https://github.com/anandjonnadula",
    githubHandle: "anandjonnadula",
    linkedin: "https://www.linkedin.com/in/anand-jonnadula",
    linkedinHandle: "anand-jonnadula",
    portrait: "/my-pic.webp",
    languages: ["English", "Telugu", "Hindi", "German"],
    degree: "B.Tech — Artificial Intelligence & Data Science",
    college: "Vasireddy Venkatadri Institute of Technology",
    collegeShort: "VVIT",
    gradClass: "Class of 2026",
    cgpa: "7.52",
    resumeFile: "/Anand-Jonnadula-Resume.pdf",
} as const;

export const about = {
    heading: "Software that ships, models that hold up.",
    paragraphs: [
        "I'm Anand — a B.Tech graduate in Artificial Intelligence & Data Science at Vasireddy Venkatadri Institute of Technology (Class of 2026), and a developer who measures work by what actually reaches production.",
        "That standard runs through everything I've built: Hometown Hub, a MERN community platform with a 65+ endpoint REST API backed by 400+ automated tests; a live ERP on Next.js with twelve role-based portals behind a single JWT-secured login; a calibrated two-stage CNN for bone-fracture detection with clinical-grade features like Grad-CAM explainability; and a disease-prediction platform trained on real survey data I collected across an entire village.",
        "I work AI-first — pairing strong engineering fundamentals with Claude and OpenAI Codex-driven development — and I lead beyond the codebase: I served as President of the Student Activities Council and completed four years of NSS community service. Based in Bengaluru, open to relocation and available to join immediately.",
    ],
    facts: [
        { label: "Degree", value: "B.Tech Graduate, AI & DS" },
        { label: "Institute", value: "VVIT · Class of 2026" },
        { label: "CGPA", value: "7.52" },
        { label: "Languages", value: "English · Telugu · Hindi · German" },
    ],
} as const;

export type SkillGroup = {
    title: string;
    blurb: string;
    skills: string[];
    accent?: boolean;
};

/** Grouped view — from the resume's Technical Skills section plus project tech stacks. */
export const skillGroups: SkillGroup[] = [
    {
        title: "Languages",
        blurb: "The languages I write every day across web, backend and machine-learning work.",
        skills: ["Python", "JavaScript", "TypeScript", "SQL"],
    },
    {
        title: "Frontend",
        blurb: "The stack behind Hometown Hub and my live university ERP platform.",
        skills: [
            "React.js",
            "Next.js",
            "Vite",
            "Tailwind CSS",
            "TanStack Query",
            "Framer Motion",
            "HTML + CSS",
        ],
    },
    {
        title: "Backend & Databases",
        blurb: "REST APIs, auth, validation and persistence for production deployments.",
        skills: [
            "Node.js",
            "Express.js",
            "Flask",
            "REST APIs",
            "MongoDB",
            "MySQL",
            "SQLite",
            "Prisma ORM",
            "JWT & RBAC",
            "Zod",
        ],
    },
    {
        title: "AI / Machine Learning",
        blurb: "The ML stack used across my medical-imaging and health-prediction projects.",
        skills: [
            "TensorFlow / Keras",
            "CNNs & Transfer Learning",
            "MobileNetV2",
            "scikit-learn",
            "OpenCV",
            "NumPy",
            "Pandas",
            "Grad-CAM",
            "Model Calibration",
        ],
    },
    {
        title: "DevOps & Testing",
        blurb: "CI, containers, automated tests and the platforms my projects run on.",
        skills: [
            "Git",
            "GitHub Actions",
            "Docker",
            "pytest",
            "Vitest",
            "Supertest",
            "Postman",
            "Google Cloud Run",
            "Vercel",
            "Render",
            "MongoDB Atlas",
            "Cloudinary",
        ],
    },
    {
        title: "AI-First Development",
        blurb: "AI-assisted development and prompt engineering as a daily engineering workflow.",
        skills: ["Claude", "OpenAI Codex", "ChatGPT", "Prompt Engineering"],
        accent: true,
    },
    {
        title: "AWS Tools & Cloud",
        blurb: "Experience with AWS services and cloud infrastructure for scalable deployments.",
        skills: [
            "AWS",
            "EC2",
            "S3",
            "Lambda",
            "CloudTrail",
            "CloudWatch",
            "IAM",
            "SageMaker",
            "Bedrock",
            "Comprehend",
            "Textract",
            "Rekognition",
            "Polly",
            "Lex",
            "Kendra",
            "OpenSearch",
            "Q",
            "Transcribe",
            "Translate",
            "Personalize",
            "A2I",
            "Macie",
            "Config",
            "Inspector",
            "Audit Manager",
            "Artifact",
            "Trusted Advisor",
        ],
        accent: true,
    },
];

/**
 * GitHub pages for every technology label used in the skill cards and
 * project tech tags. Labels must match the display strings exactly.
 */
export const techLinks: Record<string, string> = {
    Python: "https://github.com/python/cpython",
    "React.js": "https://github.com/facebook/react",
    React: "https://github.com/facebook/react",
    "Next.js": "https://github.com/vercel/next.js",
    TypeScript: "https://github.com/microsoft/TypeScript",
    "Tailwind CSS": "https://github.com/tailwindlabs/tailwindcss",
    JavaScript: "https://github.com/tc39/ecma262",
    "HTML + CSS": "https://github.com/whatwg/html",
    "HTML / CSS / JavaScript": "https://github.com/whatwg/html",
    Flask: "https://github.com/pallets/flask",
    TensorFlow: "https://github.com/tensorflow/tensorflow",
    Keras: "https://github.com/keras-team/keras",
    "TensorFlow / Keras": "https://github.com/tensorflow/tensorflow",
    MobileNetV2: "https://github.com/tensorflow/models",
    OpenCV: "https://github.com/opencv/opencv",
    "scikit-learn": "https://github.com/scikit-learn/scikit-learn",
    NumPy: "https://github.com/numpy/numpy",
    Pandas: "https://github.com/pandas-dev/pandas",
    "Prisma ORM": "https://github.com/prisma/prisma",
    SQL: "https://github.com/mysql/mysql-server",
    Vite: "https://github.com/vitejs/vite",
    "TanStack Query": "https://github.com/TanStack/query",
    "Framer Motion": "https://github.com/motiondivision/motion",
    "Node.js": "https://github.com/nodejs/node",
    "Express.js": "https://github.com/expressjs/express",
    "Express 5": "https://github.com/expressjs/express",
    "REST APIs": "https://github.com/expressjs/express",
    MongoDB: "https://github.com/mongodb/mongo",
    "MongoDB Atlas": "https://www.mongodb.com/docs/atlas/",
    "MongoDB Atlas (Mongoose)": "https://github.com/Automattic/mongoose",
    MySQL: "https://github.com/mysql/mysql-server",
    Zod: "https://github.com/colinhacks/zod",
    "React 19": "https://github.com/facebook/react",
    "CNNs & Transfer Learning": "https://github.com/keras-team/keras",
    "Grad-CAM": "https://github.com/jacobgil/pytorch-grad-cam",
    "Model Calibration": "https://scikit-learn.org/stable/modules/calibration.html",
    Git: "https://github.com/git/git",
    "GitHub Actions": "https://github.com/features/actions",
    pytest: "https://github.com/pytest-dev/pytest",
    Vitest: "https://github.com/vitest-dev/vitest",
    Supertest: "https://github.com/ladjs/supertest",
    Postman: "https://www.postman.com/",
    "Google Cloud Run": "https://cloud.google.com/run/docs",
    Vercel: "https://github.com/vercel",
    Render: "https://render.com/docs",
    Cloudinary: "https://github.com/cloudinary",
    Lex: "https://docs.aws.amazon.com/lex/",
    SQLite: "https://github.com/sqlite/sqlite",
    Docker: "https://github.com/moby/moby",
    JWT: "https://github.com/auth0/node-jsonwebtoken",
    "JWT & RBAC": "https://github.com/auth0/node-jsonwebtoken",
    Claude: "https://github.com/anthropics",
    "OpenAI Codex": "https://github.com/openai/codex",
    ChatGPT: "https://github.com/openai/openai-cookbook",
    "Prompt Engineering": "https://github.com/dair-ai/Prompt-Engineering-Guide",
    AWS: "https://docs.aws.amazon.com/",
    EC2: "https://docs.aws.amazon.com/ec2/",
    S3: "https://docs.aws.amazon.com/s3/",
    Lambda: "https://docs.aws.amazon.com/lambda/",
    CloudTrail: "https://docs.aws.amazon.com/cloudtrail/",
    CloudWatch: "https://docs.aws.amazon.com/cloudwatch/",
    IAM: "https://docs.aws.amazon.com/iam/",
    SageMaker: "https://docs.aws.amazon.com/sagemaker/",
    Bedrock: "https://docs.aws.amazon.com/bedrock/",
    Comprehend: "https://docs.aws.amazon.com/comprehend/",
    Textract: "https://docs.aws.amazon.com/textract/",
    Rekognition: "https://docs.aws.amazon.com/rekognition/",
    Polly: "https://docs.aws.amazon.com/polly/",
    Kendra: "https://docs.aws.amazon.com/kendra/",
    OpenSearch: "https://docs.aws.amazon.com/opensearch/",
    Q: "https://docs.aws.amazon.com/q/",
    Transcribe: "https://docs.aws.amazon.com/transcribe/",
    Translate: "https://docs.aws.amazon.com/translate/",
    Personalize: "https://docs.aws.amazon.com/personalize/",
    A2I: "https://docs.aws.amazon.com/a2i/",
    Macie: "https://docs.aws.amazon.com/macie/",
    Config: "https://docs.aws.amazon.com/config/",
};

export type OrbitSkill = {
    label: string;
    /** GitHub page opened when the word is clicked inside the galaxy. */
    url: string;
};

/** Flat list rendered in the 3D skill galaxy. */
export const orbitSkills: OrbitSkill[] = [
    { label: "Python", url: "https://github.com/python/cpython" },
    { label: "React.js", url: "https://github.com/facebook/react" },
    { label: "Next.js", url: "https://github.com/vercel/next.js" },
    { label: "TypeScript", url: "https://github.com/microsoft/TypeScript" },
    {
        label: "Tailwind CSS",
        url: "https://github.com/tailwindlabs/tailwindcss",
    },
    { label: "JavaScript", url: "https://github.com/tc39/ecma262" },
    { label: "HTML + CSS", url: "https://github.com/whatwg/html" },
    { label: "Node.js", url: "https://github.com/nodejs/node" },
    { label: "Express.js", url: "https://github.com/expressjs/express" },
    { label: "MongoDB", url: "https://github.com/mongodb/mongo" },
    { label: "TensorFlow", url: "https://github.com/tensorflow/tensorflow" },
    { label: "Docker", url: "https://github.com/moby/moby" },
    { label: "SQLite", url: "https://github.com/sqlite/sqlite" },
    { label: "JWT", url: "https://github.com/auth0/node-jsonwebtoken" },
    { label: "Claude", url: "https://github.com/anthropics" },
    {
        label: "Prompt Engineering",
        url: "https://github.com/dair-ai/Prompt-Engineering-Guide",
    },
    { label: "EC2", url: "https://docs.aws.amazon.com/ec2/" },
    { label: "S3", url: "https://docs.aws.amazon.com/s3/" },
    { label: "Lambda", url: "https://docs.aws.amazon.com/lambda/" },
    { label: "CloudTrail", url: "https://docs.aws.amazon.com/cloudtrail/" },
    { label: "IAM", url: "https://docs.aws.amazon.com/iam/" },
    { label: "SageMaker", url: "https://docs.aws.amazon.com/sagemaker/" },
    { label: "Bedrock", url: "https://docs.aws.amazon.com/bedrock/" },
    { label: "Comprehend", url: "https://docs.aws.amazon.com/comprehend/" },
    { label: "Rekognition", url: "https://docs.aws.amazon.com/rekognition/" },
    { label: "Polly", url: "https://docs.aws.amazon.com/polly/" },
    { label: "Q", url: "https://docs.aws.amazon.com/q/" },
    { label: "A2I", url: "https://docs.aws.amazon.com/a2i/" },
    { label: "Macie", url: "https://docs.aws.amazon.com/macie/" },
];
export type Certification = {
    index: string;
    label: string;
    url: string;
    period: string;
    certificate: string;
    hue: "violet";
};

export const Certifications: Certification[] = [
    {
        index: "01",
        label: "IBM Web Development Fundamentals",
        url: "https://www.credly.com/badges/57c99bcc-b6dd-49a1-b6e7-8534296a9384/public_url",
        period: "July 2025",
        certificate: "/IBM-Web-Development-Fundamentals.pdf",
        hue: "violet",
    },
    {
        index: "02",
        label: "Google AI Professional",
        url: "https://coursera.org/verify/professional-cert/677LD76HZ3H1",
        period: "July 2026",
        certificate: "/Google-AI-Professional.pdf",
        hue: "violet",
    },
    {
        index: "03",
        label: "AWS AI Practitioner",
        url: "https://www.credly.com/badges/bb4143e5-ab21-4f80-86b5-0d678ca038a5/public_url",
        period: "Aug 2026",
        certificate: "/AWS-AI-Practitioner.pdf",
        hue: "violet",
    },
];

export type Project = {
    index: string;
    title: string;
    kind: string;
    period: string;
    subtitle: string;
    bullets: string[];
    tech: string[];
    metrics?: { value: string; label: string }[];
    liveUrl?: string;
    /** Tint used for the card's hover glow. */
    hue: "violet" | "cyan" | "mint" | "rose";
};

export const projects: Project[] = [
    {
        index: "01",
        title: "Hometown Hub",
        kind: "MERN Community Platform",
        period: "Dec 2026",
        subtitle:
            "A digital community platform where people from the same city, town or village connect, share local updates and organise events, wherever they live now.",
        bullets: [
            "Built and deployed a full-stack platform that connects people from the same city, town or village: public and private communities with join requests, feeds with pinned announcements, photo posts, comments and likes, and events with capacity-limited RSVPs and calendar (.ics) export.",
            "Designed layered roles (platform admin, community admin, moderator, member) with moderation tools, abuse reporting, in-app notifications and an admin KPI dashboard tracking daily/weekly active users, engagement and community growth.",
            "Secured a 65+ endpoint REST API with httpOnly-cookie JWT auth, bcrypt, Helmet, rate limiting, Zod validation and NoSQL-injection protection; used atomic updates so concurrent likes and RSVPs never double-count or overbook.",
            "Wrote 400+ automated API integration tests (Vitest, Supertest, in-memory MongoDB) run on every push via GitHub Actions; deployed on Vercel + Render + MongoDB Atlas with a Docker image for any cloud.",
        ],
        tech: [
            "React 19",
            "Vite",
            "Tailwind CSS",
            "TanStack Query",
            "Node.js",
            "Express 5",
            "MongoDB Atlas (Mongoose)",
            "JWT",
            "Zod",
            "Cloudinary",
            "Docker",
            "GitHub Actions",
        ],
        metrics: [
            { value: "400+", label: "automated API tests" },
            { value: "65+", label: "REST API endpoints" },
            { value: "4", label: "layered user roles" },
        ],
        liveUrl: "https://hometown-hub-mu.vercel.app/",
        hue: "rose",
    },
    {
        index: "02",
        title: "University Management System",
        kind: "Full-Stack ERP Platform",
        period: "Jul 2026",
        subtitle:
            "A complete, deployed university ERP — an SEO-optimized public website plus twelve role-based portals behind a single secure login.",
        bullets: [
            "Built and deployed a complete university ERP: an SEO-optimized public website plus 12 role-based portals behind a single JWT-secured login with RBAC and ownership-scoped authorization.",
            "Implemented real end-to-end workflows: automatic parent alerts, assignment grading, fee payments, result publication and an admission offer-to-enrol pipeline.",
            "Engineered a grounded AI campus assistant that answers only from a verified knowledge base and refuses rather than hallucinates.",
        ],
        tech: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Prisma ORM",
            "SQLite",
            "JWT",
        ],
        metrics: [
            { value: "12", label: "role-based portals" },
            { value: "1", label: "JWT-secured login with RBAC" },
            { value: "Live", label: "deployed on Vercel" },
        ],
        liveUrl: "https://university-website-taupe.vercel.app",
        hue: "violet",
    },
    {
        index: "03",
        title: "Bone Fracture Detection Using CNN",
        kind: "Deep-Learning Medical Imaging Web App",
        period: "Dec 2025 – Jul 2026",
        subtitle:
            "A calibrated two-stage CNN pipeline with clinical-grade product features — explainability, OOD gating and role-based portals.",
        bullets: [
            "Built a calibrated two-stage CNN pipeline with transfer learning that reaches 90.4% balanced accuracy, 98.8% fracture recall and 0.976 ROC AUC, and classifies 12 fracture types.",
            "Shipped clinical-grade features: a gate that rejects images that aren't X-rays (out-of-distribution input) and an interactive Grad-CAM explainability viewer.",
            "Delivered asynchronous inference with live progress, PDF diagnostic reports and Patient/Doctor/Admin portals, deployed live on Google Cloud Run.",
        ],
        tech: [
            "Python",
            "Flask",
            "TensorFlow / Keras",
            "MobileNetV2",
            "OpenCV",
            "SQLite",
            "Docker",
            "Google Cloud Run",
            "GitHub Actions",
        ],
        metrics: [
            { value: "90.4%", label: "balanced accuracy" },
            { value: "98.8%", label: "fracture recall" },
            { value: "0.976", label: "ROC AUC" },
        ],
        liveUrl:
            "https://bone-fracture-detection-792071673936.us-central1.run.app/",
        hue: "cyan",
    },
    {
        index: "04",
        title: "Disease Prediction System",
        kind: "Community Health ML Platform",
        period: "Oct 2025 – Nov 2025",
        subtitle:
            "Real-world machine learning for rural healthcare, built on data from a village-wide health survey I conducted in Kantheru.",
        bullets: [
            "Conducted a village-wide health survey in Kantheru and built a symptom-based disease-prediction web application on the collected real-world data, promoting early diagnosis and preventive care in a rural, resource-limited community.",
            "Combined ML models with model-agreement voting to deliver real-time predictions with confidence levels.",
            "Designed a simple web interface usable by both residents and health workers.",
        ],
        tech: [
            "Python",
            "Flask",
            "scikit-learn",
            "NumPy",
            "Pandas",
            "HTML / CSS / JavaScript",
        ],
        metrics: [
            { value: "1", label: "village-wide health survey" },
            { value: "Real-time", label: "predictions with confidence levels" },
        ],
        hue: "mint",
    },
];

export type ExperienceEntry = {
    role: string;
    org: string;
    period: string;
    type: "Leadership" | "Volunteer";
    points: string[];
};

export const experience: ExperienceEntry[] = [
    {
        role: "Student President",
        org: "Student Activities Council, VVIT",
        period: "Feb 2025 – Jun 2026",
        type: "Leadership",
        points: [
            "Led the student council, running campus-wide events and student-welfare initiatives, coordinating between the student body, faculty and administration.",
        ],
    },
    {
        role: "Marketing Lead & Representative",
        org: "Student Activities Council, VVIT",
        period: "Feb 2023 – Feb 2025",
        type: "Leadership",
        points: [
            "Represented SAC as Marketing Lead and managed the college's official social-media handles for two years.",
        ],
    },
    {
        role: "Volunteer, Social Services",
        org: "National Service Scheme (NSS)",
        period: "Nov 2022 – Jun 2026",
        type: "Volunteer",
        points: [
            "Four years of community service, including the Kantheru village health survey that became the dataset for the Disease Prediction System.",
        ],
    },
];

export type EducationEntry = {
    title: string;
    institution: string;
    period: string;
    score: { label: string; value: string };
    detail?: string;
    featured?: boolean;
};

export const education: EducationEntry[] = [
    {
        title: "B.Tech — Artificial Intelligence & Data Science",
        institution: "Vasireddy Venkatadri Institute of Technology",
        period: "Class of 2026",
        score: { label: "CGPA", value: "7.52" },
        detail: "Specialised in AI and data science with a portfolio of deployed, production-grade projects.",
        featured: true,
    },
    {
        title: "Class XII — CBSE",
        institution: "Sri Vivekananda Central School",
        period: "2022",
        score: { label: "Score", value: "83.8%" },
    },
    {
        title: "Class X — CBSE",
        institution: "Sri Vivekananda Central School",
        period: "2020",
        score: { label: "Score", value: "87.4%" },
    },
];

export const highlights = {
    stats: [
        {
            value: 90.4,
            decimals: 1,
            suffix: "%",
            label: "Balanced accuracy",
            detail: "calibrated fracture-detection CNN",
        },
        {
            value: 400,
            decimals: 0,
            suffix: "+",
            label: "Automated API tests",
            detail: "Hometown Hub MERN platform, run in CI",
        },
        {
            value: 12,
            decimals: 0,
            suffix: "",
            label: "Role-based portals",
            detail: "in one live university ERP",
        },
        {
            value: 4,
            decimals: 0,
            suffix: "",
            label: "Years of service",
            detail: "NSS community volunteering",
        },
    ],
    pills: [
        "98.8% fracture recall · 0.976 ROC AUC",
        "65+ endpoint secured REST API",
        "Available to join immediately",
        "President — Student Activities Council",
        "Handled official college social media pages for two years",
        "Live ERP deployed on Vercel",
    ],
} as const;

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
