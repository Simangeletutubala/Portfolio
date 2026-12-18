import React from "react";
import { JOURNEY_DATA } from "../data/portfolioData";
import {
  Milestone,
  ArrowDown,
  GraduationCap,
  Briefcase,
  Code,
  Sparkles,
  Heart,
} from "lucide-react";

interface JourneyProps {
  theme: "dark" | "light";
}

export const Journey: React.FC<JourneyProps> = ({ theme }) => {
  const isDark = theme === "dark";

  const getMilestoneIcon = (type: string) => {
    switch (type) {
      case "training":
        return <GraduationCap className="w-4 h-4 text-rose-400" />;
      case "internship":
        return <Briefcase className="w-4 h-4 text-purple-400" />;
      case "development":
        return <Code className="w-4 h-4 text-amber-400" />;
      case "milestone":
        return <Sparkles className="w-4 h-4 text-rose-300" />;
      default:
        return <Milestone className="w-4 h-4 text-rose-400" />;
    }
  };

  return (
    <section
      id="journey"
      className={`py-20 sm:py-24 border-b transition-colors duration-300 ${
        isDark
          ? "border-purple-950/60 bg-[#0B0918]"
          : "border-purple-200 bg-purple-50"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-rose-500 font-mono mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>04 · Deliberate Pathway</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl font-extrabold font-heading ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Software Development Journey
          </h2>

          <p
            className={`text-sm mt-2 max-w-2xl ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            A structured, intentional trajectory toward professional software
            engineering—built through competitive training programs, hands-on
            internships, and independent application architecture.
          </p>
        </div>

        {/* Timeline Path */}
        <div
          className={`relative border-l-2 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10 ${
            isDark ? "border-purple-950/80" : "border-purple-300"
          }`}
        >
          {JOURNEY_DATA.map((milestone, index) => {
            const isCurrent = milestone.type === "milestone";

            return (
              <div key={index} className="relative group">
                {/* Node Icon on Timeline */}
                <div
                  className={`absolute -left-[35px] sm:-left-[51px] top-1.5 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    isCurrent
                      ? "bg-gradient-to-r from-rose-500 to-purple-600 border-rose-300 text-white shadow-lg shadow-rose-500/30"
                      : isDark
                        ? "bg-[#090714] border-purple-900/80 text-slate-300 group-hover:border-rose-400"
                        : "bg-white border-purple-300 text-slate-600 group-hover:border-rose-400"
                  }`}
                >
                  {getMilestoneIcon(milestone.type)}
                </div>

                {/* Content Card */}
                <div
                  className={`p-6 rounded-2xl border transition-all duration-300 ${
                    isCurrent
                      ? isDark
                        ? "bg-gradient-to-r from-rose-950/40 via-purple-950/40 to-slate-900 border-rose-500/40 shadow-xl"
                        : "bg-gradient-to-r from-rose-50 via-purple-50 to-white border-rose-300 shadow-lg shadow-rose-100"
                      : isDark
                        ? "bg-[#0E0C1C] border-purple-950/80 hover:border-purple-800/60"
                        : "bg-white border-purple-200 hover:border-purple-400 shadow-sm hover:shadow-md"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-lg font-bold font-heading ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {milestone.role}
                      </h3>

                      <span className="text-sm text-rose-500 font-medium">
                        · {milestone.organization}
                      </span>
                    </div>

                    <span
                      className={`text-xs font-mono font-semibold px-2 py-0.5 rounded border ${
                        isDark
                          ? "text-purple-200 bg-purple-950/80 border-purple-800/40"
                          : "text-purple-700 bg-purple-100 border-purple-200"
                      }`}
                    >
                      {milestone.year}
                    </span>
                  </div>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {milestone.description}
                  </p>

                  {/* Skills Gained */}
                  <div
                    className={`pt-3 border-t text-xs ${
                      isDark ? "border-purple-950" : "border-purple-100"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-mono uppercase tracking-wider block mb-1 ${
                        isDark ? "text-slate-500" : "text-slate-500"
                      }`}
                    >
                      Key Capabilities Acquired:
                    </span>

                    <div
                      className={`font-mono text-xs flex flex-wrap gap-x-2 gap-y-1 ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      {milestone.skillsGained.map((sk, sidx) => (
                        <React.Fragment key={sk}>
                          <span>{sk}</span>
                          {sidx < milestone.skillsGained.length - 1 && (
                            <span
                              className={
                                isDark ? "text-slate-600" : "text-slate-400"
                              }
                            >
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mobile Arrow Connector */}
                {index < JOURNEY_DATA.length - 1 && (
                  <div
                    className={`flex justify-center -mb-4 mt-2 sm:hidden ${
                      isDark ? "text-purple-800" : "text-purple-400"
                    }`}
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Narrative Takeaway */}
        <div
          className={`mt-12 p-5 border rounded-2xl flex items-start gap-4 transition-colors ${
            isDark
              ? "bg-[#0E0C1C] border-rose-500/30"
              : "bg-white border-rose-200 shadow-sm"
          }`}
        >
          <div className="p-2.5 bg-rose-100 rounded-xl text-rose-500 shrink-0">
            <Heart className="w-5 h-5" />
          </div>

          <div className="space-y-1 text-xs">
            <h4
              className={`font-bold text-sm font-heading ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Evidence-Based Professional Positioning & Women in Tech Advocacy
            </h4>

            <p
              className={`leading-relaxed ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Every milestone represents structured peer collaboration, mentor
              code reviews, project deadlines, and test-driven application
              development. From the Women Techsters initiative to real
              production code, this pathway represents dedication to technical
              excellence and community representation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
