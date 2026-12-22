"use client";

import {
  SiDocker,
  SiDotnet,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { name: "TypeScript", category: "Frontend", icon: SiTypescript },
  { name: "React", category: "Frontend", icon: SiReact },
  { name: "Next.js", category: "Frontend", icon: SiNextdotjs },
  { name: "Tailwind CSS", category: "Frontend", icon: SiTailwindcss },
  { name: "Laravel", category: "Backend", icon: SiLaravel },
  { name: ".NET 8", category: "Backend", icon: SiDotnet },
  { name: "Node.js", category: "Backend", icon: SiNodedotjs },
  { name: "Spring Boot", category: "Backend", icon: SiSpringboot },
  { name: "PostgreSQL", category: "Data & Delivery", icon: SiPostgresql },
  { name: "MySQL", category: "Data & Delivery", icon: SiMysql },
  { name: "Docker", category: "Data & Delivery", icon: SiDocker },
];

const categories = ["Frontend", "Backend", "Data & Delivery"];

const additionalSkills = ["SignalR", "MQTT", "Git", "Figma", "REST APIs"];

export const SkillsSection = () => {
  return (
    <section id="skills" className="relative py-16 md:py-20">
      <div className="page-container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <h2>Tools I work with.</h2>
          <p className="text-[15px] leading-[1.7] max-w-sm lg:text-right text-muted [text-wrap:pretty]">
            Core tools across my software projects.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {categories.map((category) => (
            <div key={category} className="border-t border-[var(--border)] pt-5">
              <h3 className="mb-4 text-lg">{category}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-1">
                {skills.filter((skill) => skill.category === category).map(({ name, icon: Icon }) => (
                  <li key={name} className="flex items-center gap-2 text-sm text-muted">
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-muted text-pretty">
          Also: {additionalSkills.join(" · ")}
        </p>
      </div>
    </section>
  );
};
