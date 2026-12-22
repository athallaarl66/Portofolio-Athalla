"use client";

import { GraduationCap, Briefcase, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const AboutSection = () => {
  const highlights = [
    {
      label: "Telkom University",
      sub: "Informatics · S1",
      icon: <GraduationCap className="w-4 h-4" />,
      badge: "GPA 3.20",
    },
    {
      label: "Software Engineer",
      sub: "GITS.id",
      icon: <Code2 className="w-4 h-4" />,
      badge: "Current",
    },
    {
      label: "Fullstack Intern",
      sub: "RK Law Firm",
      icon: <Briefcase className="w-4 h-4" />,
      badge: "Intern",
    },
    {
      label: "Diajar Aksara",
      sub: "Thesis · UCD",
      icon: <img src="/icons/thesis.png" alt="Thesis" className="w-4 h-4 object-contain" />,
      badge: "Product",
    },
  ];

  return (
    <section id="about" className="relative overflow-hidden border-t border-[var(--border)] py-20 md:py-28">
      <div className="page-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-x-20 items-start">

          <div className="lg:col-start-2 lg:row-start-1">
            <h2 className="font-semibold tracking-[-0.02em] leading-[1.2] mb-7 text-balance">
              From crafting UIs,
              <br />
              to building robust systems.
            </h2>

            <div className="space-y-4 text-[14px] md:text-[15px] leading-relaxed font-light mb-8 text-muted">
              <p>
                I'm a Software Engineer with an Informatics degree from{" "}
                <strong className="text-[var(--foreground)] font-medium">Telkom University</strong>. I began in frontend development during my internship at Firma Hukum Rantai Khatulistiwa and later built{" "}
                <strong className="text-[var(--foreground)] font-medium">Diajar Aksara</strong>, a web app for learning Sundanese script, as my thesis project.
              </p>
              <p>
                I'm currently a Software Engineer at{" "}
                <strong className="text-[var(--foreground)] font-medium">GITS.id</strong>, with experience building REST APIs for mobile apps, CMS platforms, and internal business tools. My work also includes background processing for large data exports and role-based access control. I enjoy turning complex workflows into reliable, practical software.
              </p>
              <p>
                My independent projects include an IoT asset-monitoring dashboard built with .NET and Next.js.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="ghost"
              className="min-h-11 w-fit text-sm px-5 py-3 rounded-lg border border-[var(--border-hover)] text-[var(--foreground)] hover:bg-[var(--surface-1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--film-amber)]"
              asChild
            >
              <a
                href="/projects2/CV_Athalla_Arli_Abhinaya_ENGLISH_v3.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View CV (opens in a new tab)"
              >
                View CV
              </a>
            </Button>
            <Button
              variant="ghost"
              className="min-h-11 w-fit text-sm px-5 py-3 rounded-lg border border-[var(--border-hover)] text-[var(--foreground)] hover:bg-[var(--surface-1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--film-amber)]"
              asChild
            >
              <a
                href="/projects2/CV_Athalla_Arli_Abhinaya_ENGLISH_v3.pdf"
                download="CV_Athalla_Arli_Abhinaya_ENGLISH_v3.pdf"
              >
                Download Resume
                <svg className="w-3.5 h-3.5 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                </svg>
              </a>
            </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[var(--surface-1)] lg:aspect-auto lg:self-stretch lg:col-start-1 lg:row-start-1">
            <img src="/projects/propil.jpg" alt="Athalla Arli Abhinaya" className="absolute inset-0 w-full h-full object-cover object-[center_38%] saturate-[.4]" loading="lazy" />
          </div>
            <div className="relative lg:col-span-2 border-t border-[var(--border)] pt-6">
              <div>
                <h3 className="mono-label mb-3">Background</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-8">
                  {highlights.map((h) => (
                    <div
                      key={h.label}
                      className="flex items-center justify-between gap-3 py-3 border-b border-[var(--border)]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 text-[var(--sage)]">
                          {h.icon}
                        </div>
                        <div>
                          <p className="text-[13px] font-semibold leading-tight">{h.label}</p>
                          <p className="text-[11px] font-light mt-0.5 text-muted">{h.sub}</p>
                        </div>
                      </div>
                      <div className="text-[10px] uppercase tracking-[0.12em] font-medium text-[var(--sage)]">
                        {h.badge}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};
