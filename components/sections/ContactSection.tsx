"use client";

import { useState } from "react";
import CopyEmail from "@/components/CopyEmail";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE } from "@/lib/portfolio-data";

export default function ContactSection() {
  const [status, setStatus] = useState<null | "sending" | "sent" | "mailto">(null);

  return (
    <>
      <section
        data-kb-section="contact"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/10"
      >
        <div className="rounded-3xl overflow-hidden border border-cyan-500/25 bg-[#070b18]/90 shadow-[0_0_50px_rgba(34,211,238,0.1)] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-gradient-to-br from-cyan-600/90 via-blue-700/90 to-violet-800/90 p-8 sm:p-10 text-white flex flex-col justify-between gap-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-white/15 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                Available for Opportunities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
                LET&apos;S BUILD SOMETHING GREAT TOGETHER.
              </h2>
              <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                Looking for a Software, Full Stack, Python, or Flutter Developer? Let&apos;s connect and build practical, impactful products.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 hover:underline break-all">
                <span className="px-2 py-1 rounded bg-white/15 font-mono text-xs">EMAIL</span>
                <span>{EMAIL}</span>
              </a>
              <a href="tel:+919489326089" className="flex items-center gap-3 hover:underline">
                <span className="px-2 py-1 rounded bg-white/15 font-mono text-xs">PHONE</span>
                <span>{PHONE}</span>
              </a>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10">
            <h3 className="text-xl font-bold text-white mb-6">Send a Direct Message</h3>
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const formData = new FormData(form);
                const name = String(formData.get("name") || "").trim();
                const email = String(formData.get("email") || "").trim();
                const subject = String(formData.get("subject") || "").trim();
                const message = String(formData.get("message") || "").trim();
                setStatus("sending");
                try {
                  const pbUrl = process.env.NEXT_PUBLIC_POCKETBASE_URL;
                  if (pbUrl) {
                    const PocketBase = (await import("pocketbase")).default;
                    const pb = new PocketBase(pbUrl);
                    await pb.collection("contacts").create({ name, email, subject, message }, { requestKey: null });
                    setStatus("sent");
                    form.reset();
                    return;
                  }
                } catch {
                  // Fall back to mailto
                }
                const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
                window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
                setStatus("mailto");
                form.reset();
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full bg-[#04060d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-[#04060d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className="w-full bg-[#04060d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <textarea
                name="message"
                placeholder="Tell me about your project or opportunity..."
                required
                rows={4}
                className="w-full bg-[#04060d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
              />
              {status === "sent" && (
                <p className="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
                  Message sent successfully! I&apos;ll get back to you soon.
                </p>
              )}
              {status === "mailto" && (
                <p className="text-sm text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 rounded-xl px-4 py-2.5">
                  Opening your email app to send the message directly to {EMAIL}.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 disabled:opacity-60 text-white font-semibold text-sm py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(34,211,238,0.25)] cursor-pointer"
              >
                {status === "sending" ? "Sending..." : "Send Message →"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#04060d]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Janarthanan P · Built with Next.js, Tailwind CSS &amp; React Three Fiber</p>
          <div className="flex items-center gap-5">
            <a href="./resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">Resume</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">GitHub</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">LinkedIn</a>
            <CopyEmail email={EMAIL} className="hover:text-cyan-300 cursor-pointer">
              <span>Copy Email</span>
            </CopyEmail>
          </div>
        </div>
      </footer>
    </>
  );
}
