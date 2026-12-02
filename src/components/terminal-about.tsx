"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "motion/react";

type Line = { kind: "cmd" | "out"; content: ReactNode };

const PROMPT = "omi@portfolio:~$";

const link = (href: string, label: string) => (
  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-blue-400 underline underline-offset-2 hover:text-blue-300">
    {label}
  </a>
);

// Every command the terminal understands
const COMMANDS: Record<string, () => ReactNode> = {
  help: () => (
    <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-0.5">
      {[
        ["whoami", "the short version"],
        ["skills", "what I work with"],
        ["research", "the paper I'm first author on"],
        ["experience", "where I've worked"],
        ["interests", "life outside the terminal"],
        ["contact", "ways to reach me"],
        ["resume", "download my CV"],
        ["clear", "wipe the screen"],
      ].map(([c, d]) => (
        <span key={c} className="contents">
          <span className="text-emerald-300">{c}</span>
          <span className="text-gray-500">{d}</span>
        </span>
      ))}
    </div>
  ),
  whoami: () => (
    <p>
      Roneet Bala, aka <span className="text-amber-300">OMI</span>. Data engineer with a software engineering
      background, based in Bangalore. M.Tech in Data Engineering at SRM. I like reliable, automated data
      infrastructure &mdash; and shipping the apps on top of it.
    </p>
  ),
  skills: () => (
    <div className="space-y-0.5">
      <div><span className="text-gray-500">languages  </span> Python, SQL, Cypher, JavaScript, TypeScript, Java</div>
      <div><span className="text-gray-500">databases  </span> PostgreSQL, MySQL, Neo4j, Redis, SQLite, Supabase</div>
      <div><span className="text-gray-500">streaming  </span> Apache Kafka, Pandas, NumPy, Tableau, Jupyter</div>
      <div><span className="text-gray-500">devops     </span> Docker, Kubernetes, Git, GitHub</div>
      <div><span className="text-gray-500">backend    </span> Django, DRF, Spring Boot, REST APIs</div>
      <div><span className="text-gray-500">frontend   </span> React, Tailwind CSS, HTML5, CSS3, Bootstrap</div>
    </div>
  ),
  research: () => (
    <p>
      &ldquo;Graph or Relational for Spoofing Surveillance? Benchmarking Neo4j &amp; PostgreSQL on Level-3 Order
      Streams&rdquo; &mdash; first author, manuscript submitted. {link("#research", "Read the summary ↓")}
    </p>
  ),
  experience: () => (
    <div className="space-y-0.5">
      <div><span className="text-gray-500">2025 </span> SDE @ Micro Infosys &mdash; Indian Navy admin platform</div>
      <div><span className="text-gray-500">2023+</span> Freelance full-stack &mdash; Core 9 Gym, See Andaman</div>
      <div><span className="text-gray-500">2023 </span> SDE Intern @ RS Software &mdash; PHP/MySQL eCommerce</div>
      <div className="pt-1">{link("#experience", "Full timeline ↓")}</div>
    </div>
  ),
  interests: () => (
    <div className="space-y-0.5">
      <div>🦸 Marvel &mdash; will happily debate the MCU timeline</div>
      <div>₿ Bitcoin &amp; the stock market &mdash; which is how a spoofing-detection paper happened</div>
      <div>🤿 Scuba diving &mdash; the only place with no notifications</div>
      <div>📷 Photography &mdash; beginner, very enthusiastic</div>
    </div>
  ),
  contact: () => (
    <div className="space-y-0.5">
      <div><span className="text-gray-500">email    </span> {link("mailto:roneetbala2002@gmail.com", "roneetbala2002@gmail.com")}</div>
      <div><span className="text-gray-500">linkedin </span> {link("https://www.linkedin.com/in/roneetbala/", "in/roneetbala")}</div>
      <div><span className="text-gray-500">github   </span> {link("https://github.com/r0neet", "r0neet")}</div>
    </div>
  ),
  resume: () => <p>{link("/Roneet_Bala_Resume.pdf", "Roneet_Bala_Resume.pdf")} &mdash; ready when you are.</p>,
  "sudo hire omi": () => <p className="text-emerald-300">Permission granted. {link("#contact", "Proceed to the contact form ↓")}</p>,
};

const AUTOPLAY = ["whoami", "help"];

export default function TerminalAbout() {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -150px 0px" });
  const [autoplayDone, setAutoplayDone] = useState(false);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    const out = cmd === "" ? null : COMMANDS[cmd]?.() ?? (
      <p>
        <span className="text-red-400">command not found:</span> {cmd}. Try <span className="text-emerald-300">help</span>.
      </p>
    );
    setLines((prev) => [...prev, { kind: "cmd", content: raw }, ...(out ? [{ kind: "out" as const, content: out }] : [])]);
  };

  // Type the autoplay commands once the terminal scrolls into view
  useEffect(() => {
    if (!inView || autoplayDone) return;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      for (const cmd of AUTOPLAY) {
        for (let i = 1; i <= cmd.length; i++) {
          if (cancelled) return;
          setTyping(cmd.slice(0, i));
          await sleep(80);
        }
        await sleep(250);
        if (cancelled) return;
        setTyping("");
        run(cmd);
        await sleep(700);
      }
      setAutoplayDone(true);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  // Keep the newest output visible, scrolling only inside the terminal
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typing]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
      if (input.trim()) setHistory((h) => [...h, input]);
      setHistoryIndex(-1);
      setInput("");
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(i);
      setInput(history[i]);
    } else if (e.key === "ArrowDown" && historyIndex !== -1) {
      e.preventDefault();
      const i = historyIndex + 1;
      if (i >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(i);
        setInput(history[i]);
      }
    }
  };

  return (
    <section ref={sectionRef} className="py-12 md:py-20 bg-black px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end justify-between mb-6 gap-4">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white">
            Get to know me, <span className="font-serif italic font-light tracking-normal">the nerdy way</span>
          </h2>
          <span className="hidden md:block text-xs font-mono text-gray-500 pb-2">type <span className="text-emerald-300">help</span></span>
        </div>

        <div
          className="rounded-xl border border-white/10 bg-[#0a0c10] shadow-[0_0_60px_rgba(59,130,246,0.08)] overflow-hidden"
          onClick={() => inputRef.current?.focus({ preventScroll: true })}
        >
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs font-mono text-gray-500">omi — zsh</span>
          </div>

          <div ref={scrollRef} className="h-[340px] md:h-[380px] overflow-y-auto p-4 md:p-6 font-mono text-[12px] md:text-sm leading-relaxed text-gray-200 cursor-text">
            {lines.map((line, i) =>
              line.kind === "cmd" ? (
                <div key={i} className="mt-3 first:mt-0">
                  <span className="text-emerald-400">{PROMPT}</span> {line.content}
                </div>
              ) : (
                <div key={i} className="mt-1 text-gray-300">{line.content}</div>
              )
            )}

            {/* Live prompt */}
            <div className={`flex items-center ${lines.length ? "mt-3" : ""}`}>
              <span className="text-emerald-400 shrink-0">{PROMPT}</span>
              <span className="ml-2 flex-1 relative">
                {autoplayDone ? (
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onKeyDown}
                    aria-label="Terminal command"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    className="w-full bg-transparent outline-none text-gray-100 caret-blue-400"
                    placeholder="type a command…"
                  />
                ) : (
                  <span>
                    {typing}
                    <span className="inline-block w-2 h-4 -mb-0.5 bg-blue-400 animate-pulse" />
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
