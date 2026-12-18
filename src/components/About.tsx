import React from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { BrainCircuit, Compass, Sparkles, HeartHandshake } from "lucide-react";

interface AboutProps {
  theme: "dark" | "light";
}

export const About: React.FC<AboutProps> = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <section
      id="about"
      className={`py-20 sm:py-24 border-b transition-colors duration-300 ${
        isDark
          ? "border-purple-950/60 bg-[#0A0816]"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-rose-500 font-mono mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 · Background & Purpose</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl font-extrabold font-heading ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Main Story Narrative */}
          <div
            className={`lg:col-span-7 space-y-5 leading-relaxed text-base ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? `text-lg font-medium ${
                        isDark ? "text-slate-100" : "text-slate-800"
                      }`
                    : ""
                }
              >
                {paragraph}
              </p>
            ))}

            {/* Differentiating Strengths */}
            <div
              className={`pt-4 border-t ${
                isDark ? "border-purple-950" : "border-slate-200"
              }`}
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-500 font-mono mb-3 flex items-center gap-2">
                <span>Why My Background Differentiates My Code</span>
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                {/* Mathematical Precision */}
                <div
                  className={`p-4 border rounded-xl space-y-1.5 transition-colors ${
                    isDark
                      ? "bg-slate-900/60 border-purple-900/40"
                      : "bg-purple-50 border-purple-200"
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-rose-500 font-heading">
                    <BrainCircuit className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Mathematical Precision</span>
                  </div>

                  <p className={isDark ? "text-slate-400" : "text-slate-600"}>
                    Strong foundation in mathematical proofs, algorithmic steps,
                    and logical rigor applied to state machines and clean data
                    flows.
                  </p>
                </div>

                {/* User-Centric Empathy */}
                <div
                  className={`p-4 border rounded-xl space-y-1.5 transition-colors ${
                    isDark
                      ? "bg-slate-900/60 border-purple-900/40"
                      : "bg-sky-50 border-sky-200"
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-sky-500 font-heading">
                    <Compass className="w-4 h-4 text-sky-500 shrink-0" />
                    <span>User-Centric Empathy</span>
                  </div>

                  <p className={isDark ? "text-slate-400" : "text-slate-600"}>
                    Diagnosing learning hurdles translates directly into
                    intuitive UX, compassionate error states, and clear
                    interface affordances.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Highlights & Snapshot Box */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className={`p-6 border rounded-2xl space-y-5 shadow-xl transition-colors ${
                isDark
                  ? "bg-[#0E0C1C] border-purple-900/50"
                  : "bg-slate-50 border-purple-200"
              }`}
            >
              {/* Snapshot Header */}
              <div
                className={`flex items-center justify-between pb-3 border-b ${
                  isDark ? "border-purple-950" : "border-slate-200"
                }`}
              >
                <h3
                  className={`text-sm font-bold font-heading uppercase tracking-wide ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  Developer Profile Snapshot
                </h3>

                <span className="text-[11px] font-mono text-rose-500 font-semibold">
                  Woman in STEM
                </span>
              </div>

              {/* Profile Details */}
              <div className="space-y-3 text-xs">
                <div
                  className={`flex justify-between items-center gap-3 py-2 border-b ${
                    isDark ? "border-purple-950/60" : "border-slate-200"
                  }`}
                >
                  <span
                    className={isDark ? "text-slate-400" : "text-slate-500"}
                  >
                    Current Role
                  </span>
                  <span
                    className={`font-semibold text-right ${
                      isDark ? "text-white" : "text-slate-800"
                    }`}
                  >
                    Junior Software Developer
                  </span>
                </div>

                <div
                  className={`flex justify-between items-center gap-3 py-2 border-b ${
                    isDark ? "border-purple-950/60" : "border-slate-200"
                  }`}
                >
                  <span
                    className={isDark ? "text-slate-400" : "text-slate-500"}
                  >
                    Primary Tech
                  </span>
                  <span className="font-semibold text-rose-500 font-mono text-right">
                    React · JS · Python · Node.js
                  </span>
                </div>

                <div
                  className={`flex justify-between items-center gap-3 py-2 border-b ${
                    isDark ? "border-purple-950/60" : "border-slate-200"
                  }`}
                >
                  <span
                    className={isDark ? "text-slate-400" : "text-slate-500"}
                  >
                    Community
                  </span>
                  <span className="font-semibold text-purple-500 text-right">
                    Women Techsters Alumna
                  </span>
                </div>

                <div
                  className={`flex justify-between items-center gap-3 py-2 border-b ${
                    isDark ? "border-purple-950/60" : "border-slate-200"
                  }`}
                >
                  <span
                    className={isDark ? "text-slate-400" : "text-slate-500"}
                  >
                    Education
                  </span>
                  <span
                    className={`font-semibold text-right ${
                      isDark ? "text-white" : "text-slate-800"
                    }`}
                  >
                    B.Ed (Math & Tech)
                  </span>
                </div>

                <div className="flex justify-between items-center gap-3 py-2">
                  <span
                    className={isDark ? "text-slate-400" : "text-slate-500"}
                  >
                    Availability
                  </span>
                  <span className="font-semibold text-emerald-500 text-right">
                    Remote / Hybrid Available
                  </span>
                </div>
              </div>

              {/* Women in Tech Mission */}
              <div
                className={`p-4 border rounded-xl text-xs space-y-2 ${
                  isDark
                    ? "bg-gradient-to-r from-rose-950/40 via-purple-950/40 to-slate-900 border-rose-500/30"
                    : "bg-gradient-to-r from-rose-50 via-purple-50 to-white border-rose-200"
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-rose-500 font-heading">
                  <HeartHandshake className="w-4 h-4 text-rose-500" />
                  <span>Advocating for Women in Tech</span>
                </div>

                <p
                  className={`leading-relaxed text-[11px] ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  "Technology shapes how the world learns and connects. As a
                  woman in engineering, I build with inclusivity, clarity, and
                  intentionality—inspiring young girls to claim their space in
                  code."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
