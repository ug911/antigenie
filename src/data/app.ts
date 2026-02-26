export interface AppTool {
    id: string;
    name: string;
    tagline: string;
    description: string;
    whyItExists: string;
    category: string;
    status: "Live" | "Beta" | "Coming Soon";
    featured?: boolean;
    techStack?: string[];
    url?: string;
}

export const apps: AppTool[] = [
    {
        id: "ai-session-summary",
        name: "AI Session Summary",
        tagline: "Turn sessions into structured learning — automatically.",
        description: "Converts session video, audio, or transcripts into structured outputs like summaries, quizzes, and revision notes. Designed for tutoring platforms to improve retention and automate documentation.",
        whyItExists: "Tutors spend hours re-explaining material that was already covered. This captures what happened in a session and turns it into learning reinforcement materials automatically.",
        category: "EdTech / AI",
        status: "Live",
        featured: true,
        techStack: ["React", "Python", "OpenAI", "Whisper", "FastAPI"],
    },
    {
        id: "ai-proctored-system",
        name: "AI Proctored System",
        tagline: "Real-time AI monitoring for honest exams.",
        description: "A browser-based AI proctoring platform that monitors candidates in real time. Detects suspicious behaviors like looking away, multiple faces, phone usage, or unusual movement during exams and flags potential violations.",
        whyItExists: "Online exams are trivially easy to cheat in without live monitoring. This brings automated, intelligent proctoring to any browser-based assessment — no desktop app required.",
        category: "EdTech / AI",
        status: "Live",
        featured: true,
        techStack: ["React", "TensorFlow.js", "MediaPipe", "WebRTC", "Node.js"],
    },
    {
        id: "coding-labs",
        name: "Coding Labs",
        tagline: "Full coding assessments, entirely in the browser.",
        description: "An in-browser coding assessment platform with built-in IDE support. Supports Python, JavaScript, Ruby, and more — enabling institutions to conduct coding exams and practical evaluations securely online.",
        whyItExists: "Setting up a secure, language-agnostic coding environment for exams is non-trivial. This bundles the IDE, execution sandbox, and assessment layer into one seamless experience.",
        category: "EdTech / Dev Tools",
        status: "Live",
        featured: true,
        techStack: ["React", "Monaco Editor", "Docker", "Node.js", "Judge0"],
    },
    {
        id: "meetingbot",
        name: "MeetingBot",
        tagline: "An AI that actually participates in your meetings.",
        description: "An AI meeting assistant that joins live video calls using LiveKit infrastructure. Automates listening, summarizing, extracting action points, and interacting intelligently during sessions.",
        whyItExists: "Most meeting tools are passive recorders. This one is an active participant — it listens, understands context, and produces actionable outputs in real time.",
        category: "AI / Productivity",
        status: "Beta",
        featured: true,
        techStack: ["Python", "LiveKit", "OpenAI", "WebSockets", "FastAPI"],
    },
    {
        id: "anti-recruiter",
        name: "Anti-Recruiter",
        tagline: "A hiring platform that actually gets out of the way.",
        description: "A complete ATS and job board solution built on top of Zoho Recruit. Allows recruiters to post jobs, manage applications, track candidate pipelines, and streamline hiring workflows within a customized UI layer.",
        whyItExists: "Off-the-shelf ATS tools are bloated and confusing. This strips Zoho Recruit down to what actually matters for modern hiring teams.",
        category: "HR / B2B",
        status: "Live",
        techStack: ["React", "Zoho Recruit API", "Node.js", "TypeScript"],
    },
    {
        id: "ai-website-builder",
        name: "AI Website Builder",
        tagline: "From prompt to live website in minutes.",
        description: "An AI-driven website creation tool that generates complete websites with minimal manual effort. Automates layout generation, content structuring, and design for rapid deployment of landing pages and business websites.",
        whyItExists: "Most AI website builders produce generic, unusable results. This one understands business context and produces structured, deployable sites.",
        category: "AI / Productivity",
        status: "Live",
        techStack: ["React", "OpenAI", "Node.js", "Tailwind CSS"],
    },
    {
        id: "ghl-integration",
        name: "GHL Integration",
        tagline: "Wise and GoHighLevel, working as one.",
        description: "Deep integration between Wise (tutoring/LMS platform) and GoHighLevel (CRM & marketing automation). Enables automated enrollments, payment-triggered access, CRM workflows, and real-time data sync.",
        whyItExists: "Learning platforms and CRMs operate in silos. This bridges Wise and GHL so that marketing actions, payments, and enrollments flow into each other automatically.",
        category: "Integrations",
        status: "Live",
        techStack: ["Node.js", "GoHighLevel API", "Wise API", "Webhooks", "PostgreSQL"],
    },
    {
        id: "pdf-annotator",
        name: "PDF Annotator",
        tagline: "Mark up any PDF, right in the browser.",
        description: "A fully browser-based PDF annotation system. Allows users to highlight, draw, comment, and mark documents without needing external software — ideal for education and collaborative review.",
        whyItExists: "PDF annotation tools require installing native apps or uploading sensitive files to third-party servers. This runs entirely in the browser, privately and instantly.",
        category: "EdTech / Productivity",
        status: "Live",
        techStack: ["React", "PDF.js", "Canvas API", "TypeScript"],
    },
    {
        id: "wise-devapi-ui",
        name: "Wise DevAPI UI",
        tagline: "Trigger and test Wise APIs without touching the backend.",
        description: "A UI for running and managing Wise Dev APIs without manual backend intervention. Helps developers and internal teams trigger, test, and manage API workflows visually.",
        whyItExists: "Testing internal APIs by hand or with raw curl commands is slow and error-prone. This gives the engineering team a visual layer to operate and validate API behavior.",
        category: "Internal / Dev Tools",
        status: "Live",
        techStack: ["React", "TypeScript", "REST APIs", "Shadcn UI"],
    },
    {
        id: "wise-staff-tool",
        name: "Wise Staff Tool",
        tagline: "Internal operations, finally in one place.",
        description: "An internal operational and staffing management tool built to streamline team coordination, staff workflows, and internal process tracking within the Wise ecosystem.",
        whyItExists: "Internal teams at Wise relied on scattered spreadsheets and Slack threads to coordinate. This centralizes staff management, audit trails, and process control.",
        category: "Internal",
        status: "Live",
        techStack: ["React", "Shadcn UI", "Radix UI", "TypeScript", "Tailwind CSS"],
    },
    {
        id: "wise-pricing-calculator",
        name: "Wise Pricing Calculator",
        tagline: "Know your cost before you commit.",
        description: "A static landing page tool that dynamically calculates pricing plans for Wise customers. Helps prospects understand cost structures based on usage, features, and plan types before onboarding.",
        whyItExists: "Pricing pages are static and confusing. Prospects need to see how their actual usage maps to cost before they'll commit. This makes that transparent and instant.",
        category: "Marketing / Utilities",
        status: "Live",
        techStack: ["React", "TypeScript", "Tailwind CSS"],
        url: "https://wiseapp-pricing-calculator.vercel.app/",
    },
];

export const categories = [...new Set(apps.map((a) => a.category))];
export const statuses: AppTool["status"][] = ["Live", "Beta", "Coming Soon"];
