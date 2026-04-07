import { Link } from "wouter";
import { ArrowRight, Sun, Shield, Key, CheckSquare, Database, Rocket, Coffee, ClipboardCheck, Star } from "lucide-react";

const BUNDLE_ITEMS = [
  {
    icon: Shield,
    name: "Security Scan",
    color: "from-red-500 to-rose-600",
    description: "Automatically scan your dependencies for known vulnerabilities before anything goes live.",
    what: "Checks every package your app uses against a database of security holes. If something's risky, it flags it.",
    why: "A shockingly common way apps get hacked is through outdated dependencies. Catch this day one, not after launch.",
  },
  {
    icon: Key,
    name: "Environment Secrets",
    color: "from-amber-500 to-orange-500",
    description: "Make sure every API key, password, and token lives in environment variables — never hardcoded in your code.",
    what: "Reviews how your app handles secrets and sets up a clean, secure pattern for storing and accessing them.",
    why: "If you paste an API key directly in your code and push it to GitHub, you've just given it to the internet. This prevents that.",
  },
  {
    icon: Database,
    name: "Database Health Check",
    color: "from-cyan-500 to-blue-500",
    description: "Verify your database is properly provisioned, connected, and backed up before users depend on it.",
    what: "Checks that your database exists, the connection string is correct, and the schema matches your code.",
    why: "Nothing is worse than realizing your database isn't saving data after users start using your app.",
  },
  {
    icon: CheckSquare,
    name: "Validation Setup",
    color: "from-green-500 to-emerald-500",
    description: "Register automated checks that run like a mini test suite — so you can catch breakage before your users do.",
    what: "Sets up quick health checks and smoke tests for your core features — login works, forms submit, pages load.",
    why: "Every app breaks at some point. Knowing about it before your users do is 100x better.",
  },
  {
    icon: Rocket,
    name: "Deployment Readiness",
    color: "from-purple-500 to-violet-600",
    description: "Make sure your app is ready to publish — environment variables set, build configured, no dev-only shortcuts.",
    what: "Checks that your production config is correct, env vars are set for the production environment, and the build works cleanly.",
    why: "The most common reason apps break after publishing is something that worked in development but wasn't configured for production.",
  },
];

const BEFORE_AFTER = [
  {
    label: "Without GOODMORNING",
    items: [
      "API keys hardcoded in the file",
      "No tests — \"I'll add those later\"",
      "Database connection assumed to work",
      "Deployment breaks on first publish",
      "Vulnerability in a package, discovered months later",
    ],
    bad: true,
  },
  {
    label: "With GOODMORNING",
    items: [
      "All secrets safely in environment variables",
      "Basic smoke tests running automatically",
      "Database verified and ready from day one",
      "App deploys cleanly on first try",
      "Security scan passed before any code ships",
    ],
    bad: false,
  },
];

const USAGE_STEPS = [
  {
    number: "01",
    title: "Start a new project",
    text: 'Open Replit and say: "Let\'s start a new project — run the GOODMORNING Skill first."',
  },
  {
    number: "02",
    title: "Agent runs the checklist",
    text: "Your agent goes through each component: secrets, security, database, validation, and deployment config.",
  },
  {
    number: "03",
    title: "Gaps get fixed automatically",
    text: "Any issues found — like a missing env variable or an insecure pattern — get fixed right then.",
  },
  {
    number: "04",
    title: "Build with confidence",
    text: "Now you build your actual features knowing the foundation is solid. No nasty surprises later.",
  },
];

