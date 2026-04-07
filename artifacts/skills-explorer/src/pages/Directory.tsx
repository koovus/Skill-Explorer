import { useState, useMemo } from "react";
import { Search, Filter, MessageSquare } from "lucide-react";
import { SKILLS, CATEGORIES, CATEGORY_COLORS, type SkillCategory } from "@/data/skills";

export function Directory() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "All">("All");
  const [coreOnly, setCoreOnly] = useState(false);

  const filtered = useMemo(() => {
    return SKILLS.filter(skill => {
      const matchesSearch =
        !search ||
        skill.name.toLowerCase().includes(search.toLowerCase()) ||
        skill.description.toLowerCase().includes(search.toLowerCase()) ||
        skill.tryIt.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || skill.category === activeCategory;
      const matchesCore = !coreOnly || skill.isCore;
      return matchesSearch && matchesCategory && matchesCore;
    });
  }, [search, activeCategory, coreOnly]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-secondary py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">
            Skills Directory
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Every Skill available in Replit — searchable and categorized. Each one comes with an example prompt you can use right now.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-white/50">
            <span className="font-semibold text-white/70">{SKILLS.length}</span> total Skills across{" "}
            <span className="font-semibold text-white/70">{CATEGORIES.length}</span> categories
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur-md border-b border-border py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search by name, what they do, or by what you want to build..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-card-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm"
            />
          </div>

          {/* Category tabs + core toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategory("All")}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === "All"
                  ? "bg-secondary text-white"
                  : "bg-card text-muted-foreground hover:text-foreground border border-card-border"
              }`}
            >
              All
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-secondary text-white"
                    : "bg-card text-muted-foreground hover:text-foreground border border-card-border"
                }`}
              >
                {cat}
              </button>
            ))}
            <div className="ml-auto">
              <button
                onClick={() => setCoreOnly(!coreOnly)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                  coreOnly
                    ? "bg-primary text-white border-primary"
                    : "bg-card text-muted-foreground border-card-border hover:text-foreground"
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                Core only
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl mb-2">🔍</p>
            <p className="text-foreground font-semibold">No Skills found</p>
            <p className="text-muted-foreground text-sm mt-1">Try a different search or category</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-5">
              Showing <strong className="text-foreground">{filtered.length}</strong> Skill{filtered.length !== 1 ? "s" : ""}
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
              {search ? ` matching "${search}"` : ""}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(skill => (
                <div
                  key={skill.id}
                  className="bg-card border border-card-border rounded-xl p-5 hover:shadow-md transition-all hover:-translate-y-0.5 group flex flex-col"
                >
                  {/* Top badges */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[skill.category]}`}>
                      {skill.category}
                    </span>
                    {skill.isFeatured && (
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Name + description */}
                  <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-tight">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {skill.description}
                  </p>

                  {/* Built into Replit label */}
                  {skill.isCore && (
                    <p className="mt-3 text-xs font-medium text-primary/70">Built into Replit</p>
                  )}

                  {/* Try it prompt */}
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="flex items-start gap-2">
                      <MessageSquare className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-foreground leading-relaxed">
                        <span className="font-semibold text-primary">Try it: </span>
                        <span className="font-semibold text-foreground">{skill.name} </span>
                        <span className="text-muted-foreground">— {skill.tryIt}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
