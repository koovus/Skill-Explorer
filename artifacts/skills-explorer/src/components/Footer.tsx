import { Link } from "wouter";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" fill="white" />
              </div>
              <span className="font-bold text-white">Skills Explorer</span>
            </Link>
            <p className="text-white/50 text-sm max-w-xs leading-relaxed">
              A guide to Replit Skills — for vibecoders and non-technical builders who want to ship more powerful apps.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-2">
            <div>
              <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-3">Pages</p>
              <nav className="space-y-2">
                {[
                  { href: "/", label: "Home" },
                  { href: "/directory", label: "Skills Directory" },
                  { href: "/how-to", label: "How to Use" },
                  { href: "/goodmorning", label: "GOODMORNING" },
                ].map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-3">Featured Skills</p>
              <nav className="space-y-2">
                {[
                  "Clerk Auth",
                  "Stripe Payments",
                  "AI (OpenAI)",
                  "Expo Mobile",
                  "Media Generation",
                ].map(name => (
                  <Link
                    key={name}
                    href="/directory"
                    className="block text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {name}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">Built for Replit vibecoders everywhere</p>
          <p className="text-white/30 text-xs">Skills Explorer — making Replit's power accessible to everyone</p>
        </div>
      </div>
    </footer>
  );
}
