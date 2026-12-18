import React, { useState, useEffect } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { Menu, X, FileText, Send, Sun, Moon } from "lucide-react";

interface NavbarProps {
  onOpenResume: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  theme,
  onToggleTheme,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#journey" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  const headerStyle = isDark
    ? isScrolled
      ? "bg-[#0A0816]/90 backdrop-blur-md border-purple-950/80 shadow-lg shadow-black/30"
      : "bg-transparent border-transparent"
    : isScrolled
      ? "bg-white/90 backdrop-blur-md border-slate-200 shadow-lg shadow-slate-200/40"
      : "bg-transparent border-transparent";

  const textStyle = isDark ? "text-slate-300" : "text-slate-700";

  const mobileMenuStyle = isDark
    ? "bg-[#0F0C1E] border-purple-950"
    : "bg-white border-slate-200";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 border-b ${headerStyle}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className={`text-lg font-bold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          } hover:text-rose-500 transition-colors font-heading whitespace-nowrap flex items-center gap-2`}
        >
          <span>{PERSONAL_INFO.name}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 hidden sm:inline-block" />
        </a>

        {/* Desktop Navigation */}
        <nav
          className={`hidden md:flex items-center gap-7 text-sm font-medium ${textStyle}`}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-rose-500 transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-rose-400 after:absolute after:bottom-0 after:left-0 after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={`p-2 rounded-lg border transition-colors ${
              isDark
                ? "text-amber-300 border-purple-800/60 hover:bg-purple-950/60"
                : "text-purple-700 border-slate-300 hover:bg-slate-100"
            }`}
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={onOpenResume}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
              isDark
                ? "text-rose-200 hover:text-white bg-rose-950/40 hover:bg-rose-900/50 border-rose-800/40"
                : "text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 border-rose-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-rose-400" />
            <span>View CV</span>
          </button>

          <a
            href="#contact"
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 rounded-lg transition-colors shadow-sm whitespace-nowrap"
          >
            <Send className="w-3 h-3" />
            <span>Connect</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={`p-2 rounded-lg border ${
              isDark
                ? "text-amber-300 border-purple-800/60"
                : "text-purple-700 border-slate-300"
            }`}
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={onOpenResume}
            className="px-2.5 py-1 text-xs font-semibold text-rose-500 border border-rose-400/50 rounded-lg"
          >
            CV
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg focus:outline-none ${
              isDark
                ? "text-slate-400 hover:text-white"
                : "text-slate-600 hover:text-rose-500"
            }`}
            aria-label="Toggle Navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-6 py-4 space-y-3 ${mobileMenuStyle}`}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block text-sm font-medium ${textStyle} hover:text-rose-500 transition-colors py-1.5`}
            >
              {link.label}
            </a>
          ))}

          <div
            className={`pt-3 border-t flex gap-2 ${
              isDark ? "border-purple-950" : "border-slate-200"
            }`}
          >
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2 text-xs font-semibold text-rose-500 bg-rose-50/10 border border-rose-400/50 rounded-lg text-center"
            >
              Curriculum Vitae
            </button>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2 text-xs font-semibold text-white bg-gradient-to-r from-rose-500 to-purple-600 text-center rounded-lg"
            >
              Let's Connect
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
