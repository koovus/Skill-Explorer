import { Link } from "wouter";
import { ArrowRight, MessageSquare, Sparkles, Zap, CheckCircle, LightbulbIcon, AlertCircle } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Just describe what you want",
    body: "Open your Replit project and talk to your agent like you'd talk to a really smart developer friend. No jargon needed. \"I want users to be able to log in\" is a perfect starting point.",
    tip: "The more specific you are, the better. \"Add Google login using Clerk\" is better than \"add login.\"",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Your agent reads the right Skill",
    body: "Behind the scenes, your Replit agent automatically picks up the right Skill for your request. The Skill contains all the expert instructions for implementing that feature correctly — so the agent doesn't have to guess.",
    tip: "You don't have to choose the Skill yourself. The agent figures it out. But knowing Skills exist helps you ask better questions.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "The feature gets built",
    body: "Your agent follows the Skill's step-by-step instructions and builds the feature into your project. It installs packages, writes code, configures services, and wires everything together — all automatically.",
    tip: "Some Skills (like Stripe or Clerk) may ask you to authorize your account. That's normal — it's for security.",
    icon: Zap,
  },
  {
    number: "04",
    title: "Test it, then move on",
    body: "Once the agent is done, check the preview pane. If everything looks right, keep building. If something seems off, just describe what's wrong and the agent will fix it.",
    tip: "Try saying \"test that the login works\" and the agent will run automated checks for you.",
    icon: CheckCircle,
  },
];

const POWER_TIPS = [
  {
    icon: "🎯",
    title: "You can stack Skills",
    body: "Nothing stops you from using multiple Skills together. Add Clerk Auth, then Stripe payments, then AI — your app gets more powerful with every request.",
  },
  {
    icon: "🔍",
    title: "You can ask what Skills are available",
    body: 'Just tell your agent: "What Skills do you have for building mobile apps?" and it will tell you what\'s available for your use case.',
  },
  {
    icon: "📋",
    title: "Reference Skills by name",
    body: 'Once you know a Skill exists, you can name it directly: "Use the Stripe Skill to add subscriptions" — this helps the agent pick up exactly the right instructions.',
  },
  {
    icon: "🚀",
    title: "Skills work on any project",
    body: "Whether you have a brand-new idea or an existing app you want to improve, Skills work the same way. Just start talking.",
  },
];

const FAQ = [
  {
    q: "Do I need to know how to code?",
    a: "Not at all. Skills are designed so that non-technical users can benefit from them just by describing what they want in plain language.",
  },
  {
    q: "Are Skills free?",
    a: "Skills themselves are free — they're just built-in instructions. Some Skills connect to third-party services (like Stripe or Clerk) that have their own pricing, but many of those have free tiers.",
  },
  {
    q: "What if there's no Skill for what I need?",
    a: "You can actually create your own Skill! There's a Skill Authoring skill for exactly that — you teach your agent specialized knowledge and it remembers it for future projects.",
  },
  {
    q: "How do I know which Skill to use?",
    a: "You usually don't have to pick one. Just describe what you want to build and your agent figures out which Skill(s) to apply. Browse the Skills Directory to get ideas for what's possible.",
  },
  {
    q: "Can I use multiple Skills in the same project?",
    a: "Absolutely. Most apps use several Skills together — for example: React + Vite for the frontend, Clerk for auth, Stripe for payments, and OpenAI for smart features.",
  },
];

export function HowTo() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-secondary py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            How to Use Skills in Replit
          </h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            A plain-language guide for vibecoders. No experience required — just an idea and the willingness to describe it.
          </p>
        </div>
      </div>

      {/* Intro callout */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 flex gap-4">
          <LightbulbIcon className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-foreground mb-1">The big idea</p>
            <p className="text-muted-foreground leading-relaxed">
              Skills are like cheat codes for your Replit agent. Without Skills, your agent knows a lot. With Skills, it knows exactly how to build a specific feature correctly — login, payments, AI, mobile apps — with all the right packages, configurations, and best practices baked in.
            </p>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl font-bold text-foreground mb-8">Step-by-step: How it works</h2>
        <div className="space-y-6">
          {STEPS.map((step) => (
            <div key={step.number} className="bg-card border border-card-border rounded-2xl p-7 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-extrabold text-muted-foreground/30">{step.number}</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{step.body}</p>
                  <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-xl p-4">
                    <p className="text-sm text-amber-800 dark:text-amber-300">
                      <span className="font-semibold">Pro tip: </span>
                      {step.tip}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Example conversation */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold text-foreground mb-6">What this looks like in real life</h2>
          <div className="bg-secondary rounded-2xl p-7">
            <p className="text-white/50 text-sm font-medium mb-5 uppercase tracking-wider">Example conversation</p>
            <div className="space-y-4">
              {[
                { role: "You", text: "I want to build a recipe app where users can save their favorite recipes.", side: "right" },
                { role: "Agent", text: "Great idea! I'll build a React + Vite web app for that. Should users be able to log in and save recipes to their own account?", side: "left" },
                { role: "You", text: "Yes! And I want them to log in with Google.", side: "right" },
                { role: "Agent", text: "Perfect — I'll use the Clerk Auth Skill to add Google login, and set up a database to store recipes. Give me a moment...", side: "left" },
                { role: "You", text: "Also can we make this work on phones too?", side: "right" },
                { role: "Agent", text: "Absolutely — I'll use the Expo Skill to build a mobile version for iOS and Android alongside the web app.", side: "left" },
              ].map((msg, i) => (
                <div key={i} className={`flex ${msg.side === "right" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-sm rounded-2xl px-5 py-3.5 ${
                    msg.side === "right"
                      ? "bg-primary text-white rounded-br-sm"
                      : "bg-white/10 text-white/90 rounded-bl-sm"
                  }`}>
                    <p className="text-xs font-semibold mb-1 opacity-70">{msg.role}</p>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-5 border-t border-white/10">
              <p className="text-white/50 text-sm">
                Notice how the user never mentioned "Clerk," "Expo," or any Skill by name — the agent figured it out and applied the right Skills automatically.
              </p>
            </div>
          </div>
        </div>

        {/* Power tips */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold text-foreground mb-6">Power tips for getting more out of Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {POWER_TIPS.map(tip => (
              <div key={tip.title} className="bg-card border border-card-border rounded-xl p-6">
                <div className="text-2xl mb-3">{tip.icon}</div>
                <h3 className="font-bold text-foreground mb-2">{tip.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold text-foreground mb-6">Common questions</h2>
          <div className="space-y-4">
            {FAQ.map(item => (
              <div key={item.q} className="bg-card border border-card-border rounded-xl p-6">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{item.q}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 bg-secondary rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Ready to try it?</h3>
          <p className="text-white/70 mb-7">
            Browse all 80+ Skills to discover what's possible, or jump straight into the GOODMORNING Skill for a complete project starter.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/directory"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              Browse Skills Directory
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/goodmorning"
              className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/15 transition-colors border border-white/20"
            >
              See the GOODMORNING Skill
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
