"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";

const GitHubCalendar = dynamic(() => import("react-github-calendar").then(mod => ({ default: mod.GitHubCalendar })), {
  ssr: false,
  loading: () => <div role="status" className="h-32 min-w-max flex items-center text-muted">Loading GitHub activity...</div>
});

export const GithubActivity = () => {
  const customTheme = {
    dark: [
      "#30372c",
      "#56644a",
      "#859875",
      "#b3c7a1",
      "#e2efcf"
    ],
  };

  return (
    <section className="py-16 md:py-20 border-t border-[var(--border)]">
      <div className="page-container">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2>Days I Code.</h2>
            <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">
              A visualization of my open-source contributions and personal project commits pulled directly from GitHub.
            </p>
          </div>
          <a href="https://github.com/athallaarl66" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4 hover:text-muted">
            View GitHub profile <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="flex justify-center rounded-xl bg-[var(--surface-2)] p-4 md:p-8">
          <GitHubCalendar
            username="athallaarl66"
            errorMessage="GitHub activity is unavailable. Use the GitHub link above to view my profile."
            blockSize={14}
            blockMargin={6}
            colorScheme="dark"
            theme={customTheme}
            fontSize={14}
          />
        </div>
      </div>
    </section>
  );
};