export function GoodMorning() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-secondary relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,146,60,0.20),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(251,191,36,0.10),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
              <Sun className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-primary/80 text-sm font-semibold uppercase tracking-widest">A new concept Skill</div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-none">GOODMORNING</h1>
            </div>
          </div>
          <p className="text-xl text-white/75 leading-relaxed max-w-2xl mb-6">
            The Skill you run at the start of every project. It bundles five best-practice checks into one — so your foundation is solid before you build a single feature.
          </p>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <Coffee className="w-4 h-4" />
            <span>Designed for vibecoders who want to ship without the headaches</span>
          </div>
        </div>
      </div>

      {/* The problem */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-card-border rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Here's the thing about most Replit projects...</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              When you're excited about a new idea, you start building. The feature works, users love it, and then two weeks later you discover:
            </p>
            <ul className="space-y-2 mb-6">
              {[
                "Your API key was in the code and got scraped",
                "Your database wasn't actually saving anything",
                "The app breaks completely when you try to publish it",
                "A package you used had a security vulnerability",
              ].map(item => (
                <li key={item} className="flex items-start gap-2 text-muted-foreground">
                  <span className="text-red-500 flex-shrink-0 mt-0.5">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-foreground font-medium">
              None of these are hard to prevent. They just get skipped in the excitement of building. GOODMORNING is the "do this first, every time" checklist that solves that.
            </p>
          </div>
        </div>
      </section>

      {/* What's in it */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-3">What GOODMORNING bundles</h2>
          <p className="text-muted-foreground mb-10">Five skills combined into one — run once, cover everything.</p>
          <div className="space-y-5">
            {BUNDLE_ITEMS.map((item, i) => (
              <div key={item.name} className="bg-card border border-card-border rounded-2xl overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className={`bg-gradient-to-br ${item.color} p-6 md:w-52 flex-shrink-0 flex flex-col items-center justify-center text-center md:rounded-none`}>
                    <item.icon className="w-9 h-9 text-white mb-3" />
                    <div className="text-white font-bold leading-tight">{item.name}</div>
                    <div className="text-white/60 text-xs mt-1">Step {i + 1} of 5</div>
                  </div>
                  <div className="p-6 flex-1">
                    <p className="font-semibold text-foreground mb-3 text-lg">{item.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">What it does</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.what}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Why it matters</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.why}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">The difference it makes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BEFORE_AFTER.map(col => (
              <div
                key={col.label}
                className={`rounded-2xl p-7 border ${
                  col.bad
                    ? "bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800/30"
                    : "bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800/30"
                }`}
              >
                <h3 className={`font-bold text-lg mb-5 ${col.bad ? "text-red-700 dark:text-red-400" : "text-green-700 dark:text-green-400"}`}>
                  {col.label}
                </h3>
                <ul className="space-y-3">
                  {col.items.map(item => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className={`flex-shrink-0 mt-0.5 font-bold ${col.bad ? "text-red-500" : "text-green-500"}`}>
                        {col.bad ? "✗" : "✓"}
                      </span>
                      <span className={`text-sm ${col.bad ? "text-red-900 dark:text-red-300" : "text-green-900 dark:text-green-300"}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to use it */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-10">How to use GOODMORNING</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {USAGE_STEPS.map(step => (
              <div key={step.number} className="bg-card border border-card-border rounded-xl p-6">
                <div className="text-4xl font-extrabold text-muted-foreground/20 mb-3">{step.number}</div>
                <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>

          {/* The phrase */}
          <div className="mt-10 bg-secondary rounded-2xl p-8 text-center">
            <p className="text-white/50 text-sm font-medium uppercase tracking-widest mb-4">The phrase to remember</p>
            <p className="text-2xl md:text-3xl font-extrabold text-white mb-2">
              "Run the GOODMORNING Skill before we start building."
            </p>
            <p className="text-white/60 mt-3">
              That's it. Say this to your Replit agent at the start of every project. Your future self will thank you.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Star className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">The GOODMORNING philosophy</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The best coders in the world don't think about security, secrets, and deployment readiness as separate things they have to remember. These habits are just baked into how they start every project. GOODMORNING does the same thing for vibecoders — it turns expert habits into a single, repeatable action.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You don't need to understand every detail of what GOODMORNING does. That's the point. You say the phrase, your agent handles it, and you get to focus on the part that actually excites you: building the thing.
              </p>
              <p className="text-foreground font-medium">
                Think of GOODMORNING like a pre-flight checklist for pilots. They don't skip it, even on flights they've done a thousand times. Neither should you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to create it */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-card-border rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <ClipboardCheck className="w-7 h-7 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">Want to make GOODMORNING real in your project?</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  GOODMORNING is a concept Skill — it's not pre-installed, but you can create it yourself using Replit's Skill Authoring capability. Tell your agent:
                </p>
                <div className="bg-secondary rounded-xl p-4 mb-4">
                  <p className="text-white font-mono text-sm">
                    "Create a custom Skill called GOODMORNING that runs security scan, environment secrets setup, database health check, validation setup, and deployment readiness check at the start of every new project."
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your agent will use the Skill Authoring Skill to create GOODMORNING and save it for all your future projects. It becomes your own personal project ritual.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Start every project the right way</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Browse the full Skills Directory to see everything you can build, or learn how to put Skills to work.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/directory"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
            >
              Browse All Skills
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/how-to"
              className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-7 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              How to Use Skills
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
