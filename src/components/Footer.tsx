import React from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { ArrowUp, Github, Linkedin, Mail, Heart } from "lucide-react";

interface FooterProps {
  theme: "dark" | "light";
}

export const Footer: React.FC<FooterProps> = ({ theme }) => {
  const isDark = theme === "dark";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={`border-t text-xs py-12 transition-colors duration-300 ${
        isDark
          ? "border-purple-950/80 bg-[#07050F] text-slate-400"
          : "border-purple-200 bg-white text-slate-600"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Positioning */}
        <div className="space-y-1 text-center md:text-left">
          <div
            className={`font-bold text-sm font-heading flex items-center justify-center md:justify-start gap-2 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            <span>{PERSONAL_INFO.name}</span>

            <span className="text-rose-400">·</span>

            <span className="text-rose-400 font-normal text-xs flex items-center gap-1">
              <Heart className="w-3 h-3 text-rose-400 fill-rose-400/40" />
              <span>Girl in Tech</span>
            </span>
          </div>

          <p className={isDark ? "text-slate-400" : "text-slate-600"}>
            {PERSONAL_INFO.title} · Building practical, user-focused web
            applications
          </p>
        </div>

        {/* Social Links & Back to Top */}
        <div className="flex items-center gap-6">
          <div
            className={`flex items-center gap-4 ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className={`transition-colors ${
                isDark ? "hover:text-white" : "hover:text-purple-700"
              }`}
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-rose-500 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hover:text-rose-500 transition-colors"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <span className={isDark ? "text-purple-950" : "text-purple-200"}>
            |
          </span>

          <button
            onClick={scrollToTop}
            className={`flex items-center gap-1.5 transition-colors font-medium ${
              isDark
                ? "text-slate-300 hover:text-white"
                : "text-slate-600 hover:text-purple-700"
            }`}
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t text-center text-[11px] ${
          isDark
            ? "border-purple-950/60 text-slate-500"
            : "border-purple-100 text-slate-500"
        }`}
      >
        © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React &
        Vite. Empowering women in tech & STEM education.
      </div>
    </footer>
  );
};
