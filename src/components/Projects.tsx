import React from "react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { Project } from "../types";
import {
  Play,
  Github,
  Sparkles,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

interface ProjectsProps {
  onSelectProjectForDemo: (project: Project) => void;
  theme: "dark" | "light";
}

export const Projects: React.FC<ProjectsProps> = ({
  onSelectProjectForDemo,
  theme,
}) => {
  const isDark = theme === "dark";

  return (
    <section
      id="projects"
      className={`py-20 sm:py-28 border-b transition-colors duration-300 ${
        isDark
          ? "border-purple-950/60 bg-[#0A0816]"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-rose-500 font-mono mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>03 · Proof of Work</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl font-extrabold font-heading ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Featured Projects
            </h2>

            <p
              className={`text-sm mt-2 max-w-xl ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Concrete applications demonstrating component-driven React
              architecture, responsive design, state management, and
              user-centered engineering.
            </p>
          </div>

          <div className="text-xs text-rose-500 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
            <span>Project previews & live website</span>
          </div>
        </div>

        {/* Project Cards */}
        <div className="space-y-12">
          {PROJECTS_DATA.map((project, idx) => (
            <div
              key={project.id}
              className={`border rounded-2xl overflow-hidden hover:border-purple-400 transition-all shadow-xl grid lg:grid-cols-12 ${
                isDark
                  ? "bg-[#0E0C1C] border-purple-950/80 shadow-black/30"
                  : "bg-white border-purple-200 shadow-purple-950/5"
              }`}
            >
              {/* Left Column: Project Preview */}
              <div
                className={`lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r flex flex-col justify-between ${
                  isDark
                    ? "bg-[#090714] border-purple-950"
                    : "bg-purple-50/70 border-purple-200"
                }`}
              >
                <div>
                  {/* Category and Project Index */}
                  <div
                    className={`flex items-center justify-between text-xs mb-4 font-mono ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    <span className="text-rose-500 font-bold uppercase">
                      {project.category} Application
                    </span>
                    <span>0{idx + 1} / 03</span>
                  </div>

                  {/* Project Title and Tagline */}
                  <h3
                    className={`text-2xl font-extrabold font-heading mb-1 ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`text-xs font-medium mb-4 ${
                      isDark ? "text-purple-300" : "text-purple-700"
                    }`}
                  >
                    {project.tagline}
                  </p>

                  {/* Project Preview */}
                  <div
                    className={`relative group my-4 rounded-xl overflow-hidden border p-5 text-center ${
                      isDark
                        ? "border-purple-950/80 bg-slate-950"
                        : "border-purple-200 bg-white"
                    }`}
                  >
                    <div className="py-6 flex flex-col items-center justify-center space-y-3">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-950/80 to-purple-950/80 border border-rose-500/30 flex items-center justify-center text-rose-300 shadow-inner group-hover:scale-105 transition-transform">
                        <Sparkles className="w-7 h-7" />
                      </div>

                      <div className="space-y-1">
                        <span
                          className={`text-xs font-semibold block ${
                            isDark ? "text-slate-200" : "text-slate-800"
                          }`}
                        >
                          {project.liveUrl
                            ? "Visit the deployed website"
                            : `Explore ${project.title}`}
                        </span>

                        <span
                          className={`text-[11px] ${
                            isDark ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          {project.liveUrl
                            ? `Explore ${project.title} online`
                            : "Try an interactive portfolio preview"}
                        </span>
                      </div>
                    </div>

                    {/* Live Website or Interactive Preview */}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-2.5 px-4 bg-gradient-to-r from-rose-500 via-fuchsia-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-950/40"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Visit Live Project</span>
                      </a>
                    ) : (
                      <button
                        onClick={() => onSelectProjectForDemo(project)}
                        className="w-full py-2.5 px-4 bg-gradient-to-r from-rose-500 via-fuchsia-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-950/40"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Launch Interactive Preview</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Technologies */}
                <div
                  className={`pt-4 border-t text-xs ${
                    isDark ? "border-purple-950" : "border-purple-200"
                  }`}
                >
                  <span
                    className={`block mb-1.5 font-mono uppercase tracking-wider text-[10px] ${
                      isDark ? "text-slate-500" : "text-slate-500"
                    }`}
                  >
                    Technologies Used
                  </span>

                  <div
                    className={`font-medium flex flex-wrap gap-x-2 gap-y-1 ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {project.technologies.map((tech, ti) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>

                        {ti < project.technologies.length - 1 && (
                          <span className="text-purple-400">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Project Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Project Description */}
                  <div>
                    <h4
                      className={`text-xs font-mono uppercase tracking-wider mb-1.5 ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Problem Solved & Application Purpose
                    </h4>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {project.longDescription}
                    </p>
                  </div>

                  {/* Technical Features */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-rose-500 mb-2">
                      Key Technical Features
                    </h4>

                    <ul
                      className={`grid sm:grid-cols-2 gap-2 text-xs ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      {project.features.map((feat, fidx) => (
                        <li
                          key={fidx}
                          className={`flex items-start gap-2 p-2.5 rounded-lg border ${
                            isDark
                              ? "bg-slate-950/50 border-purple-950/60"
                              : "bg-purple-50/60 border-purple-100"
                          }`}
                        >
                          <span className="text-rose-500 shrink-0 font-bold mt-0.5">
                            •
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Transferable Competencies */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-500 mb-2">
                      Transferable Engineering Competencies Demonstrated
                    </h4>

                    <div
                      className={`p-3 border rounded-xl space-y-1.5 text-xs ${
                        isDark
                          ? "bg-emerald-950/20 border-emerald-900/40 text-emerald-200"
                          : "bg-emerald-50 border-emerald-200 text-emerald-800"
                      }`}
                    >
                      {project.transferableStrengths.map((str, sidx) => (
                        <div key={sidx} className="flex items-start gap-2">
                          <span className="text-emerald-500 shrink-0">✓</span>
                          <span>{str}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div
                  className={`pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                    isDark ? "border-purple-950" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>View Live Project</span>
                      </a>
                    ) : (
                      <button
                        onClick={() => onSelectProjectForDemo(project)}
                        className="px-4 py-2 bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Interactive Preview</span>
                      </button>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors border flex items-center gap-1.5 ${
                        isDark
                          ? "bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border-purple-950"
                          : "bg-white hover:bg-purple-50 text-slate-700 hover:text-purple-700 border-purple-200"
                      }`}
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight
                        className={`w-3 h-3 ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      />
                    </a>
                  </div>

                  <span
                    className={`text-xs italic ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {project.metricsOrOutcome}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
