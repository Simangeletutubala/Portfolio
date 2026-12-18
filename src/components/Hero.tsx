import React, { useState } from "react";
import portraitImage from "../assets/images/simangele_developer_portrait_1790544583057.jpg";
import { PERSONAL_INFO } from "../data/portfolioData";
import {
  ArrowDown,
  Github,
  FileText,
  Sparkles,
  Terminal,
  Copy,
  Check,
  ExternalLink,
  Heart,
  Code2,
} from "lucide-react";

interface HeroProps {
  onOpenResume: () => void;
  theme: "dark" | "light";
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, theme }) => {
  const isDark = theme === "dark";

  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const reactCodeSnippet = `// MathSpark: Interactive Fraction Decomposer
export const FractionVisualizer = ({ numerator, denominator }) => {
  const percentage = (numerator / denominator) * 100;

  return (
    <div className="math-visual-container">
      <ProgressRing value={percentage} color="var(--accent-glow)" />
      <span>{numerator} of {denominator} equal parts</span>
    </div>
  );
};`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(reactCodeSnippet);
      setCopiedSnippet(true);

      window.setTimeout(() => {
        setCopiedSnippet(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };

  return (
    <section
      className={`relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden border-b transition-colors duration-300 ${
        isDark
          ? "border-purple-950/60 bg-[#080D1A]"
          : "border-slate-200 bg-slate-50"
      }`}
    >
      {/* Background ambient glow */}
      <div
        className={`absolute top-10 left-1/4 w-[500px] h-[350px] rounded-full blur-3xl pointer-events-none -z-10 ${
          isDark ? "bg-rose-900/15" : "bg-rose-300/25"
        }`}
      />

      <div
        className={`absolute top-20 right-1/4 w-[600px] h-[400px] rounded-full blur-3xl pointer-events-none -z-10 ${
          isDark ? "bg-purple-900/20" : "bg-purple-300/25"
        }`}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Introduction */}
          <div className="lg:col-span-7 space-y-6">
            {/* Identity and availability badges */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-rose-950/80 via-purple-950/80 to-slate-900 border border-rose-500/40 text-xs font-semibold text-rose-200 shadow-sm">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400/40" />
                <span>Girl in Tech · Women Techsters Fellow</span>
              </div>

              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs ${
                  isDark
                    ? "bg-slate-900/90 border-slate-700/70 text-slate-300"
                    : "bg-white border-slate-300 text-slate-700"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open for Junior Roles</span>
              </div>
            </div>

            {/* Name and professional title */}
            <div className="space-y-2">
              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {PERSONAL_INFO.name}
              </h1>

              <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-rose-400 via-fuchsia-500 to-purple-600 bg-clip-text text-transparent font-heading">
                {PERSONAL_INFO.title}
              </div>
            </div>

            {/* Main introduction */}
            <p
              className={`text-base sm:text-lg leading-relaxed max-w-xl ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {PERSONAL_INFO.heroHeadline}
            </p>

            {/* Supporting statement */}
            <p
              className={`text-sm font-medium italic flex items-center gap-2 ${
                isDark ? "text-purple-200/80" : "text-purple-700"
              }`}
            >
              <Sparkles className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{PERSONAL_INFO.subHeadline}</span>
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="px-5 py-2.5 bg-gradient-to-r from-rose-500 via-fuchsia-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-rose-950/30 flex items-center gap-2"
              >
                <span>View My Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className={`px-5 py-2.5 font-medium text-sm rounded-xl transition-colors border flex items-center gap-2 ${
                  isDark
                    ? "bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border-purple-900/50"
                    : "bg-white hover:bg-slate-100 text-slate-700 hover:text-purple-700 border-slate-300"
                }`}
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <button
                onClick={onOpenResume}
                className="px-5 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-medium text-sm rounded-xl transition-colors border border-purple-600 flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Download CV</span>
              </button>
            </div>

            {/* Quick information badges */}
            <div
              className={`pt-4 border-t grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs ${
                isDark ? "border-purple-950/80" : "border-slate-200"
              }`}
            >
              <div>
                <span
                  className={`block font-bold font-mono text-sm ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  React & JS
                </span>
                <span
                  className={`text-[11px] ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  Component UX
                </span>
              </div>

              <div>
                <span
                  className={`block font-bold font-mono text-sm ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  Node & Python
                </span>
                <span
                  className={`text-[11px] ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  Development Foundations
                </span>
              </div>

              <div>
                <span className="block font-bold text-rose-400 font-mono text-sm">
                  Women Techsters
                </span>
                <span
                  className={`text-[11px] ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  Fellowship Alumna
                </span>
              </div>

              <div>
                <span
                  className={`block font-bold font-mono text-sm ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  B.Ed Math
                </span>
                <span
                  className={`text-[11px] ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  Analytical Foundation
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Portrait and Code Terminal */}
          <div className="lg:col-span-5 space-y-4">
            {/* Portrait card */}
            <div className="relative p-1.5 rounded-2xl bg-gradient-to-br from-rose-500/40 via-fuchsia-500/30 to-sky-500/30 shadow-2xl">
              <div
                className={`relative rounded-xl overflow-hidden aspect-square max-h-80 sm:max-h-96 mx-auto flex items-center justify-center ${
                  isDark ? "bg-slate-950" : "bg-white"
                }`}
              >
                <img
                  src={portraitImage}
                  alt="Simangele Tutubala - Junior Software Developer and Woman in Tech"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />

                {/* Portrait overlay */}
                <div
                  className={`absolute inset-0 pointer-events-none ${
                    isDark
                      ? "bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"
                      : "bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                  }`}
                />

                {/* Portrait information */}
                <div
                  className={`absolute bottom-3 left-3 right-3 p-3 backdrop-blur-md rounded-xl border border-rose-500/30 flex items-center justify-between text-xs ${
                    isDark ? "bg-slate-950/80" : "bg-slate-950/75"
                  }`}
                >
                  <div>
                    <span className="font-bold text-white block font-heading">
                      Simangele Tutubala
                    </span>
                    <span className="text-[11px] text-rose-300 font-medium">
                      Junior Software Developer · Girl in Tech
                    </span>
                  </div>

                  <div className="p-1.5 rounded-lg bg-rose-500/20 text-rose-300">
                    <Code2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Code terminal */}
            <div
              className={`border rounded-xl overflow-hidden shadow-lg text-xs transition-colors duration-300 ${
                isDark
                  ? "bg-[#0E0C1C] border-purple-900/40"
                  : "bg-white border-purple-200"
              }`}
            >
              {/* Terminal header */}
              <div
                className={`flex items-center justify-between px-3 py-2 border-b ${
                  isDark
                    ? "bg-[#090714] border-purple-950"
                    : "bg-purple-50 border-purple-100"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>

                  <span
                    className={`font-mono text-[11px] flex items-center gap-1 ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    <Terminal className="w-3 h-3 text-rose-400" />
                    mathspark.tsx
                  </span>
                </div>

                <button
                  onClick={handleCopyCode}
                  className={`p-1 rounded transition-colors ${
                    isDark
                      ? "text-slate-400 hover:text-white hover:bg-slate-800"
                      : "text-slate-500 hover:text-purple-700 hover:bg-purple-100"
                  }`}
                  title="Copy code"
                  aria-label="Copy code example"
                >
                  {copiedSnippet ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>

              {/* Code display */}
              <div
                className={`p-3 font-mono text-[11px] leading-relaxed overflow-x-auto ${
                  isDark
                    ? "text-slate-300 bg-[#0A0816]"
                    : "text-slate-700 bg-slate-50"
                }`}
              >
                <pre>
                  <code>{reactCodeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
