"use client"
import { useState, lazy, Suspense, useRef, useEffect } from 'react';
import { MenuIcon, XCircle, Link2, Mail, LinkedinIcon, GithubIcon } from 'lucide-react';
import Image from 'next/image';
import { CarouselDemo } from './carousel-demo';
import ResearchSpotlight from './research-spotlight';
import ExperienceTimeline from './experience-timeline';
import TypedRoles from './typed-roles';
import TerminalAbout from './terminal-about';
import BeyondCode from './beyond-code';
import LiveTrackingDemo from './live-tracking-demo';
import { CometCard } from "@/components/ui/comet-card";
import { Cover } from "@/components/ui/cover";
import { ImagesBadge } from "@/components/ui/images-badge";
import {
  IconBrandLinkedin,
  IconMail,
  IconMessageCircle,
  IconSend
} from "@tabler/icons-react";

// Lazy load heavy scroll-based components
const MacbookScrollDemo = lazy(() => import('./macbook-scroll-demo'));
const HeroScrollDemo = lazy(() => import('./hero-scroll-demo'));

// Lazy-rendered section that only mounts when near the viewport
function LazySection({ children, fallback, rootMargin = "200px" }: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  rootMargin?: string;
}) {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref}>
      {show ? children : fallback || <div style={{ minHeight: '50vh' }} />}
    </div>
  );
}

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  type Project = {
    title: string;
    description: string;
    tags: string[];
    link?: string;
    image?: string;
    images?: string[];
  };

  // Projects without an image get a generated "stack" cover instead
  const projects: Project[] = [
    {
      title: "Gullack — FinTech App",
      description: "Full-stack fintech platform with a Django REST Framework backend, JWT auth and a React + TypeScript frontend.",
      tags: ["Django REST", "React", "TypeScript", "Tailwind"],
    },
    {
      title: "TikTok Claims Classifier",
      description: "A predictive model that can determine whether a video contains a claim or offers an opinion.",
      tags: ["Python", "Pandas", "Machine Learning"],
      link: "https://coursera.org/share/cf6b9ae39a0dfcb9b3df99038e2beacd",
      images: ["/eda.webp", "/eda2.webp"],
      image: ""
    },
    {
      title: "Space Runner",
      description: "Bored so far? Play a little browser game I built with React!",
      tags: ["React", "Game Dev"],
      link: "https://space-runner-roan.vercel.app/",
      image: "/space_runner.webp"
    },
    {
      title: "Airbnb Dashboard",
      description: "A Data visualization of the Airbnb dataset.",
      tags: ["Tableau", "Data Viz"],
      link: "https://public.tableau.com/app/profile/roneet.bala/viz/Airbnb2019_Dashboard/Dashboard1",
      image: "/tablue.webp"
    },
  ];

  // Sample gallery images - replace with your actual images
  const galleryImages = [
    { type: "image", src: "/omi.JPEG" },
    { type: "image", src: "/IMG_9371.webp" },
    { type: "video", src: "https://res.cloudinary.com/dsrquoqqm/video/upload/v1787773057/IMG_6416_gpkx6i.mov" },
  ];



  return (
    <div className="min-h-screen bg-black text-gray-100">
      {/* Navigation */}
      {/* Navigation */}
      <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <div className="bg-gray-900/60 backdrop-blur-lg border border-white/10 rounded-full px-8 py-3 flex items-center gap-8 shadow-2xl">
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-sm font-medium hover:text-blue-400 transition-colors">About</a>
            <a href="#research" className="text-sm font-medium hover:text-blue-400 transition-colors">Research</a>
            <a href="#experience" className="text-sm font-medium hover:text-blue-400 transition-colors">Experience</a>
            <a href="#projects" className="text-sm font-medium hover:text-blue-400 transition-colors">Projects</a>
            <a href="#contact" className="text-sm font-medium hover:text-blue-400 transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button - simplified for pill layout */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <XCircle size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>

        {/* Mobile Navigation - absolute positioning relative to top */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-4 right-4 bg-gray-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-4 z-[60]">
            <a href="#about" className="text-lg font-medium hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#research" className="text-lg font-medium hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>Research</a>
            <a href="#experience" className="text-lg font-medium hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>Experience</a>
            <a href="#projects" className="text-lg font-medium hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="#contact" className="text-lg font-medium hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-8 md:pb-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-2">
          <div className="flex-1">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 font-[family-name:var(--font-display)]">
              Hi, I&apos;m <span className="text-blue-400">Roneet Bala</span>
            </h1>
            <p className="text-xl text-gray-300 mb-3 min-h-[1.75rem]">
              <TypedRoles />
            </p>
            <p className="text-base text-gray-400 mb-6 max-w-xl leading-relaxed">
              I build reliable, automated data infrastructure &mdash; from Kafka streams to
              PostgreSQL &amp; Neo4j &mdash; and ship the apps that sit on top of it.
              M.Tech Data Engineering @ SRM.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/r0neet" className="p-2 hover:text-blue-400 transition-colors">
                <GithubIcon size={24} />
              </a>
              <a href="https://www.linkedin.com/in/roneetbala/" className="p-2 hover:text-blue-400 transition-colors">
                <LinkedinIcon size={24} />
              </a>
              <a href="mailto:roneetbala2002@gmail.com" className="p-2 hover:text-blue-400 transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center overflow-hidden mt-6 md:mt-0">
            <Image
              src="/hero.webp"
              alt="Your Profile"
              className="rounded-2xl w-full h-auto md:max-w-md object-cover shadow-2xl"
              width={700}
              height={700}
              priority
              quality={85}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Cover Demo Section */}
        <div className="mt-10 md:mt-20">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-semibold max-w-7xl mx-auto text-center mt-6 relative z-20 py-4 md:py-6 text-white font-[family-name:var(--font-display)]">
            Turning raw streams <br /> into <Cover className="text-blue-400">real-time insight</Cover>
          </h1>
        </div>
      </section>

      <LazySection fallback={
        <div className="pt-0 md:pt-8 w-full">
          <div className="block md:hidden min-h-[90vh] py-4" />
          <div className="hidden md:block min-h-[200vh]" />
        </div>
      }>
        <Suspense fallback={
          <div className="pt-0 md:pt-8 w-full">
            <div className="block md:hidden min-h-[90vh] py-4" />
            <div className="hidden md:block min-h-[200vh]" />
          </div>
        }>
          <div className="pt-0 md:pt-8">
            <MacbookScrollDemo />
          </div>
        </Suspense>
      </LazySection>

      {/* Bento Grid Section */}
      <section id="about" className="py-10 md:py-16 bg-black px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 text-gray-200">
          
          {/* Left Column */}
          <div className="bg-[#0f0f11] rounded-2xl p-6 lg:p-8 flex flex-col justify-between border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-black mb-6 tracking-tighter uppercase leading-tight font-[family-name:var(--font-display)] text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
                Let&apos;s Build Systems That Work
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">
                Hi, I&apos;m Roneet Bala aka OMI &mdash; a data engineer who started out building web apps and never stopped.
                These days I&apos;m pursuing an M.Tech in Data Engineering at SRM, streaming events through Kafka and arguing with
                query planners in PostgreSQL and Neo4j. Beyond the code, I&apos;m a big fan of Marvel, Bitcoin and the stock
                market &mdash; which is exactly how a research paper on spoofing detection happened &mdash; and you&apos;ll
                find me scuba diving whenever I can get underwater. Let&apos;s connect!
              </p>
            </div>
            
            <div className="relative z-10 mt-auto">
              <div className="w-full h-48 md:h-56 rounded-xl bg-zinc-800 overflow-hidden border border-white/10 relative mb-8">
                <Image src="/IMG_9371.webp" alt="Graduation" layout="fill" className="object-cover object-center" />
              </div>
              <a href="#contact" className="inline-flex items-center justify-center bg-white text-black font-semibold text-xs md:text-sm tracking-widest uppercase px-6 py-3 rounded-full hover:bg-gray-200 transition-colors w-full sm:w-auto">
                Let&apos;s Work Together
              </a>
            </div>
          </div>

          {/* Middle Column */}
          <div className="bg-[#0f0f11] rounded-2xl p-6 lg:p-8 flex flex-col justify-between border border-white/5 shadow-2xl relative overflow-hidden group min-h-[450px]">
            <div className="relative z-10 flex justify-between items-start mb-12">
              <a href="/Roneet_Bala_Resume.pdf" download className="text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-widest border-b border-gray-700 pb-1 font-mono">Download CV</a>
              <div className="w-12 h-12 rounded-full bg-zinc-800 border border-white/10 overflow-hidden flex-shrink-0 relative">
                <Image src="/omi.JPEG" alt="Avatar" fill sizes="48px" className="object-cover" />
              </div>
            </div>
            
            <div className="relative z-10 flex-1 flex items-center justify-center py-10 w-full">
              <h2 className="text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-light tracking-tight text-center w-full flex justify-center items-center">
                <span className="font-serif italic text-white pr-1 md:pr-2">C</span>
                <span className="font-sans font-black tracking-tighter text-white">ONN</span>
                <span className="font-serif italic text-white px-1 md:px-2">E</span>
                <span className="font-sans font-black tracking-tighter text-white">CTION</span>
              </h2>
            </div>
            
            <div className="relative z-10 mt-auto w-full">
              <div className="flex text-[10px] md:text-xs uppercase tracking-widest text-gray-500 mb-2 font-mono items-center">
                <span className="w-20 md:w-24">Socials</span>
                <div className="flex-1 border-t border-gray-800 mx-2 md:mx-4"></div>
                <div className="flex flex-col gap-2 text-right">
                  <a href="https://linkedin.com/in/roneetbala" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
                  <a href="https://github.com/r0neet" target="_blank" className="hover:text-white transition-colors">GitHub</a>
                  <a href="https://twitter.com/roneetbala" target="_blank" className="hover:text-white transition-colors">X (Twitter)</a>
                  <a href="mailto:roneetbala2002@gmail.com" className="hover:text-white transition-colors">Email</a>
                </div>
              </div>
              <div className="mt-8 border-t border-white/10 pt-4 overflow-hidden w-full relative">
                <div className="animate-marquee whitespace-nowrap text-[10px] text-gray-600 tracking-[0.2em] uppercase">
                  Kafka → PostgreSQL → Neo4j → React · Data that shows up on time · Kafka → PostgreSQL → Neo4j → React · Data that shows up on time ·
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="bg-[#0f0f11] rounded-2xl p-6 lg:p-8 flex flex-col justify-between border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tl from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 flex justify-between items-start mb-8 text-[10px] md:text-xs text-gray-500 uppercase tracking-widest font-mono">
              <div className="flex flex-col gap-1">
                <span className="text-white font-sans font-bold">Roneet Bala</span>
                <span>Client Work / Freelance</span>
              </div>
              <a href="#projects" className="hover:text-white transition-colors flex items-center gap-2 border-b border-transparent hover:border-white pb-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                Projects
              </a>
            </div>

            <div className="relative z-10 mb-2 mt-auto">
              <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tighter uppercase font-[family-name:var(--font-display)] text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                See Andaman
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6">
                A tourism and ferry-booking website I built in React for a travel business in the Andaman Islands &mdash; one of my freelance builds alongside the Core 9 Luxury Gym platform.
              </p>
              
              <div className="w-full h-48 md:h-56 rounded-xl bg-zinc-800 overflow-hidden border border-white/10 relative group-hover:border-white/20 transition-colors shadow-inner">
                {galleryImages[2]?.type === "video" ? (
                  <video
                    autoPlay loop muted playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={galleryImages[2].src} type="video/mp4" />
                  </video>
                ) : (
                  <Image src={galleryImages[2]?.src || "/anda.webp"} alt="Project" fill className="object-cover" />
                )}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-md text-[9px] text-white uppercase tracking-[0.2em] border border-white/20 font-bold">Full Stack</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TerminalAbout />

      {/* Resume Badge Section */}
      <section className="py-12 bg-black px-6 md:px-12 lg:px-24">
        <div className="flex flex-col items-start w-full max-w-4xl mx-auto">
          {/* Badge at the top left */}
          <div className="mb-8">
            <a href="/Roneet_Bala_Resume.pdf" download className="inline-block cursor-pointer transform hover:scale-105 transition-transform duration-300">
              <ImagesBadge
                text="here is my resume!"
                folderSize={{ width: 64, height: 48 }}
                teaserImageSize={{ width: 40, height: 28 }}
                hoverImageSize={{ width: 96, height: 64 }}
                hoverTranslateY={-60}
                hoverSpread={35}
                images={[
                  "https://assets.aceternity.com/pro/agenforce-1.webp",
                  "https://assets.aceternity.com/pro/agenforce-2.webp",
                  "https://assets.aceternity.com/pro/agenforce-3.webp",
                ]}
              />
            </a>
          </div>

          {/* Context below the badge */}
          <div className="text-zinc-300 font-serif space-y-5 text-lg md:text-xl leading-relaxed max-w-2xl border-l-4 border-zinc-700 pl-6 py-2">
            <p className="italic">
              Ah, the resume. The mythical one-pager that attempts to distill years of caffeine-fueled coding, late-night debugging, and triumphant deployments into a few bullet points. 
            </p>
            <p>
              Inside this delightfully yellow folder lies a carefully curated list of my finest professional achievements. Feel free to download, scrutinize, and marvel at my journey. And if you happen to spot a typo... just know it&apos;s a highly sophisticated, avant-garde design choice.
            </p>
          </div>
        </div>
      </section>

      <BeyondCode />

      {/* Hero Scroll Gallery Section - lazy loaded */}
      <div id="gallery" />
      <LazySection fallback={<div className="h-[48rem] md:h-[60rem] w-full" />}>
        <Suspense fallback={<div className="h-[48rem] md:h-[60rem] w-full" />}>
          <HeroScrollDemo />
        </Suspense>
      </LazySection>

      <div className="max-w-5xl mx-auto px-6 my-8 md:my-16">
        <div className="text-gray-400 text-center text-base md:text-lg leading-relaxed mb-6 md:mb-8 max-w-3xl mx-auto font-medium">
          <p>When I&apos;m not staring at query plans, I&apos;m behind a camera.</p>
          <p>I&apos;m a beginner photographer chasing angles, light and small moments &mdash;</p>
          <p>the same curiosity that makes me poke at data until it tells a story.</p>
        </div>
      </div>

      {/*key components*/}

      {/* Key Components Section */}
      <section className="py-12 md:py-24 relative overflow-hidden bg-black">
        {/* Futuristic Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <h2 className="px-4 text-4xl md:text-6xl lg:text-7xl font-black text-center mb-8 md:mb-16 tracking-tighter relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-500/50 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] uppercase">
          My Stack
        </h2>

        {/* Transparent Plates with Infinite Scroll */}
        <div className="relative flex overflow-x-hidden">
          <div className="py-6 md:py-12 animate-marquee whitespace-nowrap flex gap-8 [will-change:transform]">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-8 px-4 shrink-0">
                {[
                  // Data & streaming
                  { name: "Apache Kafka", icon: "apachekafka/apachekafka-original", invert: true },
                  { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
                  { name: "Neo4j", icon: "neo4j/neo4j-original" },
                  { name: "Redis", icon: "redis/redis-original" },
                  { name: "Python", icon: "python/python-original" },
                  { name: "Pandas", icon: "pandas/pandas-original" },
                  { name: "NumPy", icon: "numpy/numpy-original" },
                  { name: "Jupyter", icon: "jupyter/jupyter-original" },
                  { name: "MySQL", icon: "mysql/mysql-original" },
                  { name: "SQLite", icon: "sqlite/sqlite-original" },
                  { name: "Supabase", icon: "supabase/supabase-original" },
                  // DevOps
                  { name: "Docker", icon: "docker/docker-original" },
                  { name: "Kubernetes", icon: "kubernetes/kubernetes-original" },
                  { name: "GitHub", icon: "github/github-original", invert: true },
                  // Backend
                  { name: "Django", icon: "django/django-plain", invert: true },
                  { name: "Spring Boot", icon: "spring/spring-original" },
                  { name: "Java", icon: "java/java-original" },
                  // Frontend
                  { name: "TypeScript", icon: "typescript/typescript-original" },
                  { name: "JavaScript", icon: "javascript/javascript-original" },
                  { name: "React", icon: "react/react-original" },
                  { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
                ].map((tech, index) => (
                  <div
                    key={index}
                    className="relative group bg-[#0A0A0F]/80 backdrop-blur-xl border border-blue-500/20 px-6 py-4 rounded-full text-blue-50 font-mono text-sm tracking-widest uppercase transition-all duration-500 hover:-translate-y-1 hover:border-blue-400/60 hover:bg-blue-900/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:text-blue-200 overflow-hidden cursor-default inline-flex items-center gap-3 w-fit shrink-0"
                  >
                    {/* Hover light sweep effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out" />
                    
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}.svg`}
                      alt={tech.name}
                      width={28}
                      height={28}
                      className={`relative z-10 w-7 h-7 object-contain flex-shrink-0 ${tech.invert ? "invert" : ""}`}
                    />
                    <span className="relative z-10">{tech.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section id="what-i-do" className="py-12 md:py-24 bg-[#050505] text-white overflow-hidden font-sans">

        {/* Massive Header */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-12 flex justify-end">
          <h2 className="text-6xl md:text-8xl lg:text-[11rem] leading-[0.8] font-light tracking-tighter text-right flex items-center justify-end w-full">
            <span className="font-sans font-black">WH</span>
            <span className="font-serif italic font-light mx-[-0.02em] px-1 md:px-2 tracking-normal">A</span>
            <span className="font-sans font-black">T</span>
            <span className="w-[0.25em]" aria-hidden />
            <span className="font-sans font-black">I</span>
            <span className="w-[0.25em]" aria-hidden />
            <span className="font-sans font-black">D</span>
            <span className="font-serif italic font-light mx-[-0.02em] px-1 md:px-2 tracking-normal">O</span>
          </h2>
        </div>

        {/* 3-Column Grid */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Column 1: Avatar & About */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-12 font-mono">
                RONEET BALA &mdash; AKA OMI
              </div>

              {/* Big Circle Avatar */}
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-[#1a1a1a] mb-12 flex-shrink-0 relative overflow-hidden border border-white/5">
                <Image src="/omi.JPEG" alt="Roneet Bala" fill sizes="256px" className="object-cover" />
              </div>

              <div className="text-right text-[8px] md:text-[9px] text-gray-400 uppercase tracking-[0.3em] leading-loose mb-16 font-mono">
                DATA PIPELINES,<br/> STREAMING,<br/> DATABASES,<br/> BACKEND APIS,<br/> FULL-STACK WEB,<br/> ANALYTICS
              </div>
            </div>

            <div>
              <h3 className="text-4xl md:text-5xl font-sans font-black tracking-tighter text-right leading-[0.9] mb-12">
                D<span className="font-serif italic font-light tracking-normal px-1">A</span>TA <br/>
                ENGIN<span className="font-serif italic font-light tracking-normal px-1">E</span>ER
              </h3>

              <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-4">
                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono">
                  BANGALORE, IN
                </div>
                <a href="#projects" className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono flex items-center gap-2 hover:text-white transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                  Projects
                </a>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-20 h-24 bg-zinc-800 rounded-lg flex-shrink-0 relative overflow-hidden border border-white/5">
                  <Image src="/IMG_9371.webp" alt="Portrait" fill sizes="80px" className="object-cover opacity-70" />
                </div>
                <div>
                  <h4 className="text-2xl font-sans font-black tracking-tighter text-white mb-3">
                    AB<span className="font-serif italic font-light tracking-normal px-1">O</span>UT ME
                  </h4>
                  <p className="text-[10px] md:text-xs text-gray-400 leading-relaxed max-w-[220px]">
                    Data engineer with a software engineering background. I&apos;ve shipped platforms for the Indian Navy and real clients, and I&apos;m first author on a research paper benchmarking Neo4j vs PostgreSQL for market-spoofing detection.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-8 lg:p-10 flex flex-col justify-between">
            <h3 className="text-4xl md:text-5xl font-sans font-black tracking-tighter [word-spacing:0.2em] mb-12 text-white">
              H<span className="font-serif italic font-light tracking-normal px-1">O</span>W I HELP
            </h3>

            <div className="mb-12 border-b border-white/10 pb-8">
              <h4 className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-mono mb-4">SERVICES</h4>
              <p className="text-[10px] md:text-xs text-gray-400 leading-relaxed max-w-[280px]">
                From the event stream to the screen &mdash; I design data infrastructure that stays reliable under load, and build the products people actually use on top of it.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-12">
              {[
                {
                  n: "001",
                  title: "DATA PIPELINES",
                  items: ["Kafka event ingestion", "Real-time stream processing", "Automated, resumable jobs", "Docker & Kubernetes"],
                },
                {
                  n: "002",
                  title: "DATABASES",
                  items: ["PostgreSQL, Neo4j, Redis", "Schema & graph modeling", "SQL & Cypher query tuning", "Benchmarking & profiling"],
                },
                {
                  n: "003",
                  title: "BACKEND & APIS",
                  items: ["Django REST Framework", "JWT authentication", "Spring Boot services", "Clean REST/JSON contracts"],
                },
                {
                  n: "004",
                  title: "FRONTEND & ANALYTICS",
                  items: ["React + TypeScript apps", "Tailwind UI systems", "Tableau dashboards", "Pandas / NumPy EDA"],
                },
              ].map((service) => (
                <div key={service.n}>
                  <div className="text-[8px] text-gray-600 font-mono mb-4">{service.n}</div>
                  <h5 className="text-[11px] font-bold text-white tracking-[0.1em] uppercase mb-4">{service.title}</h5>
                  <ul className="text-[9px] md:text-[10px] text-gray-500 leading-relaxed space-y-2">
                    {service.items.map((item, i) => (
                      <li key={item}>{String(i + 1).padStart(2, "0")}. {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Why Me & Works */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-20">
                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono">
                  RONEET BALA
                </div>
                <a href="#contact" className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono flex items-center gap-2 hover:text-white transition-colors border-b border-transparent hover:border-gray-500 pb-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                  Contact
                </a>
              </div>

              <h3 className="text-4xl md:text-5xl font-sans font-black tracking-tighter text-right mb-16 text-white">
                WHY M<span className="font-serif italic font-light tracking-normal px-1">E</span>?
              </h3>

              {/* Word Cloud Area */}
              <div className="relative h-64 w-full mb-12 border-y border-white/5 py-4">
                <span className="absolute top-4 left-4 text-xl font-light text-gray-400 tracking-widest uppercase">
                  <sup className="text-[7px] mr-1 text-gray-600">[1]</sup>RELIABLE
                </span>
                <span className="absolute top-16 right-0 text-2xl font-serif italic text-white">
                  <sup className="text-[7px] mr-1 text-gray-600">[2]</sup>BENCHMARKED
                </span>
                <span className="absolute top-32 left-0 text-2xl font-black tracking-tighter text-gray-200 uppercase">
                  <sup className="text-[7px] mr-1 text-gray-600">[3]</sup>END-TO-END
                </span>
                <span className="absolute top-48 right-4 text-xl font-bold tracking-tight text-gray-500 uppercase">
                  <sup className="text-[7px] mr-1 text-gray-600">[4]</sup>AUTOMATED
                </span>
                <span className="absolute bottom-4 left-4 text-xl font-light text-gray-600 tracking-widest uppercase">
                  RESEARCH-BACKED
                </span>

                {/* tiny text blocks */}
                <p className="absolute top-4 right-32 w-32 text-[6px] text-gray-500 leading-relaxed text-right font-mono">
                  I measure before I claim: latency, throughput and resource use across 12 datasets of 100K&ndash;1M events.
                </p>
                <p className="absolute bottom-16 right-0 w-24 text-[6px] text-gray-500 leading-relaxed text-right font-mono">
                  Comfortable from the Kafka topic all the way to the React component.
                </p>
              </div>
            </div>

            <a href="#projects" className="flex justify-between items-end mt-auto group">
              <div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono mb-6">
                  SCROLL TO PROJECTS
                </div>
                <h4 className="text-3xl font-sans font-black tracking-tighter text-white uppercase leading-none">
                  SELECTED<br/>
                  <span className="font-serif italic font-light tracking-normal pl-4">WORKS</span>
                </h4>
              </div>
              <div className="w-28 h-36 bg-zinc-800 rounded-lg flex-shrink-0 relative overflow-hidden border border-white/5">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <Image src="/tablue.webp" alt="Selected work" fill sizes="112px" className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
              </div>
            </a>
          </div>

        </div>
      </section>

      <ResearchSpotlight />

      <ExperienceTimeline />

      {/* Worked With Section */}
      <section className="py-12 md:py-24 relative overflow-hidden bg-black">
        <h2 className="px-4 text-4xl md:text-6xl lg:text-7xl font-black text-center mb-8 md:mb-16 tracking-tighter relative z-10 text-white uppercase">
          WORKED WITH
        </h2>
        <CarouselDemo />
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="px-4 text-4xl md:text-6xl lg:text-7xl font-black text-center mb-8 md:mb-16 tracking-tighter relative z-10 text-white uppercase">
            Projects
          </h2>
          <LiveTrackingDemo />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <CometCard key={index}>
                <div
                  className="card flex flex-col items-stretch rounded-[16px] border border-gray-700 bg-[#2C2E33] p-2 saturate-0 md:p-4 h-full"
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className="mx-2 flex-1">
                    <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-[16px] flex gap-2">
                      {project.images ? (
                        project.images.map((img, i) => (
                          <div key={i} className="relative flex-1 h-full rounded-[8px] overflow-hidden">
                            <Image
                              width={800}
                              height={600}
                              className="w-full h-full bg-[#000000] object-cover contrast-75"
                              alt={`${project.title} ${i + 1}`}
                              src={img}
                              sizes="(max-width: 768px) 50vw, 16vw"
                              loading="lazy"
                              quality={70}
                              style={{
                                boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                              }}
                            />
                          </div>
                        ))
                      ) : !project.image ? (
                        // Generated cover: the project's stack as a mini pipeline
                        <div className="relative w-full h-full bg-[#0b0b0e] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] flex items-center justify-center p-4">
                          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] md:text-xs uppercase tracking-widest text-gray-200">
                            {project.tags.map((tag, i) => (
                              <span key={tag} className="flex items-center gap-2">
                                <span className="border border-white/25 bg-black/60 rounded-md px-2.5 py-1.5">{tag}</span>
                                {i < project.tags.length - 1 && <span className="text-gray-500">→</span>}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="relative w-full h-full">
                          <Image
                            width={800}
                            height={600}
                            className="w-full h-full bg-[#000000] object-cover contrast-75"
                            alt={project.title}
                            src={project.image}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            loading="lazy"
                            quality={70}
                            style={{
                              boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-mono uppercase tracking-widest text-gray-300 border border-white/15 rounded-full px-2.5 py-1">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm font-mono mt-auto pt-2"
                      >
                        View Project <Link2 size={14} className="ml-1" />
                      </a>
                    ) : (
                      <a
                        href="#contact"
                        className="inline-flex items-center text-gray-400 hover:text-white text-sm font-mono mt-auto pt-2"
                      >
                        Ask me for a walkthrough →
                      </a>
                    )}
                  </div>
                </div>
              </CometCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden bg-gradient-to-b from-black to-gray-900/50 px-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-blue-500/5 blur-[120px] -z-10" />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 font-[family-name:var(--font-display)] tracking-tight">Get In Touch</h2>
            <p className="text-gray-400">Let&apos;s build something amazing together.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <IconMessageCircle className="text-blue-400" />
                  Contact Info
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-10 h-10 rounded-full bg-blue-400/10 flex items-center justify-center">
                      <IconMail size={20} className="text-blue-400" />
                    </div>
                    <span>roneetbala2002@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-10 h-10 rounded-full bg-blue-400/10 flex items-center justify-center">
                      <IconBrandLinkedin size={20} className="text-blue-400" />
                    </div>
                    <span>roneetbala</span>
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const data = {
                  name: (form.elements.namedItem('name') as HTMLInputElement).value,
                  email: (form.elements.namedItem('email') as HTMLInputElement).value,
                  message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
                };

                try {
                  const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                  });
                  if (res.ok) alert('Message sent successfully!');
                  else alert('Something went wrong. Please try again.');
                } catch (err) {
                  console.error(err);
                  alert('Error sending message');
                }
              }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl space-y-6"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Name</label>
                <input
                  name="name"
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-blue-400 outline-none transition-all placeholder:text-gray-600"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-blue-400 outline-none transition-all placeholder:text-gray-600"
                  placeholder="Your@email.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-blue-400 outline-none transition-all placeholder:text-gray-600 resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(59,130,246,0.5)]"
              >
                Send Message
                <IconSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400">
        <p>© {new Date().getFullYear()} RoneetBala. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
