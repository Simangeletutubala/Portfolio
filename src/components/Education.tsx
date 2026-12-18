import React from "react";
import { EDUCATION_DATA } from "../data/portfolioData";
import { GraduationCap, Award, CheckCircle2, Sparkles } from "lucide-react";

interface EducationProps {
  theme: "dark" | "light";
}

export const Education: React.FC<EducationProps> = ({ theme }) => {
  const isDark = theme === "dark";

  const cardStyle = isDark
    ? "bg-[#0E0C1C] border-purple-950/80"
    : "bg-white border-purple-200 shadow-sm";

  const headingStyle = isDark ? "text-white" : "text-slate-900";
  const bodyStyle = isDark ? "text-slate-300" : "text-slate-700";
  const mutedStyle = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      id="education"
      className={`py-20 sm:py-24 border-b transition-colors duration-300 ${
        isDark
          ? "border-purple-950/60 bg-[#0B0918]"
          : "border-purple-200 bg-purple-50"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-rose-500 font-mono mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>06 · Academic & Technical Credentials</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl font-extrabold font-heading ${headingStyle}`}
          >
            Education & Certifications
          </h2>

          <p className={`text-sm mt-2 max-w-xl ${mutedStyle}`}>
            Formal university degree in quantitative disciplines coupled with
            competitive software engineering bootcamps and certifications.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Degree Card */}
          <div
            className={`lg:col-span-6 p-6 sm:p-7 border rounded-2xl space-y-4 shadow-xl ${cardStyle}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-3 rounded-xl text-rose-500 border ${
                  isDark
                    ? "bg-rose-950/80 border-rose-800/50"
                    : "bg-rose-50 border-rose-200"
                }`}
              >
                <GraduationCap className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-rose-500 font-semibold">
                  University Degree
                </span>

                <h3
                  className={`text-xl font-bold font-heading ${headingStyle}`}
                >
                  {EDUCATION_DATA.degree.degree}
                </h3>
              </div>
            </div>

            <div>
              <div className={`text-base font-semibold ${bodyStyle}`}>
                Senior Phase — {EDUCATION_DATA.degree.field}
              </div>

              <p className={`text-xs mt-1 ${mutedStyle}`}>
                Rigorous grounding in advanced mathematics, logical systems, and
                technological instruction.
              </p>
            </div>

            <div
              className={`pt-4 border-t space-y-2 text-xs ${
                isDark ? "border-purple-950" : "border-purple-100"
              }`}
            >
              <span
                className={`font-mono text-[11px] uppercase tracking-wider block ${mutedStyle}`}
              >
                Academic & Analytical Highlights:
              </span>

              {EDUCATION_DATA.degree.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span className={bodyStyle}>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Software Development Certifications */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-rose-500" />

              <span
                className={`text-xs uppercase font-mono tracking-wider font-semibold ${bodyStyle}`}
              >
                Software Engineering Credentials
              </span>
            </div>

            <div className="space-y-3">
              {EDUCATION_DATA.certifications.map((cert, index) => (
                <div
                  key={index}
                  className={`p-5 border rounded-xl hover:border-purple-400 transition-colors shadow-md ${cardStyle}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h4
                      className={`text-sm font-bold font-heading ${headingStyle}`}
                    >
                      {cert.name}
                    </h4>

                    <span className="text-xs font-mono text-rose-500 font-semibold">
                      {cert.year}
                    </span>
                  </div>

                  <div className="text-xs text-purple-500 font-medium mb-3">
                    {cert.issuer} ·{" "}
                    <span className={mutedStyle}>{cert.badge}</span>
                  </div>

                  <div className={`text-xs ${mutedStyle}`}>
                    <span className="text-[10px] font-mono uppercase tracking-wider block mb-1">
                      Skills & Topics Validated:
                    </span>

                    <div
                      className={`flex flex-wrap gap-x-2 gap-y-1 font-mono text-[11px] ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      {cert.skillsVerified.map((sk, si) => (
                        <React.Fragment key={sk}>
                          <span>{sk}</span>

                          {si < cert.skillsVerified.length - 1 && (
                            <span
                              className={
                                isDark ? "text-slate-600" : "text-slate-400"
                              }
                            >
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
