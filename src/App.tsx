/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Journey } from "./components/Journey";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ProjectDemoModal } from "./components/ProjectDemoModal";
import { ResumeModal } from "./components/ResumeModal";
import { Project } from "./types";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen ${
        isDark ? "bg-[#080D1A] text-slate-100" : "bg-slate-50 text-slate-900"
      } selection:bg-sky-500 selection:text-slate-950 font-sans transition-colors duration-300`}
      data-theme={theme}
    >
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} theme={theme} />
        <About theme={theme} />
        <Skills theme={theme} />
        <Projects
          onSelectProjectForDemo={(proj) => setSelectedProject(proj)}
          theme={theme}
        />
        <Journey theme={theme} />
        <Experience theme={theme} />
        <Education theme={theme} />
        <Contact onOpenResume={() => setResumeOpen(true)} theme={theme} />
      </main>

      <Footer theme={theme} />

      <ProjectDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        theme={theme}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        theme={theme}
      />
    </div>
  );
}
