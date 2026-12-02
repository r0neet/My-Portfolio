"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

// Simulated couriers driving fixed routes over a stylised street grid
const COURIERS = [
  { id: "rider-07", color: "#60a5fa", dur: 14, path: "M68 300 L68 180 L204 180 L204 60 L408 60 L408 120 L544 120" },
  { id: "rider-12", color: "#34d399", dur: 11, path: "M544 300 L340 300 L340 240 L204 240 L204 120 L136 120" },
  { id: "rider-21", color: "#f472b6", dur: 17, path: "M272 0 L272 120 L476 120 L476 240 L136 240 L136 360" },
];

type Event = { seq: number; id: string; lat: string; lng: string; color: string };

export default function LiveTrackingDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -100px 0px" });
  const [events, setEvents] = useState<Event[]>([]);
  const seq = useRef(0);

  // Emit a fake GPS event every 700ms while the demo is on screen
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => {
      const c = COURIERS[seq.current % COURIERS.length];
      seq.current += 1;
      const ev: Event = {
        seq: seq.current,
        id: c.id,
        color: c.color,
        lat: (12.97 + Math.random() * 0.04).toFixed(4),
        lng: (77.59 + Math.random() * 0.04).toFixed(4),
      };
      setEvents((prev) => [ev, ...prev].slice(0, 7));
    }, 700);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <div ref={ref} className="mb-12 rounded-3xl border border-white/10 bg-[#08090c] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/5">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-blue-400">Featured build</div>
          <h3 className="text-xl md:text-2xl font-black tracking-tight text-white">Live Delivery Tracking</h3>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest border border-white/15 rounded-full px-3 py-1 text-gray-400">
          Simulated demo
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr]">
        {/* Map */}
        <div className="relative aspect-[600/360] bg-[#0b0d12]">
          <svg viewBox="0 0 600 360" className="absolute inset-0 w-full h-full" aria-label="Simulated map of couriers moving across a city grid">
            {/* city blocks */}
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 9 }).map((_, c) => (
                <rect key={`${r}-${c}`} x={c * 68 + 8} y={r * 60 + 8} width={52} height={44} rx={4} fill="#11141b" />
              ))
            )}
            {/* routes */}
            {COURIERS.map((c) => (
              <path key={c.id} d={c.path} fill="none" stroke={c.color} strokeOpacity={0.25} strokeWidth={3} strokeDasharray="6 6" />
            ))}
            {/* couriers */}
            {COURIERS.map((c) => (
              <g key={c.id}>
                <circle r={10} fill={c.color} opacity={0.2}>
                  <animateMotion dur={`${c.dur}s`} repeatCount="indefinite" path={c.path} />
                  <animate attributeName="r" values="7;14;7" dur="1.6s" repeatCount="indefinite" />
                </circle>
                <circle r={5} fill={c.color} stroke="#0b0d12" strokeWidth={2}>
                  <animateMotion dur={`${c.dur}s`} repeatCount="indefinite" path={c.path} />
                </circle>
              </g>
            ))}
          </svg>
          <div className="absolute bottom-3 left-3 text-[10px] font-mono text-gray-500 bg-black/60 rounded px-2 py-1">Leaflet.js in production · SVG here</div>
        </div>

        {/* Stream panel */}
        <div className="border-t lg:border-t-0 lg:border-l border-white/5 p-5 font-mono text-[11px] flex flex-col">
          <div className="flex items-center justify-between text-gray-500 mb-3">
            <span>kafka › topic <span className="text-gray-300">gps.events</span></span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />live</span>
          </div>
          <ul className="space-y-1.5 flex-1 min-h-[180px]">
            {events.map((e) => (
              <li key={e.seq} className="flex gap-2 text-gray-400 animate-[fade-in_0.3s_ease-out]">
                <span className="text-gray-600 w-10 shrink-0">#{e.seq}</span>
                <span style={{ color: e.color }} className="w-16 shrink-0">{e.id}</span>
                <span className="truncate">{e.lat}, {e.lng}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-3 border-t border-white/5 text-gray-500 leading-relaxed">
            Kafka → Django consumer → <span className="text-red-300">Redis</span> (latest position per rider) → map
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Kafka", "Django", "Redis", "Leaflet.js"].map((t) => (
              <span key={t} className="text-[10px] uppercase tracking-widest text-gray-300 border border-white/15 rounded-full px-2.5 py-1">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
