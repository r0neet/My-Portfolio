import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const CORE9_URL = "https://www.core9luxury.com/";

// Compact spotlight for live client work (Core 9 Luxury Gym), sized for the About bento card
export default function ClientWork() {
  return (
    <a
      href={CORE9_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="relative z-10 block mb-8 pb-8 border-b border-white/10 group/core9"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-emerald-300 border border-emerald-400/30 bg-emerald-400/5 rounded-full px-2.5 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </span>
        <ArrowUpRight className="h-4 w-4 text-gray-500 group-hover/core9:text-white group-hover/core9:translate-x-0.5 group-hover/core9:-translate-y-0.5 transition-all" />
      </div>

      <h3 className="text-2xl md:text-3xl font-black mb-1 tracking-tighter uppercase font-[family-name:var(--font-display)] text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
        Core 9 Luxury Gym
      </h3>
      <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4">
        Full-stack gym website &mdash; React on a Django REST API with SQLite &mdash; for membership plans,
        benefits and sign-ups. Live in production.
      </p>

      {/* Browser-framed screenshot of the live site */}
      <div className="rounded-xl overflow-hidden border border-white/10 group-hover/core9:border-white/25 transition-colors shadow-xl">
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#1a1b1f] border-b border-white/5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 flex-1 rounded bg-black/40 px-2 py-0.5 text-[9px] font-mono text-gray-400 truncate">
            🔒 core9luxury.com
          </span>
        </div>
        <div className="relative aspect-[2000/1146] overflow-hidden">
          <Image
            src="/core9-live.webp"
            alt="Core 9 Luxury Gym website home page"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover object-top group-hover/core9:scale-[1.03] transition-transform duration-700"
          />
        </div>
      </div>
    </a>
  );
}
