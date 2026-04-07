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
  tryIt: string;
  isFeatured?: boolean;
  isCore?: boolean;
}

export const SKILLS: Skill[] = [
  // AI
  {
    id: "ai-integrations-openai",
    name: "AI (OpenAI)",
    description: "Add GPT-powered chat, summaries, or smart suggestions to your app — no API key needed.",
    tryIt: "\"Add an AI chat assistant that answers questions about my product using OpenAI.\"",
    category: "AI", isFeatured: true, isCore: true,
  },
  {
    id: "ai-integrations-anthropic",
    name: "AI (Anthropic Claude)",
    description: "Tap into Claude for nuanced reasoning, long-context analysis, and safe AI interactions.",
    tryIt: "\"Use Claude to summarize long documents users upload to my app.\"",
    category: "AI", isCore: true,
  },
  {
    id: "ai-integrations-gemini",
    name: "AI (Gemini)",
    description: "Use Google's Gemini models for multimodal AI — images, text, and more.",
    tryIt: "\"Use Gemini to let users ask questions about photos they upload.\"",
    category: "AI", isCore: true,
  },
  {
    id: "ai-integrations-openrouter",
    name: "AI (OpenRouter)",
    description: "Route to dozens of AI models via a single unified interface for cost-efficient AI.",
    tryIt: "\"Use OpenRouter so my app can switch between different AI models depending on cost.\"",
    category: "AI", isCore: true,
  },
  {
    id: "deep-research",
    name: "Deep Research",
    description: "Give your agent the power to do multi-step web research and synthesize findings.",
    tryIt: "\"Research the top 10 competitors in the meal kit delivery space and summarize their pricing.\"",
    category: "AI",
  },
  {
    id: "web-search",
    name: "Web Search",
    description: "Give your agent the ability to search the web and fetch live content from any URL.",
    tryIt: "\"Add a feature that lets users search the web from inside my app and see live results.\"",
    category: "AI", isCore: true,
  },

  // Auth
  {
    id: "clerk-auth",
    name: "Clerk Auth",
    description: "Add beautiful, secure login pages (Google, email, magic link) to your app in minutes.",
    tryIt: "\"Add Clerk login so users can sign in with Google.\"",
    category: "Auth", isFeatured: true, isCore: true,
  },
  {
    id: "replit-auth",
    name: "Replit Auth",
    description: "Let users sign in with their Replit account — instant, zero-config authentication.",
    tryIt: "\"Add Replit Auth so only logged-in Replit users can access my app.\"",
    category: "Auth", isCore: true,
  },

  // Payments
  {
    id: "stripe",
    name: "Stripe Payments",
    description: "Accept credit cards, manage subscriptions, and handle checkouts with Stripe's trusted infrastructure.",
    tryIt: "\"Set up Stripe so users can pay $9/month for a premium subscription.\"",
    category: "Payments", isFeatured: true, isCore: true,
  },
  {
    id: "revenuecat",
    name: "RevenueCat",
    description: "Add in-app purchases and subscriptions to your mobile app with cross-platform revenue management.",
    tryIt: "\"Add a $4.99/month premium tier to my mobile app using RevenueCat.\"",
    category: "Payments", isCore: true,
  },

  // Mobile
  {
    id: "expo",
    name: "Expo (Mobile App)",
    description: "Build a real iOS and Android app — push it to users' phones — using just React and Replit.",
    tryIt: "\"Build this as an Expo mobile app that works on iPhone and Android.\"",
    category: "Mobile", isFeatured: true, isCore: true,
  },
  {
    id: "mobile-ui",
    name: "Mobile UI",
    description: "Polish your Expo app with native-feeling animations, gestures, and responsive layouts.",
    tryIt: "\"Make my Expo app feel more native — smooth animations, swipe gestures, proper spacing.\"",
    category: "Mobile", isCore: true,
  },

  // Design
  {
    id: "react-vite",
    name: "React + Vite Web App",
    description: "The gold standard for building fast, modern web apps with React and instant hot reload.",
    tryIt: "\"Build me a fast React web app with a clean modern design.\"",
    category: "Design", isCore: true,
  },
  {
    id: "slides",
    name: "Slide Decks",
    description: "Create animated, shareable presentations and pitch decks right in your Replit project.",
    tryIt: "\"Create a 10-slide pitch deck for my startup with animations.\"",
    category: "Design", isCore: true,
  },
  {
    id: "mockup-sandbox",
    name: "Mockup Sandbox",
    description: "Design and compare UI variants side-by-side on a canvas before committing to code.",
    tryIt: "\"Show me 3 different designs for my homepage so I can pick the best one.\"",
    category: "Design", isCore: true,
  },
  {
    id: "design",
    name: "Design Subagent",
    description: "Delegate your frontend to a specialized AI designer that makes beautiful UI decisions for you.",
    tryIt: "\"Have the design agent build my entire frontend — I want it to look stunning.\"",
    category: "Design", isCore: true,
  },
  {
    id: "design-exploration",
    name: "Design Exploration",
    description: "Generate multiple distinct design directions for any component or page to compare and choose.",
    tryIt: "\"Generate 4 different design directions for my pricing page so I can choose.\"",
    category: "Design", isCore: true,
  },
  {
    id: "canvas",
    name: "Canvas",
    description: "Use the visual canvas to sketch layouts, embed previews, and design alongside your agent.",
    tryIt: "\"Put my app's dashboard on the canvas so I can see it and annotate changes.\"",
    category: "Design", isCore: true,
  },
  {
    id: "mockup-extract",
    name: "Mockup Extract",
    description: "Pull any live component from your app onto the canvas for redesign or variant exploration.",
    tryIt: "\"Pull my nav bar onto the canvas — I want to redesign it and compare options.\"",
    category: "Design", isCore: true,
  },
  {
    id: "mockup-graduate",
    name: "Mockup Graduate",
    description: "Approve a canvas mockup and automatically integrate it into your main application.",
    tryIt: "\"I like this mockup design — put it into my actual app.\"",
    category: "Design", isCore: true,
  },
  {
    id: "gamestack",
    name: "Game Stack",
    description: "Build 2D/3D browser games with React Three Fiber, physics, controls, and game loops.",
    tryIt: "\"Build me a simple 3D browser game where players collect coins before time runs out.\"",
    category: "Design", isCore: true,
  },
  {
    id: "branding-generator",
    name: "Branding Generator",
    description: "Create brand identities — names, logos, color palettes, and brand guidelines from scratch.",
    tryIt: "\"Create a full brand identity for my productivity app — name, colors, and visual style.\"",
    category: "Design",
  },
  {
    id: "design-thinker",
    name: "Design Thinker",
    description: "Apply design thinking frameworks — user research, ideation, and prototyping guidance.",
    tryIt: "\"Use design thinking to help me figure out what features my users actually need.\"",
    category: "Design",
  },
  {
    id: "recreate-screenshot",
    name: "Recreate Screenshot",
    description: "Turn any screenshot or design mockup into working code automatically.",
    tryIt: "\"Here's a screenshot of a design I like — build it as working React code.\"",
    category: "Design",
  },
  {
    id: "website-cloning",
    name: "Website Cloning",
    description: "Analyze any website and recreate its layout, style, or structure as a starting point.",
    tryIt: "\"Use the layout style of Stripe's homepage as inspiration for my landing page.\"",
    category: "Design",
  },

  // Database
  {
    id: "database",
    name: "PostgreSQL Database",
    description: "Spin up a real PostgreSQL database for your project — backed up, managed, and production-ready.",
    tryIt: "\"Add a database so my app can save user data and retrieve it later.\"",
    category: "Database", isCore: true,
  },
  {
    id: "object-storage",
    name: "Object Storage",
    description: "Store images, videos, and files — think of it as your project's own private cloud drive.",
    tryIt: "\"Let users upload profile photos and store them so they appear every time they log in.\"",
    category: "Database", isCore: true,
  },

  // DevTools
  {
    id: "workflows",
    name: "Workflows",
    description: "Configure services that run your app automatically — dev server, background jobs, and more.",
    tryIt: "\"Set up a workflow so my app starts automatically whenever I open the project.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "validation",
    name: "Validation",
    description: "Set up automated checks that run like CI — catch bugs before they reach users.",
    tryIt: "\"Set up automated checks so I know immediately if something breaks in my app.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "testing",
    name: "Automated Testing",
    description: "Run real Playwright browser tests against your app to verify features actually work.",
    tryIt: "\"Test that users can sign up, log in, and save a record — all automatically.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "diagnostics",
    name: "Diagnostics",
    description: "Surface TypeScript errors, check app health, and roll back to earlier checkpoints if needed.",
    tryIt: "\"Something broke — check for errors and roll back to yesterday's working version.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "code-review",
    name: "Code Review",
    description: "Spawn a specialized AI architect to review your codebase and flag issues before you ship.",
    tryIt: "\"Review my codebase before I publish — flag anything that could cause problems.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "replit-docs",
    name: "Replit Docs",
    description: "Search Replit's documentation for platform features, pricing, deployments, and capabilities.",
    tryIt: "\"Look up how Replit deployments work and set mine up correctly.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "external-apis",
    name: "External APIs",
    description: "Call any third-party API with Replit-managed billing — no credit cards or API keys to juggle.",
    tryIt: "\"Connect my app to the OpenWeather API so users can see current conditions.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "integrations",
    name: "Integrations",
    description: "Connect your app to Stripe, GitHub, Notion, Linear, HubSpot, and dozens more with zero config.",
    tryIt: "\"Connect my app to Notion so it can read and write my workspace pages.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "package-management",
    name: "Package Management",
    description: "Install Node, Python, and system packages — your agent knows how to manage dependencies.",
    tryIt: "\"Install the packages I need to add PDF generation to my app.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "pnpm-workspace",
    name: "Monorepo Workspace",
    description: "Manage complex multi-package projects with pnpm workspaces — TypeScript, shared libs, and more.",
    tryIt: "\"Set up my project so the web app and mobile app share the same code and types.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "repl-setup",
    name: "Repl Setup",
    description: "Configure host settings, CORS, and framework-specific gotchas so your app previews correctly.",
    tryIt: "\"My app preview isn't loading — fix the host and CORS settings so it works.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "artifacts",
    name: "Artifacts",
    description: "Create and configure the apps, slides, videos, and other outputs your agent builds for you.",
    tryIt: "\"Set up a new web app artifact at a custom URL path in my project.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "delegation",
    name: "Delegation",
    description: "Spawn specialized subagents to run complex tasks in the background while you work on other things.",
    tryIt: "\"Run the database migration in the background while the design agent builds the frontend.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "query-integration-data",
    name: "Query Integration Data",
    description: "Read and write data to any connected integration — Linear, GitHub, HubSpot, Slack, and more.",
    tryIt: "\"Show me all open Linear issues assigned to me and mark the completed ones as done.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "post-merge-setup",
    name: "Post-Merge Setup",
    description: "Configure automated scripts that run after task merges to keep your environment fresh.",
    tryIt: "\"Set up a post-merge script that runs database migrations automatically after every merge.\"",
    category: "DevTools", isCore: true,
  },
  {
    id: "github-solution-finder",
    name: "GitHub Solution Finder",
    description: "Search GitHub for libraries, examples, and solutions to specific coding problems.",
    tryIt: "\"Find a good open-source React drag-and-drop library on GitHub for my kanban board.\"",
    category: "DevTools",
  },

  // Media
  {
    id: "media-generation",
    name: "Media Generation",
    description: "Generate AI images, AI videos, and search stock photos — all from inside your project.",
    tryIt: "\"Generate hero images for each page of my app using AI — make them look professional.\"",
    category: "Media", isFeatured: true, isCore: true,
  },
  {
    id: "video-js",
    name: "Animated Video",
    description: "Make agency-quality motion graphics and explainer videos with code — no video editor needed.",
    tryIt: "\"Create a 60-second animated explainer video for my product launch.\"",
    category: "Media", isCore: true,
  },
  {
    id: "ad-creative",
    name: "Ad Creative",
    description: "Generate compelling ad copy, visuals, and campaigns for any product or brand.",
    tryIt: "\"Create 5 Facebook ad variations for my app — different hooks, same offer.\"",
    category: "Media",
  },
  {
    id: "photo-editor",
    name: "Photo Editor",
    description: "Apply AI-powered edits, filters, and transformations to images programmatically.",
    tryIt: "\"Resize, crop, and optimize all product images in my app to load faster.\"",
    category: "Media",
  },
  {
    id: "podcast-generator",
    name: "Podcast Generator",
    description: "Create podcast scripts, episode outlines, and show notes from any topic or source.",
    tryIt: "\"Write a 20-minute podcast script about the future of remote work, with an intro and 3 segments.\"",
    category: "Media",
  },
  {
    id: "storyboard",
    name: "Storyboard",
    description: "Create visual storyboards for videos, presentations, and creative projects.",
    tryIt: "\"Create a storyboard for a 30-second product demo video showing the key user flow.\"",
    category: "Media",
  },

  // Publishing
  {
    id: "deployment",
    name: "Deployment",
    description: "Publish your app to the internet with one click — HTTPS, custom domains, and auto-scaling.",
    tryIt: "\"Publish my app so anyone can access it at a real URL.\"",
    category: "Publishing", isCore: true,
  },
  {
    id: "programmatic-seo",
    name: "Programmatic SEO",
    description: "Generate hundreds of SEO-optimized pages from structured data to capture long-tail traffic.",
    tryIt: "\"Generate a landing page for every city in the US — each one SEO-optimized for local search.\"",
    category: "Publishing",
  },
  {
    id: "repl-seo",
    name: "SEO Optimizer",
    description: "Audit your app's SEO, fix meta tags, and optimize for search engine visibility.",
    tryIt: "\"Audit my site's SEO and fix everything that would hurt my Google ranking.\"",
    category: "Publishing",
  },
  {
    id: "seo-auditor",
    name: "SEO Auditor",
    description: "Comprehensive SEO audit — on-page, technical, and content analysis with actionable fixes.",
    tryIt: "\"Run a full SEO audit on my site and give me a prioritized list of what to fix first.\"",
    category: "Publishing",
  },

  // Security
  {
    id: "security-scan",
    name: "Security Scan",
    description: "Run automated dependency audits and code scans to catch vulnerabilities before you ship.",
    tryIt: "\"Scan my project for security vulnerabilities and fix any critical ones before I publish.\"",
    category: "Security", isCore: true,
  },
  {
    id: "threat-modeling",
    name: "Threat Modeling",
    description: "Systematically analyze your app for security risks and get a prioritized threat report.",
    tryIt: "\"Analyze my app for security threats and show me what I should protect first.\"",
    category: "Security", isCore: true,
  },
  {
    id: "environment-secrets",
    name: "Environment Secrets",
    description: "Safely manage API keys, tokens, and environment variables — never hardcode credentials.",
    tryIt: "\"Move all my API keys out of the code and into environment variables where they're safe.\"",
    category: "Security", isCore: true,
  },

  // Data
  {
    id: "data-visualization",
    name: "Data Visualization",
    description: "Build beautiful dashboards and charts powered by real data — no D3 expertise needed.",
    tryIt: "\"Build a dashboard showing my sales by month, top customers, and revenue trend.\"",
    category: "Data", isCore: true,
  },
  {
    id: "streamlit",
    name: "Streamlit",
    description: "Build interactive data apps and ML demos in pure Python — no frontend skills required.",
    tryIt: "\"Build a Streamlit app where I can upload a CSV and instantly see charts of the data.\"",
    category: "Data", isCore: true,
  },
  {
    id: "excel-generator",
    name: "Excel Generator",
    description: "Create complex spreadsheets, formulas, and reports programmatically from your data.",
    tryIt: "\"Generate an Excel report of all orders this month with totals, averages, and color-coded status.\"",
    category: "Data",
  },
  {
    id: "real-estate-analyzer",
    name: "Real Estate Analyzer",
    description: "Analyze property listings, calculate ROI, and compare investment opportunities.",
    tryIt: "\"Analyze these 5 properties and tell me which has the best ROI for a rental investment.\"",
    category: "Data",
  },
  {
    id: "stock-analyzer",
    name: "Stock Analyzer",
    description: "Analyze stock data, generate charts, and build investment research tools.",
    tryIt: "\"Build a stock screener that finds companies with strong earnings growth and low P/E ratios.\"",
    category: "Data",
  },

  // Productivity
  {
    id: "agent-inbox",
    name: "Agent Inbox",
    description: "Manage user feedback, bug reports, and feature requests — all surfaced to your agent.",
    tryIt: "\"Check my inbox for new user feedback and prioritize the most common requests.\"",
    category: "Productivity", isCore: true,
  },
  {
    id: "skill-authoring",
    name: "Skill Authoring",
    description: "Create your own custom skills — teach your agent specialized knowledge for any domain.",
    tryIt: "\"Create a custom Skill called GOODMORNING that runs security and setup checks on every new project.\"",
    category: "Productivity", isCore: true,
  },
  {
    id: "project-tasks",
    name: "Project Tasks",
    description: "Break big projects into visible milestones and track progress across sessions.",
    tryIt: "\"Break my app into tasks and track which ones are done, in progress, or not started.\"",
    category: "Productivity", isCore: true,
  },
  {
    id: "ai-recruiter",
    name: "AI Recruiter",
    description: "Automate job description writing, candidate screening, and recruiter outreach.",
    tryIt: "\"Write a compelling job description for a senior product designer at my startup.\"",
    category: "Productivity",
  },
  {
    id: "ai-sdr",
    name: "AI Sales Rep",
    description: "Build AI-powered sales development workflows — prospecting, outreach, follow-up.",
    tryIt: "\"Write 10 personalized cold outreach emails for SaaS founders who might need my tool.\"",
    category: "Productivity",
  },
  {
    id: "ai-secretary",
    name: "AI Secretary",
    description: "Manage calendars, emails, meeting notes, and tasks with an AI executive assistant.",
    tryIt: "\"Summarize my last 5 meetings and create action items for each one.\"",
    category: "Productivity",
  },
  {
    id: "competitive-analysis",
    name: "Competitive Analysis",
    description: "Research competitors and generate structured comparison reports for any market.",
    tryIt: "\"Analyze my top 5 competitors and show me their pricing, strengths, and weaknesses.\"",
    category: "Productivity",
  },
  {
    id: "content-machine",
    name: "Content Machine",
    description: "Automate blog posts, social captions, newsletters, and content calendars at scale.",
    tryIt: "\"Create a month of LinkedIn content for my SaaS product — 20 posts, mix of tips and stories.\"",
    category: "Productivity",
  },
  {
    id: "file-converter",
    name: "File Converter",
    description: "Convert between document formats — PDF, DOCX, CSV, JSON, and more — with code.",
    tryIt: "\"Convert all these Word documents into PDFs and combine them into one file.\"",
    category: "Productivity",
  },
  {
    id: "flashcard-generator",
    name: "Flashcard Generator",
    description: "Turn any content — textbooks, notes, articles — into study-ready flashcard decks.",
    tryIt: "\"Turn this chapter on macroeconomics into 50 flashcards I can study from.\"",
    category: "Productivity",
  },
  {
    id: "insurance-optimizer",
    name: "Insurance Optimizer",
    description: "Analyze insurance policies and surface better options or coverage gaps.",
    tryIt: "\"Review my current business insurance policy and tell me what coverage I'm missing.\"",
    category: "Productivity",
  },
  {
    id: "interview-prep",
    name: "Interview Prep",
    description: "Generate personalized interview questions, answers, and coaching for any job role.",
    tryIt: "\"Prepare me for a product manager interview at a Series B startup — 20 questions and model answers.\"",
    category: "Productivity",
  },
  {
    id: "invoice-generator",
    name: "Invoice Generator",
    description: "Create professional invoices, quotes, and billing documents with automated calculations.",
    tryIt: "\"Generate a professional invoice for 40 hours of design work at $150/hr, due in 30 days.\"",
    category: "Productivity",
  },
  {
    id: "legal-contract",
    name: "Legal Contract",
    description: "Draft contracts, NDAs, and legal agreements — AI-generated with clause explanations.",
    tryIt: "\"Draft an NDA for a contractor I'm about to hire — plain language, nothing overly complicated.\"",
    category: "Productivity",
  },
  {
    id: "meal-planner",
    name: "Meal Planner",
    description: "Create personalized weekly meal plans with recipes, nutrition info, and shopping lists.",
    tryIt: "\"Create a week of high-protein meals under 500 calories each, with a grocery list.\"",
    category: "Productivity",
  },
  {
    id: "personal-shopper",
    name: "Personal Shopper",
    description: "Search products, compare prices, and build curated shopping lists for any occasion.",
    tryIt: "\"Find the best standing desk under $600 with good reviews and same-week delivery.\"",
    category: "Productivity",
  },
  {
    id: "product-manager",
    name: "Product Manager",
    description: "Write PRDs, user stories, roadmaps, and sprint plans — your AI product co-pilot.",
    tryIt: "\"Write a full PRD for a user onboarding flow — goals, user stories, and success metrics.\"",
    category: "Productivity",
  },
  {
    id: "recipe-creator",
    name: "Recipe Creator",
    description: "Generate custom recipes based on ingredients, dietary needs, and cooking styles.",
    tryIt: "\"I have chicken, lemon, and capers — give me 3 restaurant-quality recipes I can make tonight.\"",
    category: "Productivity",
  },
  {
    id: "resume-maker",
    name: "Resume Maker",
    description: "Create polished, ATS-friendly resumes and cover letters tailored to specific job listings.",
    tryIt: "\"Rewrite my resume to match this job description and make it ATS-friendly.\"",
    category: "Productivity",
  },
  {
    id: "supplier-research",
    name: "Supplier Research",
    description: "Find and evaluate suppliers, manufacturers, and vendors for any product category.",
    tryIt: "\"Find 5 reliable suppliers for custom-printed tote bags with MOQ under 100 units.\"",
    category: "Productivity",
  },
  {
    id: "tax-reviewer",
    name: "Tax Reviewer",
    description: "Review tax situations, identify deductions, and structure tax optimization strategies.",
    tryIt: "\"I'm a freelancer — review my situation and list every deduction I might be missing.\"",
    category: "Productivity",
  },
  {
    id: "travel-assistant",
    name: "Travel Assistant",
    description: "Plan trips with personalized itineraries, accommodation suggestions, and local tips.",
    tryIt: "\"Plan a 5-day trip to Tokyo in April — boutique hotels, food-focused, mix of old and new.\"",
    category: "Productivity",
  },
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
