import React, { useState } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import {
  Mail,
  Linkedin,
  Github,
  FileText,
  Send,
  Check,
  Copy,
  ExternalLink,
  Sparkles,
  MapPin,
  Heart,
} from "lucide-react";

interface ContactProps {
  onOpenResume: () => void;
  theme: "dark" | "light";
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume, theme }) => {
  const isDark = theme === "dark";

  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "Junior Software Developer Opportunity",
    message: "",
  });

  const cardStyle = isDark
    ? "bg-[#0E0C1C] border-purple-950"
    : "bg-white border-purple-200 shadow-sm";

  const headingStyle = isDark ? "text-white" : "text-slate-900";
  const bodyStyle = isDark ? "text-slate-300" : "text-slate-700";
  const mutedStyle = isDark ? "text-slate-400" : "text-slate-600";

  const inputStyle = `w-full px-3.5 py-2.5 border rounded-xl text-xs focus:outline-none focus:border-rose-500 transition-colors ${
    isDark
      ? "bg-slate-950/80 border-purple-950 text-white placeholder-slate-500"
      : "bg-white border-purple-200 text-slate-900 placeholder-slate-400"
  }`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formState.name || !formState.email || !formState.message) {
      return;
    }

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formState.subject,
    )}&body=${encodeURIComponent(
      `From: ${formState.name} (${formState.email})\n\n${formState.message}`,
    )}`;

    window.location.href = mailtoUrl;
    setFormSubmitted(true);
  };

  return (
    <section
      id="contact"
      className={`py-20 sm:py-28 relative overflow-hidden transition-colors duration-300 ${
        isDark ? "bg-[#0A0816]" : "bg-slate-50"
      }`}
    >
      {/* Background Ambient Lighting */}
      <div
        className={`absolute bottom-0 right-1/4 w-[500px] h-[350px] rounded-full blur-3xl pointer-events-none -z-10 ${
          isDark ? "bg-rose-950/20" : "bg-rose-200/40"
        }`}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-rose-500 font-mono mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>07 · Let's Connect</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl font-extrabold font-heading ${headingStyle}`}
          >
            Have a project or opportunity in mind? Let's connect.
          </h2>

          <p className={`text-sm mt-3 leading-relaxed ${mutedStyle}`}>
            I'm actively looking for Junior Software Developer and Frontend
            Engineering roles where I can contribute to user-focused web
            applications and continue learning alongside experienced engineers.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Card */}
            <div
              className={`p-6 border rounded-2xl space-y-4 shadow-xl ${cardStyle}`}
            >
              <h3
                className={`text-sm font-bold uppercase tracking-wider font-mono flex items-center gap-2 ${headingStyle}`}
              >
                <span>Direct Channels</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/40" />
              </h3>

              {/* Email */}
              <div
                className={`p-4 border rounded-xl space-y-2 ${
                  isDark
                    ? "bg-slate-950/70 border-purple-950"
                    : "bg-slate-50 border-purple-100"
                }`}
              >
                <span className={`text-xs font-mono block ${mutedStyle}`}>
                  Primary Email
                </span>

                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className={`text-sm sm:text-base font-bold hover:text-rose-500 transition-colors font-mono truncate ${headingStyle}`}
                  >
                    {PERSONAL_INFO.email}
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                      isDark
                        ? "text-slate-400 hover:text-white bg-slate-800"
                        : "text-slate-500 hover:text-purple-700 bg-purple-100"
                    }`}
                    title="Copy email to clipboard"
                    type="button"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {copied && (
                  <span className="text-[11px] text-emerald-500 block">
                    Email copied to clipboard!
                  </span>
                )}
              </div>

              {/* Location */}
              <div
                className={`flex items-center gap-3 px-3 py-2 text-xs ${bodyStyle}`}
              >
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              {/* Professional Links */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-3 border hover:border-rose-400 rounded-xl flex items-center justify-between text-xs font-semibold transition-colors ${
                    isDark
                      ? "bg-slate-900 border-purple-950 text-slate-200 hover:text-white"
                      : "bg-slate-50 border-purple-200 text-slate-700 hover:text-rose-600"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-rose-500" />
                    <span>LinkedIn</span>
                  </div>
                  <ExternalLink className={`w-3.5 h-3.5 ${mutedStyle}`} />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-3 border hover:border-purple-400 rounded-xl flex items-center justify-between text-xs font-semibold transition-colors ${
                    isDark
                      ? "bg-slate-900 border-purple-950 text-slate-200 hover:text-white"
                      : "bg-slate-50 border-purple-200 text-slate-700 hover:text-purple-700"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Github
                      className={`w-4 h-4 ${isDark ? "text-slate-300" : "text-slate-600"}`}
                    />
                    <span>GitHub</span>
                  </div>
                  <ExternalLink className={`w-3.5 h-3.5 ${mutedStyle}`} />
                </a>
              </div>

              {/* CV Action */}
              <button
                onClick={onOpenResume}
                type="button"
                className={`w-full py-3 px-4 border text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 ${
                  isDark
                    ? "bg-purple-950/50 hover:bg-purple-900/60 border-purple-800/50 text-purple-200 hover:text-white"
                    : "bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700"
                }`}
              >
                <FileText className="w-4 h-4 text-rose-500" />
                <span>Open Full CV / Resume Viewer</span>
              </button>
            </div>

            {/* Recruiter Availability */}
            <div
              className={`p-4 bg-gradient-to-r rounded-xl text-xs flex items-center gap-2.5 border ${
                isDark
                  ? "from-rose-950/30 to-purple-950/30 border-rose-500/30 text-rose-200"
                  : "from-rose-50 to-purple-50 border-rose-200 text-rose-800"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <span>
                Available for technical assessments, take-home exercises, and
                interviews.
              </span>
            </div>
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7">
            <div
              className={`p-6 sm:p-8 border rounded-2xl shadow-xl ${cardStyle}`}
            >
              <h3
                className={`text-base font-bold mb-2 font-heading ${headingStyle}`}
              >
                Send a Direct Message
              </h3>

              <p className={`text-xs mb-6 ${mutedStyle}`}>
                Recruiters, hiring managers, and collaborators: feel free to
                reach out directly.
              </p>

              {formSubmitted ? (
                <div
                  className={`p-6 border border-emerald-500/40 rounded-xl text-center space-y-3 ${
                    isDark ? "bg-slate-900" : "bg-emerald-50"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>

                  <h4
                    className={`text-base font-bold font-heading ${headingStyle}`}
                  >
                    Message Ready to Send
                  </h4>

                  <p className={`text-xs max-w-sm mx-auto ${bodyStyle}`}>
                    Your email application has been opened with your message
                    addressed to{" "}
                    <span className="font-mono text-rose-500">
                      {PERSONAL_INFO.email}
                    </span>
                    . Please send the email from your email application.
                  </p>

                  <button
                    onClick={() => setFormSubmitted(false)}
                    type="button"
                    className={`px-4 py-1.5 text-xs rounded-lg transition-colors ${
                      isDark
                        ? "bg-slate-800 hover:bg-slate-700 text-slate-300"
                        : "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200"
                    }`}
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name and Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className={`text-xs font-medium ${bodyStyle}`}>
                        Your Name
                      </label>

                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        placeholder="Sarah Jenkins"
                        className={inputStyle}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className={`text-xs font-medium ${bodyStyle}`}>
                        Your Work Email
                      </label>

                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="s.jenkins@company.com"
                        className={inputStyle}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className={`text-xs font-medium ${bodyStyle}`}>
                      Subject
                    </label>

                    <select
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState({ ...formState, subject: e.target.value })
                      }
                      className={inputStyle}
                    >
                      <option value="Junior Software Developer Role">
                        Junior Software Developer Role
                      </option>
                      <option value="Frontend Developer Opportunity">
                        Frontend Developer Opportunity
                      </option>
                      <option value="Technical Interview Request">
                        Technical Interview Request
                      </option>
                      <option value="Project Collaboration / Inquiries">
                        Project Collaboration / Inquiries
                      </option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className={`text-xs font-medium ${bodyStyle}`}>
                      Message
                    </label>

                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Hi Simangele, we came across your projects and would like to discuss an opportunity on our engineering team..."
                      className={`${inputStyle} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-gradient-to-r from-rose-500 via-fuchsia-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-950/30"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Simangele</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
