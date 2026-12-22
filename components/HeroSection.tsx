"use client";

import { ArrowDownRight, ArrowRight } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="hero-surface relative flex flex-col justify-center overflow-hidden"
    >
      <div className="hero-container relative z-10">

        <div className="hero-frame relative flex flex-col justify-center overflow-hidden">
          <div className="hero-collage" aria-hidden="true">
            <img className="hero-collage__project hero-collage__project--one" src="/projects1/BACA.png" alt="" />
            <img className="hero-collage__project hero-collage__project--two" src="/projects7/cli-thumb.png" alt="" />
            <img className="hero-collage__project hero-collage__project--three" src="/projects6/detailsIOT.png" alt="" />
            <img className="hero-collage__project hero-collage__project--four" src="/projects3/adminDashboard.png" alt="" />
            <img className="hero-collage__project hero-collage__project--five" src="/projects2/fix.jpg" alt="" />
            <img className="hero-collage__project hero-collage__project--six" src="/projects1/homediajar.png" alt="" />
            <img className="hero-collage__project hero-collage__project--seven" src="/snipecode.png" alt="" />
            <img className="hero-collage__portrait" src="/projects/gwej-cutout.png" alt="" />
          </div>
          <div className="hero-copy z-10">
            <h1 className="cinema-title"><strong>Software</strong>{" "}<span>shaped</span>{" "}<em>by curiosity.</em></h1>
            <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--foreground)] md:text-base">I build web experiences and reliable systems, from cultural education platforms to enterprise dashboards.</p>
            <a href="#projects" className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-current text-sm font-semibold transition-colors">Explore my work <ArrowDownRight className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="page-container flex flex-wrap items-center justify-between gap-3 py-4 text-sm text-muted">
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
            <span className="font-medium text-[var(--foreground)]">Athalla Arli / Software Engineer</span>
            <span>Bandung / Indonesia</span>
          </div>
          <a href="#contact" className="inline-flex min-h-11 items-center gap-2 hover:text-[var(--foreground)]">Contact <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>


    </section>
  );
};
