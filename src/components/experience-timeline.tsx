"use client";
import { motion } from "motion/react";

type Entry = {
  period: string;
  title: string;
  org: string;
  kind: "work" | "education" | "research";
  points: string[];
  highlight?: string;
};

const entries: Entry[] = [
  {
    period: "2026 – 2028",
    title: "M.Tech, Data Engineering",
    org: "SRM Institute of Science and Technology, KTR",
    kind: "education",
    points: [],
    highlight: "In progress",
  },
  {
    period: "Manuscript submitted",
    title: "First Author — Graph vs Relational Benchmark",
    org: "SRM Institute of Science and Technology",
    kind: "research",
    points: [
      "Kafka pipeline replaying identical Level-3 order streams into Neo4j and PostgreSQL.",
      "Measured latency, throughput and resource use across 12 datasets.",
    ],
  },
  {
    period: "Jan 2025 – May 2025",
    title: "Software Development Engineer",
    org: "Micro Infosys · On-site",
    kind: "work",
    points: [
      "Built an administrative platform for the Indian Navy to digitize leave, official tour duty and account workflows.",
      "Connected React/TypeScript modules to Django REST APIs.",
    ],
    highlight: "60% better UI/UX consistency",
  },
  {
    period: "Jun 2023 – Present",
    title: "Full Stack Developer",
    org: "Freelance · Remote",
    kind: "work",
    points: [
      "Core 9 Luxury Gym — full-stack app with React, Django REST API and SQLite, live at core9luxury.com.",
      "See Andaman — tourism and ferry-booking site in React.",
    ],
  },
  {
    period: "Jun 2023 – Aug 2023",
    title: "Software Development Engineer Intern",
    org: "RS Software · Remote",
    kind: "work",
    points: [
      "Built an eCommerce web app in PHP and MySQL on a normalized relational schema.",
      "Rewrote slow multi-table JOIN queries to cut execution time.",
    ],
  },
  {
    period: "2020 – 2024",
    title: "B.Tech, Computer Science & Engineering",
    org: "Amity University, Kolkata",
    kind: "education",
    points: [],
  },
];

const kindStyles: Record<Entry["kind"], { dot: string; label: string; text: string }> = {
  work: { dot: "bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]", label: "Work", text: "text-blue-300" },
  research: { dot: "bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.7)]", label: "Research", text: "text-amber-200" },
  education: { dot: "bg-gray-300", label: "Education", text: "text-gray-300" },
};

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-16 md:py-28 bg-[#050505] text-white px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.85] mb-4">
          J<span className="font-serif italic font-light tracking-normal px-1">O</span>URN
          <span className="font-serif italic font-light tracking-normal px-1">E</span>Y
        </h2>
        <p className="text-gray-500 font-mono text-xs md:text-sm uppercase tracking-[0.2em] mb-14 md:mb-20">
          Work · Research · Education
        </p>

        <ol className="relative border-l border-white/10 ml-2 md:ml-0">
          {entries.map((e, i) => {
            const style = kindStyles[e.kind];
            return (
              <motion.li
                key={e.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.2) }}
                className="relative pl-8 md:pl-12 pb-12 last:pb-0"
              >
                <span className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${style.dot}`} />

                <div className="md:grid md:grid-cols-[180px_1fr] md:gap-10">
                  <div className="mb-2 md:mb-0 md:pt-1">
                    <div className="text-xs font-mono uppercase tracking-widest text-gray-400">{e.period}</div>
                    <div className={`text-[10px] font-mono uppercase tracking-[0.25em] mt-1 ${style.text}`}>{style.label}</div>
                  </div>

                  <div className="group rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6 hover:border-white/15 hover:bg-white/[0.04] transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                      <h3 className="text-lg md:text-2xl font-bold tracking-tight">{e.title}</h3>
                      {e.highlight && (
                        <span className="text-[10px] font-mono uppercase tracking-widest border border-white/15 rounded-full px-3 py-1 text-gray-300 whitespace-nowrap">
                          {e.highlight}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 mb-3">{e.org}</div>
                    {e.points.length > 0 && (
                      <ul className="space-y-2 text-sm text-gray-400 leading-relaxed">
                        {e.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span className="text-gray-600 select-none">—</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
