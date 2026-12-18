import React, { useState } from "react";
import { SKILLS_DATA } from "../data/portfolioData";
import { Code2, Server, Database, Wrench, Sparkles } from "lucide-react";

interface SkillsProps {
  theme: "dark" | "light";
}

export const Skills: React.FC<SkillsProps> = ({ theme }) => {
  const isDark = theme === "dark";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend":
        return <Code2 className="w-5 h-5 text-rose-400" />;
      case "Backend":
        return <Server className="w-5 h-5 text-purple-400" />;
      case "Database":
        return <Database className="w-5 h-5 text-amber-400" />;
      case "Tools":
        return <Wrench className="w-5 h-5 text-sky-400" />;
      default:
        return <Code2 className="w-5 h-5 text-rose-400" />;
    }
  };

  const filteredCategories =
    selectedCategory === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter(
          (cat) =>
            cat.category.toLowerCase() === selectedCategory.toLowerCase(),
        );

  return (
    <section
      id="skills"
      className={`py-20 sm:py-24 border-b transition-colors duration-300 ${
        isDark
          ? "border-purple-950/60 bg-[#0B0918]"
          : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-rose-500 font-mono mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>02 · Core Capabilities</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl font-extrabold font-heading ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Technical Skills
            </h2>

            <p
              className={`text-sm mt-2 max-w-xl ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Organized by layer of the modern web stack. Practiced through
              full-stack projects, intensive training programs, and practical
              problem-solving.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className={`flex items-center gap-1 p-1 border rounded-xl self-start md:self-auto overflow-x-auto max-w-full ${
              isDark
                ? "bg-slate-900/90 border-purple-950"
                : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                selectedCategory === "all"
                  ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white font-bold shadow-md"
                  : isDark
                    ? "text-slate-400 hover:text-white hover:bg-slate-800"
                    : "text-slate-600 hover:text-purple-700 hover:bg-purple-50"
              }`}
            >
              All Stacks
            </button>

            {SKILLS_DATA.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category.toLowerCase())}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  selectedCategory === cat.category.toLowerCase()
                    ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white font-bold shadow-md"
                    : isDark
                      ? "text-slate-400 hover:text-white hover:bg-slate-800"
                      : "text-slate-600 hover:text-purple-700 hover:bg-purple-50"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredCategories.map((catGroup) => (
            <div
              key={catGroup.category}
              className={`p-6 border rounded-2xl hover:border-purple-400 transition-all flex flex-col justify-between shadow-lg ${
                isDark
                  ? "bg-[#0E0C1C] border-purple-950/80"
                  : "bg-white border-purple-200 shadow-purple-950/5"
              }`}
            >
              <div>
                {/* Category Header */}
                <div
                  className={`flex items-center justify-between pb-4 border-b mb-4 ${
                    isDark ? "border-purple-950" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 border rounded-xl ${
                        isDark
                          ? "bg-purple-950/60 border-purple-900/40"
                          : "bg-purple-50 border-purple-200"
                      }`}
                    >
                      {getCategoryIcon(catGroup.category)}
                    </div>

                    <div>
                      <h3
                        className={`text-lg font-bold font-heading ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {catGroup.category}
                      </h3>

                      <span
                        className={`text-xs ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {catGroup.skills.length} core technologies
                      </span>
                    </div>
                  </div>
                </div>

                {/* Category Description */}
                <p
                  className={`text-xs mb-5 leading-relaxed ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {catGroup.description}
                </p>

                {/* Individual Skills */}
                <div className="space-y-3">
                  {catGroup.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`p-3 border rounded-xl transition-colors ${
                        isDark
                          ? "bg-slate-950/60 border-purple-950/60 hover:border-purple-800/60"
                          : "bg-slate-50 border-slate-200 hover:border-purple-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span
                          className={`text-sm font-bold font-heading ${
                            isDark ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {skill.name}
                        </span>

                        <span className="text-xs text-rose-500 font-mono text-right">
                          {skill.level}
                        </span>
                      </div>

                      <p
                        className={`text-xs ${
                          isDark ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        {skill.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tag */}
              <div
                className={`mt-5 pt-4 border-t flex items-center justify-between text-[11px] font-mono ${
                  isDark
                    ? "border-purple-950 text-slate-500"
                    : "border-slate-200 text-slate-500"
                }`}
              >
                <span>Domain: {catGroup.category.toUpperCase()}</span>
                <span className="text-rose-500/90">Production Ready</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
