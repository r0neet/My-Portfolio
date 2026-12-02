"use client";
import Image from "next/image";
import { motion } from "motion/react";

// Deterministic candlesticks so the server and client render the same chart
const CANDLES = Array.from({ length: 22 }, (_, i) => {
  const base = 50 + Math.sin(i / 2.2) * 18 + i * 1.4;
  const open = base + Math.sin(i * 1.7) * 6;
  const close = base + Math.cos(i * 1.3) * 6;
  const high = Math.max(open, close) + 3 + ((i * 7) % 5);
  const low = Math.min(open, close) - 3 - ((i * 5) % 4);
  return { open, close, high, low };
});

function Candles() {
  const w = 440;
  const h = 150;
  const step = w / CANDLES.length;
  const y = (v: number) => h - ((v - 20) / 90) * h;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none" aria-hidden>
      {CANDLES.map((c, i) => {
        const up = c.close >= c.open;
        const x = i * step + step / 2;
        const color = up ? "#34d399" : "#f87171";
        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, scaleY: 0.2 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
            style={{ transformOrigin: `${x}px ${h / 2}px` }}
          >
            <line x1={x} x2={x} y1={y(c.high)} y2={y(c.low)} stroke={color} strokeWidth={1.2} />
            <rect
              x={x - step * 0.3}
              width={step * 0.6}
              y={y(Math.max(c.open, c.close))}
              height={Math.max(2, Math.abs(y(c.open) - y(c.close)))}
              fill={color}
              rx={1}
            />
          </motion.g>
        );
      })}
    </svg>
  );
}

const tile = "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0f] p-6 group";

export default function BeyondCode() {
  return (
    <section id="beyond" className="py-16 md:py-24 bg-black px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-3 leading-[0.9]">
          Bey<span className="font-serif italic font-light tracking-normal">o</span>nd the code
        </h2>
        <p className="text-gray-500 font-mono text-xs md:text-sm uppercase tracking-[0.2em] mb-10">
          The stuff that doesn&apos;t fit in a resume
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[230px] gap-4">
          {/* Markets */}
          <div className={`${tile} md:col-span-2 flex flex-col`}>
            <div className="flex items-start justify-between relative z-10">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500 mb-2">Markets</div>
                <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">Bitcoin &amp; stock trading</h3>
              </div>
              <span className="text-4xl text-amber-400 drop-shadow-[0_0_14px_rgba(251,191,36,0.6)] group-hover:rotate-12 transition-transform">₿</span>
            </div>
            <p className="text-sm text-gray-400 mt-2 max-w-md relative z-10">
              Watching order books is a hobby &mdash; it&apos;s also how I ended up researching spoofing detection.
            </p>
            <div className="h-24 md:flex-1 mt-3 -mx-2 opacity-80">
              <Candles />
            </div>
          </div>

          {/* Marvel */}
          <div className={`${tile} md:row-span-2 flex flex-col justify-between bg-[#120607]`}>
            {/* halftone comic dots */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle,rgba(239,68,68,0.55)_1.5px,transparent_1.6px)] bg-[size:12px_12px] [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />
            <div className="relative z-10 text-[10px] font-mono uppercase tracking-[0.25em] text-red-300/80">Fandom</div>
            <div className="relative z-10 py-10 md:py-0">
              <div className="inline-block bg-red-600 text-white font-black text-4xl md:text-5xl tracking-tighter px-3 py-1 -rotate-3 group-hover:rotate-0 transition-transform shadow-[6px_6px_0_#000]">
                MARVEL
              </div>
              <div className="mt-3 inline-block bg-yellow-300 text-black font-black text-sm uppercase px-2 py-0.5 rotate-2 shadow-[4px_4px_0_#000]">
                Fan since forever
              </div>
            </div>
            <p className="relative z-10 text-sm text-gray-300">
              Ask me about the MCU timeline at your own risk.
            </p>
          </div>

          {/* Photography */}
          <a href="#gallery" className={`${tile} md:row-span-2 p-0 min-h-[280px] block`}>
            <Image
              src="https://res.cloudinary.com/dsrquoqqm/image/upload/f_auto,q_auto,w_800/v1778443299/img4_fpovju.jpg"
              alt="One of my photographs"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400 mb-1">Photography</div>
              <h3 className="text-2xl font-black tracking-tight text-white">Through my lens</h3>
              <span className="text-sm text-gray-300 group-hover:text-white transition-colors">See the gallery ↓</span>
            </div>
          </a>

          {/* Currently */}
          <div className={`${tile} md:col-span-2`}>
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500 mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Currently
            </div>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3"><span className="text-gray-600 font-mono">01</span> Studying for an M.Tech in Data Engineering at SRM</li>
              <li className="flex gap-3"><span className="text-gray-600 font-mono">02</span> Waiting on reviews for my first-author paper</li>
              <li className="flex gap-3"><span className="text-gray-600 font-mono">03</span> Building event-driven things with Kafka &amp; Redis</li>
            </ul>
          </div>

          {/* Scuba diving */}
          <div className={`${tile} md:col-span-4 min-h-[200px] bg-gradient-to-b from-[#06263a] via-[#041a2a] to-[#020b14] border-cyan-400/10 flex flex-col md:flex-row md:items-end justify-between gap-6`}>
            {/* light rays from the surface */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(100deg,rgba(125,211,252,0.06)_0px,rgba(125,211,252,0.06)_40px,transparent_40px,transparent_110px)] [mask-image:linear-gradient(to_bottom,#000,transparent_75%)] pointer-events-none" />
            {/* rising bubbles */}
            {[
              { left: "34%", size: 10, dur: "6s", delay: "0s" },
              { left: "40%", size: 6, dur: "4.5s", delay: "1.2s" },
              { left: "46%", size: 14, dur: "7s", delay: "0.6s" },
              { left: "52%", size: 8, dur: "5s", delay: "2s" },
              { left: "57%", size: 5, dur: "4s", delay: "0.3s" },
            ].map((b, i) => (
              <span
                key={i}
                className="absolute bottom-0 rounded-full border border-cyan-200/40 bg-cyan-100/10 animate-[bubble-rise_linear_infinite] pointer-events-none"
                style={{ left: b.left, width: b.size, height: b.size, animationDuration: b.dur, animationDelay: b.delay }}
              />
            ))}

            <div className="relative z-10">
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-300/80 mb-2">Underwater</div>
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter text-white">
                Scuba <span className="font-serif italic font-light tracking-normal">diving</span>
              </h3>
            </div>
            <p className="relative z-10 text-sm md:text-base text-cyan-100/70 max-w-md md:text-right">
              My favourite way to log off. No notifications, no dashboards &mdash; just bubbles, fish and very slow breathing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
