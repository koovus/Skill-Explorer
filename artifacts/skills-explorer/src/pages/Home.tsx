import { Link } from "wouter";
import { ArrowRight, Zap, BookOpen, Sparkles, Shield, Smartphone, CreditCard, Brain, Image, ChevronDown } from "lucide-react";
import { FEATURED_SKILLS, CATEGORY_COLORS } from "@/data/skills";

const SPOTLIGHT_SKILLS = [
  {
    id: "clerk-auth",
    name: "Clerk Auth",
    icon: Shield,
    color: "from-blue-500 to-blue-600",
    tagline: "Add login to your app — instantly.",
    when: "When you want users to sign in with Google, email, or magic link without touching a single line of auth code.",
    example: "Tell your agent: \"Add Clerk login so users can sign in with Google.\" Done in minutes.",
    category: "Auth" as const,
  },
  {
    id: "stripe",
    name: "Stripe Payments",
    icon: CreditCard,
    color: "from-green-500 to-emerald-600",
    tagline: "Charge for your app. For real.",
    when: "When you want to accept payments, subscriptions, or one-time purchases without wrestling with banking infrastructure.",
    example: "Tell your agent: \"Set up Stripe so users can pay $9/month for premium.\" That's it.",
    category: "Payments" as const,
  },
  {
    id: "ai-integrations-openai",
    name: "AI (OpenAI)",
    icon: Brain,
    color: "from-purple-500 to-violet-600",
    tagline: "Put GPT-4 inside your app. Free.",
    when: "When you want AI summaries, chat, smart suggestions, or content generation — and Replit handles the API key.",
    example: "Tell your agent: \"Add an AI chat assistant that answers questions about my product.\"",
    category: "AI" as const,
  },
  {
    id: "expo",
    name: "Expo (Mobile App)",
    icon: Smartphone,
    color: "from-pink-500 to-rose-600",
    tagline: "Ship a real iPhone/Android app.",
    when: "When your idea deserves to be on a phone — not just a browser tab.",
    example: "Tell your agent: \"Build this as an Expo mobile app for iOS and Android.\"",
    category: "Mobile" as const,
  },
  {
    id: "media-generation",
    name: "Media Generation",
    icon: Image,
    color: "from-orange-500 to-amber-500",
    tagline: "Create images and videos with AI.",
    when: "When your app needs visuals — product photos, illustrations, backgrounds — generated on the fly.",
    example: "Tell your agent: \"Generate hero images for each blog post using AI.\"",
    category: "Media" as const,
  },
];

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,146,60,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.10),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary border border-primary/30 rounded-full px-4 py-1.5 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              <span>For Replit vibecoders — non-technical welcome</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">
              Skills are your{" "}
              <span className="text-primary">superpower</span>
              {" "}in Replit.
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-10 max-w-2xl">
              Skills are built-in instruction sets that let your Replit agent add real features to your app — login, payments, AI, mobile, and more — without you knowing how to code any of it.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/directory"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/30"
              >
                Browse All Skills
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/how-to"
                className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/15 transition-colors border border-white/20"
              >
                <BookOpen className="w-4 h-4" />
                How to Use Skills
              </Link>
            </div>
          </div>
        </div>
        <div className="flex justify-center pb-8">
          <ChevronDown className="w-6 h-6 text-white/30 animate-bounce" />
        </div>
      </section>

      {/* What are Skills */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Wait — what exactly IS a Skill?</h2>
            <p className="text-lg text-muted-foreground">
              Think of Skills like apps on your phone's App Store. Each one adds a new capability to your Replit agent. There are over 80 of them, and they cover almost everything you'd want to build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: "🧠",
                title: "Skills = instructions for your agent",
                body: "Each Skill is a detailed guide that your Replit agent reads before building a feature. It tells the agent exactly how to do something correctly — so you don't have to explain anything."
              },
              {
                emoji: "🔌",
                title: "They unlock real features",
                body: "Without Skills, your agent builds generic stuff. With Skills, it knows how to wire up Stripe payments, add real user authentication, generate AI images, and much more."
              },
              {
                emoji: "💬",
                title: "You just describe what you want",
                body: "You say \"add login with Google\" and your agent reads the Clerk Auth Skill and implements it correctly. You don't write a single line of code. It's just a conversation."
              }
            ].map(card => (
              <div key={card.title} className="bg-card border border-card-border rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{card.emoji}</div>
                <h3 className="text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "80+", label: "Available Skills" },
              { number: "12", label: "Categories" },
              { number: "0", label: "Lines of code you write" },
              { number: "∞", label: "What you can build" },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-extrabold text-primary mb-1">{stat.number}</div>
                <div className="text-white/60 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight Skills */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-foreground mb-4">5 Skills you should know right now</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These five cover the most-wanted features in any app. Once you know these exist, you'll use them constantly.
            </p>
          </div>

          <div className="space-y-6">
            {SPOTLIGHT_SKILLS.map((skill, i) => (
              <div
                key={skill.id}
                className="bg-card border border-card-border rounded-2xl p-7 md:p-8 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform`}>
                    <skill.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-xs font-medium text-muted-foreground">#{i + 1}</span>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${CATEGORY_COLORS[skill.category]}`}>
                        {skill.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{skill.name}</h3>
                    <p className="text-primary font-semibold mb-3">{skill.tagline}</p>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      <strong className="text-foreground">Use it when:</strong> {skill.when}
                    </p>
                    <div className="bg-muted rounded-xl p-4 border border-border">
                      <p className="text-sm text-foreground font-medium">
                        <span className="text-primary mr-1">Try it:</span>
                        {skill.example}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/directory"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/25 text-lg"
            >
              Explore all 80+ Skills
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* GOODMORNING teaser */}
      <section className="py-20 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.12),transparent_70%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary border border-primary/30 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              <span>New concept</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
              Meet <span className="text-primary">GOODMORNING</span>
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              What if there was one Skill that bundled all the best-practices together — security, environment setup, deployment readiness, and more — so every project starts on the right foot?
            </p>
            <Link
              href="/goodmorning"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/30 text-lg"
            >
              See the GOODMORNING Skill
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to start using Skills?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            It's as simple as telling your Replit agent what you want to build. The Skills do the rest.
          </p>
          <Link
            href="/how-to"
            className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity shadow-md text-lg"
          >
            <BookOpen className="w-5 h-5" />
            Step-by-step guide
          </Link>
        </div>
      </section>
    </div>
  );
}
