import React from "react";
import { TRANSFERABLE_EXPERIENCE } from "../data/portfolioData";
import {
  Binary,
  MessageSquareText,
  Cpu,
  CalendarCheck,
  Lightbulb,
  Sparkles,
} from "lucide-react";

interface ExperienceProps {
  theme: "dark" | "light";
}

export const Experience: React.FC<ExperienceProps> = ({ theme }) => {
  const isDark = theme === "dark";

  const getIcon = (name: string) => {
    switch (name) {
      case "Binary":
        return <Binary className="w-5 h-5 text-rose-400" />;
      case "MessageSquareText":
        return <MessageSquareText className="w-5 h-5 text-purple-400" />;
      case "Cpu":
        return <Cpu className="w-5 h-5 text-amber-400" />;
      case "CalendarCheck":
        return <CalendarCheck className="w-5 h-5 text-sky-400" />;
      default:
        return <Lightbulb className="w-5 h-5 text-rose-400" />;
    }
  };

  const cardStyle = isDark
    ? "bg-[#0E0C1C] border-purple-950/80"
    : "bg-white border-purple-200 shadow-sm";

  const headingStyle = isDark ? "text-white" : "text-slate-900";
  const bodyStyle = isDark ? "text-slate-300" : "text-slate-600";
  const mutedStyle = isDark ? "text-slate-400" : "text-slate-500";

  return (
    <section
      id="experience"
      className={`py-20 sm:py-24 border-b transition-colors duration-300 ${
        isDark
          ? "border-purple-950/60 bg-[#0A0816]"
          : "border-purple-200 bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-rose-500 font-mono mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>05 · Transferable Expertise</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl font-extrabold font-heading ${headingStyle}`}
          >
            Experience & Engineering Competencies
          </h2>

          <p className={`text-sm mt-2 max-w-2xl ${mutedStyle}`}>
            My background as a Mathematics and Technology Educator has
            strengthened my analytical thinking, problem-solving and
            communication skills. These are valuable foundations that I bring to
            software development.
          </p>
        </div>

        {/* Professional Teaching Experience */}
        <div
          className={`p-6 border rounded-2xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-5 ${cardStyle}`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-lg font-bold font-heading ${headingStyle}`}
              >
                Mathematics & Technology Educator
              </span>

              <span
                className={`text-xs text-rose-500 font-mono px-2 py-1 rounded border ${
                  isDark
                    ? "bg-rose-950/60 border-rose-800/40"
                    : "bg-rose-50 border-rose-200"
                }`}
              >
                Professional Experience
              </span>
            </div>

            <p className={`text-xs mt-2 max-w-xl leading-relaxed ${bodyStyle}`}>
              Eight years of experience in education, developing strong
              analytical, problem-solving, communication and planning skills.
              Experienced in explaining complex concepts, supporting diverse
              learners and integrating technology into teaching and learning.
            </p>
          </div>

          <div
            className={`shrink-0 text-center p-4 border rounded-xl ${
              isDark
                ? "bg-purple-950/40 border-purple-900/50"
                : "bg-purple-50 border-purple-200"
            }`}
          >
            <span className="block text-3xl font-extrabold text-rose-500">
              8
            </span>
            <span className={`text-xs font-mono ${bodyStyle}`}>
              Years of Experience
            </span>
          </div>
        </div>

        {/* Professional Employment History */}
        <div className="mb-10">
          <h3 className={`text-lg font-bold font-heading mb-5 ${headingStyle}`}>
            Professional Employment History
          </h3>

          <div
            className={`relative border-l ml-3 space-y-7 ${
              isDark ? "border-purple-800/70" : "border-purple-300"
            }`}
          >
            {/* Paradise Bend */}
            <div className="relative pl-7">
              <span
                className={`absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full bg-rose-400 border-2 ${
                  isDark ? "border-[#0A0816]" : "border-white"
                }`}
              />

              <div className={`border rounded-xl p-5 ${cardStyle}`}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h4 className={`text-sm font-bold ${headingStyle}`}>
                    Mathematics & Technology Educator
                  </h4>

                  <span className="text-xs text-emerald-500 font-mono">
                    2021 – Present
                  </span>
                </div>

                <p className="text-sm text-rose-500 mt-1">
                  Paradise Bend Primary School
                </p>

                <p className={`text-xs mt-3 leading-relaxed ${mutedStyle}`}>
                  Teaching and supporting learners through mathematics and
                  technology education, developing problem-solving abilities,
                  analytical thinking and effective communication.
                </p>
              </div>
            </div>

            {/* Thushanang */}
            <div className="relative pl-7">
              <span
                className={`absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full bg-purple-400 border-2 ${
                  isDark ? "border-[#0A0816]" : "border-white"
                }`}
              />

              <div className={`border rounded-xl p-5 ${cardStyle}`}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h4 className={`text-sm font-bold ${headingStyle}`}>
                    Mathematics Educator
                  </h4>

                  <span className={`text-xs font-mono ${mutedStyle}`}>
                    2018 – Second Term, 2021
                  </span>
                </div>

                <p className="text-sm text-rose-500 mt-1">
                  Thushanang Primary School
                </p>

                <p className={`text-xs mt-3 leading-relaxed ${mutedStyle}`}>
                  Delivered mathematics education and supported learner
                  development through structured lessons, problem-solving
                  activities and clear communication of mathematical concepts.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Competency Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {TRANSFERABLE_EXPERIENCE.map((comp, idx) => (
            <div
              key={idx}
              className={`p-6 border rounded-2xl hover:border-purple-400 transition-all flex flex-col justify-between space-y-4 ${cardStyle}`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 border rounded-xl ${
                      isDark
                        ? "bg-purple-950/60 border-purple-900/40"
                        : "bg-purple-50 border-purple-200"
                    }`}
                  >
                    {getIcon(comp.iconName)}
                  </div>

                  <div>
                    <h3
                      className={`text-base font-bold font-heading ${headingStyle}`}
                    >
                      {comp.title}
                    </h3>

                    <span className="text-xs text-rose-500 font-medium">
                      {comp.subtitle}
                    </span>
                  </div>
                </div>

                <p className={`text-xs leading-relaxed ${bodyStyle}`}>
                  {comp.description}
                </p>
              </div>

              {/* Developer Application */}
              <div
                className={`p-3.5 border rounded-xl ${
                  isDark
                    ? "bg-slate-950/70 border-purple-950/80"
                    : "bg-slate-50 border-purple-100"
                }`}
              >
                <span className="text-[11px] font-mono text-emerald-500 uppercase tracking-wider block mb-1">
                  How This Shows Up in My Code:
                </span>

                <p className={`text-xs ${bodyStyle}`}>
                  {comp.developerApplication}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Transferable Strengths */}
        <div className="mt-8 grid sm:grid-cols-3 gap-4 text-xs">
          <div className={`p-4 border rounded-xl space-y-1 ${cardStyle}`}>
            <span className={`font-bold block ${headingStyle}`}>
              User-Centred Thinking
            </span>

            <p className={mutedStyle}>
              Anticipating learner confusion translates into anticipating user
              friction points, clear validation cues and thoughtful UI edge
              cases.
            </p>
          </div>

          <div className={`p-4 border rounded-xl space-y-1 ${cardStyle}`}>
            <span className={`font-bold block ${headingStyle}`}>
              Creating Digital Resources
            </span>

            <p className={mutedStyle}>
              Transforming curriculum into interactive digital media and
              responsive applications that reinforce conceptual understanding.
            </p>
          </div>

          <div className={`p-4 border rounded-xl space-y-1 ${cardStyle}`}>
            <span className={`font-bold block ${headingStyle}`}>
              Clear Technical Communication
            </span>

            <p className={mutedStyle}>
              Explaining complex concepts simply and communicating effectively
              with diverse teams and stakeholders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
