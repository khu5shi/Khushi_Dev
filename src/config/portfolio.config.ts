import { Project, SkillCategory, ExperienceItem, WhatsAppInquiryPreset } from '../types/portfolio';

export const portfolioConfig = {
  personal: {
    name: "Khushi Agrawal",
    firstName: "Khushi",
    role: "Full-Stack Software Engineer & Problem Solver",
    tagline: "I build full-stack web apps and backend APIs, and I'm exploring AI.",
    bio: [
      "I am a passionate Full-Stack Developer specializing in modern TypeScript, Next.js, and scalable Node.js/Express architectures.",
      "With a strong foundation in Data Structures & Algorithms (200+ LeetCode problems solved) and hands-on experience developing production-grade applications, I bridge the gap between robust backend systems and intuitive, human-centered user experiences.",
      "Whether optimizing database queries in MongoDB, architecting real-time WebSocket portals, or crafting responsive interfaces, I focus on clean code, reliability, and business impact."
    ],
    email: "khushi4608@gmail.com",
    whatsappNumber: "7394874292", // Update with your 10-digit WhatsApp number (with 91 country code, no +)
    location: "India",
    availability: {
      status: "Open to full-time opportunities",
      badge: "Open to Work",
    },
  },

  socials: {
    github: "https://github.com/khu5shi",
    githubUsername: "khu5shi",
    leetcode: "https://leetcode.com/u/khus5hi/",
    leetcodeUsername: "khus5hi",
    gfg: "https://www.geeksforgeeks.org/profile/khushixbu1",
    gfgUsername: "khushixbu1",
    linkedin: "https://www.linkedin.com/in/khushi-agrawal-08a21b25a/",
  },

  resume: {
    downloadFileName: "Khushi_Agrawal_Resume.pdf",
    viewUrl: "/resume.pdf",
    driveUrl: "", // Paste your Google Drive link here anytime
    lastUpdated: "August 2026",
  },

  codingStatsFallback: {
    leetcode: {
      totalSolved: 204,
      easySolved: 112,
      totalEasy: 961,
      mediumSolved: 79,
      totalMedium: 2105,
      hardSolved: 13,
      totalHard: 967,
      ranking: 818099,
      acceptanceRate: "66.8%",
    },
    github: {
      publicRepos: 28,
    },
    gfg: {
      score: "750+",
      problemsSolved: "232",
      streak: "92 Days",
    }
  },

  inquiryPresets: [
    {
      id: "hire",
      label: "Job Opportunity / Hiring",
      icon: "Briefcase",
      badge: "Recruitment",
      defaultMessage: "Hi Khushi, I came across your portfolio and would love to discuss an exciting Full-Stack / Software Engineering opportunity at our team."
    },
    {
      id: "project",
      label: "Project Collaboration",
      icon: "Code2",
      badge: "Freelance / Collab",
      defaultMessage: "Hi Khushi, I was impressed by your work on the Enterprise Portal and Amazon Clone. I'd like to discuss building a project together."
    },
    {
      id: "query",
      label: "Technical Query / Discussion",
      icon: "HelpCircle",
      badge: "Tech Chat",
      defaultMessage: "Hi Khushi, I saw your GitHub projects and wanted to ask a quick technical query regarding your architecture."
    },
    {
      id: "coffee",
      label: "Casual Coffee Chat / Networking",
      icon: "Coffee",
      badge: "Networking",
      defaultMessage: "Hi Khushi, just wanted to connect, follow your journey, and say hello!"
    }
  ] as WhatsAppInquiryPreset[],

  projects: [
    {
      id: "eump-portal",
      title: "EUMP — Enterprise User Management Portal",
      subtitle: "Employee, Project & Compliance Management Platform",
      description: "A full-stack admin portal for managing employee records, project assignments, task workflows, and audit logs with strict role-based access and data privacy compliance.",
      why: "Teams often rely on scattered spreadsheets and basic admin panels without proper access control or audit history. I built EUMP to provide one secure portal for managing staff, tasks, and compliance.",
      features: [
        "Role-based dashboards for Admins and Employees (staff invites, block/unblock, projects, and task assignments).",
        "6-digit email and phone OTP verification before account creation, plus English and Hindi support (react-i18next).",
        "Real-time task status updates via Socket.io and diff-based security audit logs tracking exact field changes.",
        "Profile management with instant preview and Cloudinary image uploads using memory-only Multer buffering."
      ],
      security: [
        "HttpOnly SameSite JWT access (15m) and refresh (7d) cookie rotation with zero localStorage token storage.",
        "Dual-token CSRF protection (X-CSRF-Token), recursive XSS payload sanitization, NoSQL injection filtering, and Zod validation.",
        "DPDP Act 2023 compliance: user erasure anonymizes PII and keeps 90-day encrypted TTL archive snapshots."
      ],
      tags: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.io", "RBAC"],
      category: "Full-Stack",
      githubUrl: "https://github.com/khu5shi/EUMP-Enterprise-User-Managment-Portal-",
      liveUrl: "",
      featured: true,
      metrics: ["HttpOnly JWT + CSRF", "Socket.io Real-Time", "DPDP Act 2023 Compliant"],
      techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Zustand", "TanStack Query", "Node.js", "Express", "MongoDB", "Socket.io", "Zod", "Cloudinary", "Swagger"],
    },
    {
      id: "career-os",
      title: "CareerOS — Job-Search CRM & AI Platform",
      subtitle: "Apply anywhere. Manage everything in one place.",
      description: "A personal job-search CRM and AI platform that brings job portals, emails, referrals, and recruiter conversations into one workspace.",
      why: "While applying across multiple job portals, keeping track of applications, cold emails, recruiter calls, and interview updates across different tools got messy. I designed CareerOS to manage the whole job search in one place with minimal manual effort.",
      features: [
        "Kanban and list application tracking with duplicate detection, company-wise history, and follow-up reminders.",
        "Universal job capture from pasted JDs, PDFs, screenshots (Tesseract OCR), and a Chrome extension, plus Gmail API + Pub/Sub sync for auto-detected status updates.",
        "Recruiter CRM with communication timelines and a Quick Lookup Mode for incoming recruiter calls.",
        "Resume versioning, explainable resume-to-JD matching (embeddings + pgvector), personalized cold emails, and a RAG-powered career assistant for interview prep."
      ],
      security: [
        "Monorepo modular monolith with versioned FastAPI REST APIs and separate Celery + Celery Beat workers sharing the Python backend.",
        "Strict user data isolation, idempotency, safe concurrent transactions, background job retries, and AI response validation.",
        "Observability and testing with Structlog, Sentry, OpenTelemetry, Pytest, Vitest, Playwright, Docker, and GitHub Actions."
      ],
      tags: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "pgvector", "RAG"],
      category: "Full-Stack",
      githubUrl: "",
      liveUrl: "",
      featured: true,
      metrics: ["Modular Monolith", "RAG + pgvector", "Celery + Gmail Pub/Sub"],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Redux Toolkit", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Alembic", "pgvector", "Redis", "Celery", "Tesseract OCR", "RAG", "Gmail API", "Docker"],
    },
    {
      id: "amazon-clone",
      title: "Amazon E-Commerce & Admin Suite",
      subtitle: "Full-Scale E-Commerce Platform with Live Geolocation & Compliance",
      description: "Production-grade e-commerce application featuring dynamic variant switches, OpenStreetMap GPS geolocation, automated 60s email OTP verification, and compliance with the DPDP Act 2023.",
      longDescription: "Built with Next.js 14, TypeScript, Tailwind CSS, Express, and MongoDB. Implements multi-tier admin dashboards, faceted live search, checkout calculations, and data privacy safeguards.",
      tags: ["Next.js 14", "TypeScript", "MongoDB", "Express", "Tailwind CSS", "Geolocation"],
      category: "Full-Stack",
      githubUrl: "https://github.com/khu5shi/Amazon_Clone",
      liveUrl: "https://github.com/khu5shi/Amazon_Clone",
      featured: false,
      metrics: ["Live 60s Email OTP", "OpenStreetMap Geolocation", "DPDP Act 2023 Compliant"],
      techStack: ["Next.js 14", "TypeScript", "Express.js", "MongoDB", "Tailwind CSS"],
    },
    {
      id: "travel-grid",
      title: "TravelGrid",
      subtitle: "Travel Planning & Itinerary Management",
      description: "An intuitive application for planning trips, organizing itineraries, and discovering new travel destinations.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      category: "Full-Stack",
      githubUrl: "https://github.com/khu5shi/TravelGrid",
      liveUrl: "https://github.com/khu5shi/TravelGrid",
      featured: false,
      metrics: ["Trip Planning", "Itinerary Organization"],
      techStack: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
      id: "trip-planner",
      title: "TripPlanner",
      subtitle: "Automated Trip Organization",
      description: "A smart tool to help users automatically generate and manage their travel itineraries based on preferences.",
      tags: ["JavaScript", "React", "APIs"],
      category: "Web Apps",
      githubUrl: "https://github.com/khu5shi/tripPlaner",
      liveUrl: "https://github.com/khu5shi/tripPlaner",
      featured: false,
      metrics: ["Smart Itineraries", "Destination Discovery"],
      techStack: ["JavaScript", "React", "APIs"],
    },
    {
      id: "loan-approval-ml",
      title: "Loan Approval Prediction Engine",
      subtitle: "Machine Learning Risk Assessment Model",
      description: "Intelligent loan eligibility predictor utilizing Logistic Regression to analyze applicant financial profiles, credit metrics, and repayment risk probabilities.",
      tags: ["Python", "Machine Learning", "Scikit-Learn", "Data Analysis"],
      category: "Machine Learning",
      githubUrl: "https://github.com/khu5shi/loan-approval-prediction-ml",
      liveUrl: "https://github.com/khu5shi/loan-approval-prediction-ml",
      featured: false,
      metrics: ["Predictive Risk Scoring", "High Precision Classification", "Feature Engineering"],
      techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib"],
    },
  ] as Project[],

  skillCategories: [
    {
      title: "Languages & Databases",
      iconName: "Database",
      skills: [
        { name: "Python", highlight: true },
        { name: "JavaScript (ES6+)", highlight: true },
        { name: "TypeScript", highlight: true },
        { name: "C++" },
        { name: "SQL", highlight: true },
        { name: "MongoDB", highlight: true },
      ]
    },
    {
      title: "Frontend",
      iconName: "Layout",
      skills: [
        { name: "React.js", highlight: true },
        { name: "Next.js", highlight: true },
        { name: "Redux Toolkit", highlight: true },
        { name: "HTML5" },
        { name: "CSS3" },
        { name: "Tailwind CSS", highlight: true },
      ]
    },
    {
      title: "Backend & APIs",
      iconName: "Server",
      skills: [
        { name: "FastAPI", highlight: true },
        { name: "Node.js", highlight: true },
        { name: "Express.js", highlight: true },
        { name: "REST APIs", highlight: true },
        { name: "Socket.io" },
        { name: "JWT Authentication" },
        { name: "AWS S3" },
      ]
    },
    {
      title: "AI Tools & Integrations",
      iconName: "Cpu",
      skills: [
        { name: "RAG", highlight: true },
        { name: "LLM", highlight: true },
        { name: "Prompt Design", highlight: true },
        { name: "Embeddings" },
        { name: "Vector Search" },
        { name: "Copilot" },
        { name: "Codex" },
        { name: "Antigravity" },
      ]
    },
    {
      title: "Tools & Deployment",
      iconName: "Wrench",
      skills: [
        { name: "GitHub", highlight: true },
        { name: "Postman", highlight: true },
        { name: "Vercel", highlight: true },
        { name: "Render" },
        { name: "Railway" },
      ]
    },
    {
      title: "Core Concepts",
      iconName: "BookOpen",
      skills: [
        { name: "DSA", highlight: true },
        { name: "OOPs", highlight: true },
        { name: "Debugging" },
        { name: "Performance Optimization", highlight: true },
      ]
    }
  ] as SkillCategory[],

  experiences: [
    {
      id: "exp-wyreflow",
      role: "Node.js Developer",
      organization: "Wyreflow Technologies",
      period: "Nov 2026 — Present",
      location: "Remote",
      description: [
        "Merged 45+ pull requests across the backend and frontend on a live job portal (HireShala).",
        "Fixed security issues including file upload magic-byte checks, Google OAuth validation, RBAC privilege checks, BOLA protection, XSS sanitization, and OTP-first signup.",
        "Built Recruiter and Managed HR features such as inline applicant views, filter tabs, confirmation modals, and a dedicated login route.",
        "Worked on Career Support and Launchpad flows: sequential ticket IDs, Razorpay fee-locking and T&C checks, pincode lookup APIs, and student notifications.",
        "Fixed mobile opportunities list and filter views (clearing stale details on empty results), and improved manager creation reliability in MongoDB.",
        "Improved frontend speed and code quality by converting 17 heavy images to WebP, removing duplicate code, and fixing 149 ESLint errors and Vitest tests for SonarCloud CI."
      ],
      technologies: ["Node.js", "Express", "React", "Vite", "Tailwind CSS", "MongoDB", "Redis", "Vitest", "SonarCloud"],
      type: "Experience"
    },
    {
      id: "exp-mobiloitte",
      role: "Intern Software Engineer (AI-Ready Full-Stack)",
      organization: "Mobiloitte Technologies India Pvt. Ltd.",
      period: "Jun 2026 — Oct 2026",
      location: "India",
      description: [
        "Built and integrated 5+ REST APIs for the Leave Application module of an existing HRMS, including role-based access control (RBAC) and backend security checks.",
        "Centralized 20+ APIs into a shared Axios layer with reusable service functions and common config, making frontend API calls cleaner and easier to maintain.",
        "Improved data fetch speed from 10s to 3s (70% faster) by optimizing API flows and cutting down unnecessary database queries.",
        "Learned vibe coding essentials and token optimization techniques to write better prompts.",
        "Built a chatbot during training using WebSockets, starting with a fast-path flow (handling greetings and gibberish) and then adding a RAG-based module with LLMs, chunking, embeddings, vector databases, and orchestration.",
        "Built a Flutter app as an assigned task and worked across Next.js, TypeScript, Node.js, MongoDB, PostgreSQL, and basics of Go.",
        "Tested 4+ web applications end-to-end, reported critical bugs, and helped resolve them before release."
      ],
      technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL", "RAG", "LLM", "Embeddings", "Vector DB", "Chunking", "WebSockets", "RBAC", "Go (Basics)", "Flutter", "Axios"],
      type: "Experience"
    },
    {
      id: "edu-1",
      role: "B.Tech in Computer Science and Engineering",
      organization: "KCC Institute of Technology and Management",
      period: "Aug 2022 — May 2026",
      location: "India",
      description: [
        "CGPA 7.89 / 10.0 (DIV I)"
      ],
      type: "Education"
    }
  ] as ExperienceItem[]
};
