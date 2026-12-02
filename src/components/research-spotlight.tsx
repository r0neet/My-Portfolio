"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";

// Counts up from 0 to `to` the first time it scrolls into view
function Counter({ to, suffix = "", duration = 1.6 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Only shrink the bottom edge: a margin on all sides would exclude narrow left-column counters on mobile
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const stats = [
  { to: 12, suffix: "", label: "Benchmark datasets" },
  { to: 1_000_000, suffix: "", label: "Events in largest run" },
  { to: 2, suffix: "", label: "Databases, same data" },
  { to: 3, suffix: "", label: "Metrics measured" },
];

// The pipeline the paper is built on: generator → Kafka → both databases
const pipeline = [
  { name: "Python generator", note: "synthetic L3 order events" },
  { name: "Apache Kafka", note: "identical replay stream" },
];
const sinks = [
  { name: "PostgreSQL", note: "relational · SQL" },
  { name: "Neo4j", note: "graph · Cypher" },
];

export default function ResearchSpotlight() {
  return (
    <section id="research" className="py-16 md:py-28 bg-black text-white relative overflow-hidden px-6">
      {/* faint grid backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_60%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-wrap items-center gap-3 mb-6 text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
          <span className="text-blue-400">Research</span>
          <span className="h-px w-8 bg-gray-700" />
          <span>First author</span>
          <span className="h-px w-8 bg-gray-700" />
          <span>SRM Institute of Science and Technology</span>
          <span className="ml-auto border border-amber-400/30 text-amber-300/90 rounded-full px-3 py-1 normal-case tracking-wider">
            Manuscript submitted
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] max-w-5xl mb-6">
          Graph <span className="font-serif italic font-light tracking-normal">or</span> Relational
          for Spoofing Surveillance?
        </h2>
        <p className="text-gray-400 text-sm md:text-lg max-w-3xl leading-relaxed mb-14">
          A controlled benchmark of Neo4j and PostgreSQL for detecting spoofing and layering in high-frequency,
          Level-3 order streams &mdash; same data, equivalent SQL and Cypher queries, isolated runs with fixed memory,
          and any run that caused host swapping thrown out.
        </p>

        {/* Stat counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden mb-14">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#07070a] p-6 md:p-8">
              <div className="text-3xl md:text-5xl font-black tracking-tighter text-white mb-2">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <div className="text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Pipeline diagram */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1.2fr] items-center gap-4 md:gap-3">
          {pipeline.map((step, i) => (
            <PipelineStepWithArrow key={step.name} step={step} index={i} />
          ))}
          <div className="flex flex-col gap-3">
            {sinks.map((sink, i) => (
              <motion.div
                key={sink.name}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.12 }}
                className="border border-blue-500/30 bg-blue-500/5 rounded-xl px-5 py-4"
              >
                <div className="font-bold">{sink.name}</div>
                <div className="text-xs text-gray-500 font-mono">{sink.note}</div>
              </motion.div>
            ))}
          </div>
        </div>
        <p className="mt-6 text-xs text-gray-500 font-mono">
          Measured: query latency · ingestion throughput · resource use, across 100K&ndash;1M events.
        </p>
      </div>
    </section>
  );
}

function PipelineStepWithArrow({ step, index }: { step: { name: string; note: string }; index: number }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15 }}
        className="border border-white/10 bg-white/[0.03] rounded-xl px-5 py-4"
      >
        <div className="font-bold">{step.name}</div>
        <div className="text-xs text-gray-500 font-mono">{step.note}</div>
      </motion.div>
      <FlowArrow />
    </>
  );
}

// An arrow with a dot travelling along it, suggesting events flowing
function FlowArrow() {
  return (
    <div className="relative mx-auto h-8 w-px md:h-px md:w-12 bg-gradient-to-b md:bg-gradient-to-r from-white/10 to-blue-400/60">
      <span className="absolute left-1/2 -translate-x-1/2 md:left-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)] animate-[flow-y_1.6s_linear_infinite] md:animate-[flow-x_1.6s_linear_infinite]" />
    </div>
  );
}
