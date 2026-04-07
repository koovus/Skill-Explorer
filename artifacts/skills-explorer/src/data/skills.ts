export type SkillCategory =
  | "AI"
  | "Auth"
  | "Payments"
  | "Mobile"
  | "Design"
  | "Database"
  | "Productivity"
  | "DevTools"
  | "Media"
  | "Publishing"
  | "Security"
  | "Data";

export interface Skill {
  id: string;
  name: string;
  description: string;
  category: SkillCategory;
  isFeatured?: boolean;
  isCore?: boolean;
}

export const SKILLS: Skill[] = [
  // AI
  { id: "ai-integrations-openai", name: "AI (OpenAI)", description: "Add GPT-powered chat, summaries, or smart suggestions to your app — no API key needed.", category: "AI", isFeatured: true, isCore: true },
  { id: "ai-integrations-anthropic", name: "AI (Anthropic Claude)", description: "Tap into Claude for nuanced reasoning, long-context analysis, and safe AI interactions.", category: "AI", isCore: true },
  { id: "ai-integrations-gemini", name: "AI (Gemini)", description: "Use Google's Gemini models for multimodal AI — images, text, and more.", category: "AI", isCore: true },
  { id: "ai-integrations-openrouter", name: "AI (OpenRouter)", description: "Route to dozens of AI models via a single unified interface for cost-efficient AI.", category: "AI", isCore: true },
  { id: "deep-research", name: "Deep Research", description: "Give your agent the power to do multi-step web research and synthesize findings.", category: "AI" },
  { id: "replit-docs", name: "Replit Docs", description: "Search Replit's documentation for platform features, pricing, deployments, and capabilities.", category: "DevTools", isCore: true },

  // Auth
  { id: "clerk-auth", name: "Clerk Auth", description: "Add beautiful, secure login pages (Google, email, magic link) to your app in minutes.", category: "Auth", isFeatured: true, isCore: true },
  { id: "replit-auth", name: "Replit Auth", description: "Let users sign in with their Replit account — instant, zero-config authentication.", category: "Auth", isCore: true },

  // Payments
  { id: "stripe", name: "Stripe Payments", description: "Accept credit cards, manage subscriptions, and handle checkouts with Stripe's trusted infrastructure.", category: "Payments", isFeatured: true, isCore: true },
  { id: "revenuecat", name: "RevenueCat", description: "Add in-app purchases and subscriptions to your mobile app with cross-platform revenue management.", category: "Payments", isCore: true },

  // Mobile
  { id: "expo", name: "Expo (Mobile App)", description: "Build a real iOS and Android app — push it to users' phones — using just React and Replit.", category: "Mobile", isFeatured: true, isCore: true },
  { id: "mobile-ui", name: "Mobile UI", description: "Polish your Expo app with native-feeling animations, gestures, and responsive layouts.", category: "Mobile", isCore: true },

  // Design
  { id: "react-vite", name: "React + Vite Web App", description: "The gold standard for building fast, modern web apps with React and instant hot reload.", category: "Design", isCore: true },
  { id: "slides", name: "Slide Decks", description: "Create animated, shareable presentations and pitch decks right in your Replit project.", category: "Design", isCore: true },
  { id: "video-js", name: "Animated Video", description: "Make agency-quality motion graphics and explainer videos with code — no video editor needed.", category: "Media", isCore: true },
  { id: "mockup-sandbox", name: "Mockup Sandbox", description: "Design and compare UI variants side-by-side on a canvas before committing to code.", category: "Design", isCore: true },
  { id: "design", name: "Design Subagent", description: "Delegate your frontend to a specialized AI designer that makes beautiful UI decisions for you.", category: "Design", isCore: true },
  { id: "design-exploration", name: "Design Exploration", description: "Generate multiple distinct design directions for any component or page to compare and choose.", category: "Design", isCore: true },

  // Database
  { id: "database", name: "PostgreSQL Database", description: "Spin up a real PostgreSQL database for your project — backed up, managed, and production-ready.", category: "Database", isCore: true },
  { id: "object-storage", name: "Object Storage", description: "Store images, videos, and files — think of it as your project's own private cloud drive.", category: "Database", isCore: true },

  // DevTools
  { id: "workflows", name: "Workflows", description: "Configure services that run your app automatically — dev server, background jobs, and more.", category: "DevTools", isCore: true },
  { id: "validation", name: "Validation", description: "Set up automated checks that run like CI — catch bugs before they reach users.", category: "DevTools", isCore: true },
  { id: "testing", name: "Automated Testing", description: "Run real Playwright browser tests against your app to verify features actually work.", category: "DevTools", isCore: true },
  { id: "diagnostics", name: "Diagnostics", description: "Surface TypeScript errors, check app health, and roll back to earlier checkpoints if needed.", category: "DevTools", isCore: true },
  { id: "code-review", name: "Code Review", description: "Spawn a specialized AI architect to review your codebase and flag issues before you ship.", category: "DevTools", isCore: true },

  // Productivity
  { id: "agent-inbox", name: "Agent Inbox", description: "Manage user feedback, bug reports, and feature requests — all surfaced to your agent.", category: "Productivity", isCore: true },
  { id: "skill-authoring", name: "Skill Authoring", description: "Create your own custom skills — teach your agent specialized knowledge for any domain.", category: "Productivity", isCore: true },
  { id: "project-tasks", name: "Project Tasks", description: "Break big projects into visible milestones and track progress across sessions.", category: "Productivity", isCore: true },

  // Publishing
  { id: "deployment", name: "Deployment", description: "Publish your app to the internet with one click — HTTPS, custom domains, and auto-scaling.", category: "Publishing", isCore: true },
  { id: "artifacts", name: "Artifacts", description: "Create and configure the apps, slides, videos, and other outputs your agent builds for you.", category: "DevTools", isCore: true },
  { id: "canvas", name: "Canvas", description: "Use the visual canvas to sketch layouts, embed previews, and design alongside your agent.", category: "Design", isCore: true },

  // Security
  { id: "security-scan", name: "Security Scan", description: "Run automated dependency audits and code scans to catch vulnerabilities before you ship.", category: "Security", isCore: true },
  { id: "threat-modeling", name: "Threat Modeling", description: "Systematically analyze your app for security risks and get a prioritized threat report.", category: "Security", isCore: true },
  { id: "environment-secrets", name: "Environment Secrets", description: "Safely manage API keys, tokens, and environment variables — never hardcode credentials.", category: "Security", isCore: true },

  // Media / Data
  { id: "media-generation", name: "Media Generation", description: "Generate AI images, AI videos, and search stock photos — all from inside your project.", category: "Media", isFeatured: true, isCore: true },
  { id: "data-visualization", name: "Data Visualization", description: "Build beautiful dashboards and charts powered by real data — no D3 expertise needed.", category: "Data", isCore: true },
  { id: "external-apis", name: "External APIs", description: "Call any third-party API with Replit-managed billing — no credit cards or API keys to juggle.", category: "DevTools", isCore: true },
  { id: "integrations", name: "Integrations", description: "Connect your app to Stripe, GitHub, Notion, Linear, HubSpot, and dozens more with zero config.", category: "DevTools", isCore: true },
  { id: "web-search", name: "Web Search", description: "Give your agent the ability to search the web and fetch live content from any URL.", category: "AI", isCore: true },
  { id: "streamlit", name: "Streamlit", description: "Build interactive data apps and ML demos in pure Python — no frontend skills required.", category: "Data", isCore: true },

  // Package / Environment
  { id: "package-management", name: "Package Management", description: "Install Node, Python, and system packages — your agent knows how to manage dependencies.", category: "DevTools", isCore: true },
  { id: "pnpm-workspace", name: "Monorepo Workspace", description: "Manage complex multi-package projects with pnpm workspaces — TypeScript, shared libs, and more.", category: "DevTools", isCore: true },
  { id: "repl-setup", name: "Repl Setup", description: "Configure host settings, CORS, and framework-specific gotchas so your app previews correctly.", category: "DevTools", isCore: true },

  // Secondary skills
  { id: "ad-creative", name: "Ad Creative", description: "Generate compelling ad copy, visuals, and campaigns for any product or brand.", category: "Media" },
  { id: "ai-recruiter", name: "AI Recruiter", description: "Automate job description writing, candidate screening, and recruiter outreach.", category: "Productivity" },
  { id: "ai-sdr", name: "AI Sales Rep", description: "Build AI-powered sales development workflows — prospecting, outreach, follow-up.", category: "Productivity" },
  { id: "ai-secretary", name: "AI Secretary", description: "Manage calendars, emails, meeting notes, and tasks with an AI executive assistant.", category: "Productivity" },
  { id: "branding-generator", name: "Branding Generator", description: "Create brand identities — names, logos, color palettes, and brand guidelines from scratch.", category: "Design" },
  { id: "competitive-analysis", name: "Competitive Analysis", description: "Research competitors and generate structured comparison reports for any market.", category: "Productivity" },
  { id: "content-machine", name: "Content Machine", description: "Automate blog posts, social captions, newsletters, and content calendars at scale.", category: "Productivity" },
  { id: "design-thinker", name: "Design Thinker", description: "Apply design thinking frameworks — user research, ideation, and prototyping guidance.", category: "Design" },
  { id: "excel-generator", name: "Excel Generator", description: "Create complex spreadsheets, formulas, and reports programmatically from your data.", category: "Data" },
  { id: "file-converter", name: "File Converter", description: "Convert between document formats — PDF, DOCX, CSV, JSON, and more — with code.", category: "Productivity" },
  { id: "flashcard-generator", name: "Flashcard Generator", description: "Turn any content — textbooks, notes, articles — into study-ready flashcard decks.", category: "Productivity" },
  { id: "github-solution-finder", name: "GitHub Solution Finder", description: "Search GitHub for libraries, examples, and solutions to specific coding problems.", category: "DevTools" },
  { id: "insurance-optimizer", name: "Insurance Optimizer", description: "Analyze insurance policies and surface better options or coverage gaps.", category: "Productivity" },
  { id: "interview-prep", name: "Interview Prep", description: "Generate personalized interview questions, answers, and coaching for any job role.", category: "Productivity" },
  { id: "invoice-generator", name: "Invoice Generator", description: "Create professional invoices, quotes, and billing documents with automated calculations.", category: "Productivity" },
  { id: "legal-contract", name: "Legal Contract", description: "Draft contracts, NDAs, and legal agreements — AI-generated with clause explanations.", category: "Productivity" },
  { id: "meal-planner", name: "Meal Planner", description: "Create personalized weekly meal plans with recipes, nutrition info, and shopping lists.", category: "Productivity" },
  { id: "personal-shopper", name: "Personal Shopper", description: "Search products, compare prices, and build curated shopping lists for any occasion.", category: "Productivity" },
  { id: "photo-editor", name: "Photo Editor", description: "Apply AI-powered edits, filters, and transformations to images programmatically.", category: "Media" },
  { id: "podcast-generator", name: "Podcast Generator", description: "Create podcast scripts, episode outlines, and show notes from any topic or source.", category: "Media" },
  { id: "product-manager", name: "Product Manager", description: "Write PRDs, user stories, roadmaps, and sprint plans — your AI product co-pilot.", category: "Productivity" },
  { id: "programmatic-seo", name: "Programmatic SEO", description: "Generate hundreds of SEO-optimized pages from structured data to capture long-tail traffic.", category: "Publishing" },
  { id: "real-estate-analyzer", name: "Real Estate Analyzer", description: "Analyze property listings, calculate ROI, and compare investment opportunities.", category: "Data" },
  { id: "recipe-creator", name: "Recipe Creator", description: "Generate custom recipes based on ingredients, dietary needs, and cooking styles.", category: "Productivity" },
  { id: "recreate-screenshot", name: "Recreate Screenshot", description: "Turn any screenshot or design mockup into working code automatically.", category: "Design" },
  { id: "repl-seo", name: "SEO Optimizer", description: "Audit your app's SEO, fix meta tags, and optimize for search engine visibility.", category: "Publishing" },
  { id: "resume-maker", name: "Resume Maker", description: "Create polished, ATS-friendly resumes and cover letters tailored to specific job listings.", category: "Productivity" },
  { id: "seo-auditor", name: "SEO Auditor", description: "Comprehensive SEO audit — on-page, technical, and content analysis with actionable fixes.", category: "Publishing" },
  { id: "stock-analyzer", name: "Stock Analyzer", description: "Analyze stock data, generate charts, and build investment research tools.", category: "Data" },
  { id: "storyboard", name: "Storyboard", description: "Create visual storyboards for videos, presentations, and creative projects.", category: "Media" },
  { id: "supplier-research", name: "Supplier Research", description: "Find and evaluate suppliers, manufacturers, and vendors for any product category.", category: "Productivity" },
  { id: "tax-reviewer", name: "Tax Reviewer", description: "Review tax situations, identify deductions, and structure tax optimization strategies.", category: "Productivity" },
  { id: "travel-assistant", name: "Travel Assistant", description: "Plan trips with personalized itineraries, accommodation suggestions, and local tips.", category: "Productivity" },
  { id: "website-cloning", name: "Website Cloning", description: "Analyze any website and recreate its layout, style, or structure as a starting point.", category: "Design" },
  { id: "query-integration-data", name: "Query Integration Data", description: "Read and write data to any connected integration — Linear, GitHub, HubSpot, Slack, and more.", category: "DevTools", isCore: true },
  { id: "post-merge-setup", name: "Post-Merge Setup", description: "Configure automated scripts that run after task merges to keep your environment fresh.", category: "DevTools", isCore: true },
  { id: "mockup-extract", name: "Mockup Extract", description: "Pull any live component from your app onto the canvas for redesign or variant exploration.", category: "Design", isCore: true },
  { id: "mockup-graduate", name: "Mockup Graduate", description: "Approve a canvas mockup and automatically integrate it into your main application.", category: "Design", isCore: true },
  { id: "gamestack", name: "Game Stack", description: "Build 2D/3D browser games with React Three Fiber, physics, controls, and game loops.", category: "Design", isCore: true },
  { id: "delegation", name: "Delegation", description: "Spawn specialized subagents to run complex tasks in the background while you work on other things.", category: "DevTools", isCore: true },
];

export const CATEGORIES: SkillCategory[] = [
  "AI", "Auth", "Payments", "Mobile", "Design", "Database",
  "DevTools", "Media", "Publishing", "Security", "Data", "Productivity"
];

export const CATEGORY_COLORS: Record<SkillCategory, string> = {
  AI: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  Auth: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Payments: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  Mobile: "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300",
  Design: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  Database: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300",
  DevTools: "bg-slate-100 text-slate-700 dark:bg-slate-800/50 dark:text-slate-300",
  Media: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300",
  Publishing: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  Security: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  Data: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
  Productivity: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
};

export const FEATURED_SKILLS = SKILLS.filter(s => s.isFeatured);
