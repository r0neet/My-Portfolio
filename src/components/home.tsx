"use client"
import { useState, lazy, Suspense, useRef, useEffect } from 'react';
import { MenuIcon, XCircle, Link2, Mail, LinkedinIcon, GithubIcon } from 'lucide-react';
import Image from 'next/image';
import { CarouselDemo } from './carousel-demo';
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

  // Sample projects data - replace with your actual projects
  const projects = [
    {
      title: "TikTok data set data analysis",
      description: "A predictive model that can determine whether a video contains a claim or offers an opinion.",
      tags: ["React", "Node.js", "MongoDB"],
      link: "https://coursera.org/share/cf6b9ae39a0dfcb9b3df99038e2beacd",
      images: ["/eda.webp", "/eda2.webp"],
      image: ""
    },
    {
      title: "space runner",
      description: "if you are bored so far play a game i build using react !",
      tags: ["Next.js", "Tailwind", "Firebase"],
      link: "https://space-runner-roan.vercel.app/",
      image: "/space_runner.webp"
    },
    {
      title: "Airbnb Dashboard",
      description: "A Data visualization of the Airbnb dataset.",
      tags: ["TypeScript", "GraphQL", "PostgreSQL"],
      link: "https://public.tableau.com/app/profile/roneet.bala/viz/Airbnb2019_Dashboard/Dashboard1",
      image: "/tablue.webp"
    },
  ];

  // Sample gallery images - replace with your actual images
  const galleryImages = [
    { type: "image", src: "/image.webp" },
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
            <p className="text-xl text-gray-400 mb-6">
              Full Stack Developer | Creating digital experiences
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
            Build amazing websites <br /> at <Cover className="text-blue-400">warp speed</Cover>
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
                Let&apos;s Create Design That Works
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">
                Hi, I&apos;m Roneet Bala Aka OMI, a Freshly Graduated Coder with a passion for creating and designing since my childhood.
                Whether it&apos;s building innovative digital solutions or designing intuitive experiences, I&apos;ve always been drawn to the creative process.
                Beyond coding, I&apos;m a big fan of Marvel, Bitcoin, and stock trading. Let&apos;s connect and see how we can collaborate!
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
                <Image src="/image.webp" alt="Avatar" layout="fill" className="object-cover" />
              </div>
            </div>
            
            <div className="relative z-10 flex-1 flex items-center justify-center py-10 w-full">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-center w-full flex justify-center items-center">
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
                  Let&apos;s make a design users choose to stay. Let&apos;s make a design users choose to stay. Let&apos;s make a design users choose to stay. 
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
                <span>Portfolio / Featured</span>
              </div>
              <a href="#projects" className="hover:text-white transition-colors flex items-center gap-2 border-b border-transparent hover:border-white pb-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                Menu
              </a>
            </div>
            
            <div className="relative z-10 mb-2 mt-auto">
              <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tighter uppercase font-[family-name:var(--font-display)] text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                See Andamans
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6">
                A showcase of my recent projects, from innovative digital solutions to intuitive user experiences. Focused on clean code and premium aesthetics.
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
                  <Image src={galleryImages[2]?.src || "/image.webp"} alt="Project" layout="fill" className="object-cover" />
                )}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-md text-[9px] text-white uppercase tracking-[0.2em] border border-white/20 font-bold">Full Stack</div>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      {/* Hero Scroll Gallery Section - lazy loaded */}
      <LazySection fallback={<div className="h-[48rem] md:h-[60rem] w-full" />}>
        <Suspense fallback={<div className="h-[48rem] md:h-[60rem] w-full" />}>
          <HeroScrollDemo />
        </Suspense>
      </LazySection>

      <div className="max-w-5xl mx-auto px-6 my-8 md:my-16">
        <div className="text-gray-400 text-center text-base md:text-lg leading-relaxed mb-6 md:mb-8 max-w-3xl mx-auto font-medium">
          <p>A beginner photographer sees the world with curiosity and creativity.</p>
          <p>They experiment with angles, light, and moments to improve every day.</p>
          <p>Each photograph becomes a step toward mastering the art of storytelling.</p>
          <p>Mistakes turn into lessons, helping them discover their unique style.</p>
          <p>With passion behind the lens, every click captures a new experience.</p>
        </div>
      </div>

      {/*key components*/}

      {/* Key Components Section */}
      <section className="py-12 md:py-24 relative overflow-hidden bg-black">
        {/* Futuristic Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <h2 className="px-4 text-4xl md:text-6xl lg:text-7xl font-black text-center mb-8 md:mb-16 tracking-tighter relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-500/50 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] uppercase">
          My Key Components
        </h2>

        {/* Transparent Plates with Infinite Scroll */}
        <div className="relative flex overflow-x-hidden">
          <div className="py-6 md:py-12 animate-marquee whitespace-nowrap flex gap-8 [will-change:transform]">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-8 px-4 shrink-0">
                {[
                  { name: "Swift", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg" },
                  { name: "SwiftUI", icon: "https://developer.apple.com/assets/elements/icons/swiftui/swiftui-96x96_2x.png" },
                  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
                  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
                  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
                  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                  { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
                  { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
                  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                  { name: "SQLite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" },
                  { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
                  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
                  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
                  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
                  { name: "Xcode", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xcode/xcode-original.svg" },
                  { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
                  { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
                  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
                  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                  { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
                  { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
                ].map((tech, index) => (
                  <div
                    key={index}
                    className="relative group bg-[#0A0A0F]/80 backdrop-blur-xl border border-blue-500/20 px-6 py-4 rounded-full text-blue-50 font-mono text-sm tracking-widest uppercase transition-all duration-500 hover:-translate-y-1 hover:border-blue-400/60 hover:bg-blue-900/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:text-blue-200 overflow-hidden cursor-default inline-flex items-center gap-3 w-fit shrink-0"
                  >
                    {/* Hover light sweep effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out" />
                    
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      width={28}
                      height={28}
                      className="relative z-10 w-7 h-7 object-contain flex-shrink-0"
                    />
                    <span className="relative z-10">{tech.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prototype / What I Do Section */}
      <section className="py-12 md:py-24 bg-[#050505] text-white overflow-hidden font-sans">
        
        {/* Massive Header */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-12 flex justify-end">
          <h2 className="text-6xl md:text-8xl lg:text-[11rem] leading-[0.8] font-light tracking-tighter text-right flex items-center justify-end w-full">
            <span className="font-sans font-black">PR</span>
            <span className="font-serif italic font-light mx-[-0.02em] px-1 md:px-2 tracking-normal">O</span>
            <span className="font-sans font-black">T</span>
            <span className="font-serif italic font-light mx-[-0.02em] px-1 md:px-2 tracking-normal">O</span>
            <span className="font-sans font-black">T</span>
            <span className="font-serif italic font-light mx-[-0.02em] px-1 md:px-2 tracking-normal">Y</span>
            <span className="font-sans font-black">PE</span>
          </h2>
        </div>

        {/* 3-Column Grid */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Column 1: Avatar & About */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-12 font-mono">
                HRACHOVA DARYNA
              </div>
              
              {/* Big Circle Avatar */}
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-[#1a1a1a] mb-12 flex-shrink-0 relative overflow-hidden border border-white/5">
                <Image src="/omi.JPEG" alt="Avatar" layout="fill" className="object-cover" />
              </div>
              
              <div className="text-right text-[8px] md:text-[9px] text-gray-400 uppercase tracking-[0.3em] leading-loose mb-16 font-mono">
                UI/UX DESIGN,<br/> WEB DESIGN,<br/> BRANDING DESIGN,<br/> CREATIVE,<br/> GRAPHIC DESIGN,<br/> STRATEGY RESEARCH
              </div>
            </div>
            
            <div>
              <h3 className="text-4xl md:text-5xl font-sans font-black tracking-tighter text-right leading-[0.9] mb-12">
                UI/UX PR<span className="font-serif italic font-light tracking-normal px-1">O</span>DUCT <br/>
                D<span className="font-serif italic font-light tracking-normal px-1">E</span>SIGN<span className="font-serif italic font-light tracking-normal pl-1">E</span>R
              </h3>
              
              <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-4">
                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono">
                  HRACHOVA DARYNA
                </div>
                <a href="#menu" className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono flex items-center gap-2 hover:text-white transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                  Menu
                </a>
              </div>
              
              <div className="flex gap-6 items-start">
                <div className="w-20 h-24 bg-zinc-800 rounded-lg flex-shrink-0 relative overflow-hidden border border-white/5">
                  <Image src="/IMG_9371.webp" alt="Portrait" layout="fill" className="object-cover opacity-70" />
                </div>
                <div>
                  <h4 className="text-2xl font-sans font-black tracking-tighter text-white mb-3">
                    AB<span className="font-serif italic font-light tracking-normal px-1">O</span>UT ME
                  </h4>
                  <p className="text-[10px] md:text-xs text-gray-400 leading-relaxed max-w-[200px]">
                    UI/UX Product Designer with 5+ years of experience, evolving from graphic and branding design to leading product-focused solutions. I combine design, strategy, and research to deliver impactful, user-centered digital products.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: What I Do */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-8 lg:p-10 flex flex-col justify-between">
            <h3 className="text-4xl md:text-5xl font-sans font-black tracking-tighter mb-12 flex items-center text-white">
              WH<span className="font-serif italic font-light tracking-normal px-1">A</span>T I D<span className="font-serif italic font-light tracking-normal pl-1">O</span>
            </h3>
            
            <div className="mb-12 border-b border-white/10 pb-8">
              <h4 className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-mono mb-4">SERVICES</h4>
              <p className="text-[10px] md:text-xs text-gray-400 leading-relaxed max-w-[280px]">
                Our approach goes beyond visuals &mdash; we design strategic, user-focused experiences that strengthen your brand and set it apart in the market.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-x-6 gap-y-12">
              {/* Service 1 */}
              <div>
                <div className="text-[8px] text-gray-600 font-mono mb-4">001</div>
                <h5 className="text-[11px] font-bold text-white tracking-[0.1em] uppercase mb-4">UI/UX DESIGN</h5>
                <ul className="text-[9px] md:text-[10px] text-gray-500 leading-relaxed space-y-2">
                  <li>01. User research & product discovery</li>
                  <li>02. User flows and interaction logic</li>
                  <li>03. Information architecture</li>
                  <li>04. Wireframing and low-fidelity concepts</li>
                </ul>
              </div>
              
              {/* Service 2 */}
              <div>
                <div className="text-[8px] text-gray-600 font-mono mb-4">002</div>
                <h5 className="text-[11px] font-bold text-white tracking-[0.1em] uppercase mb-4">WEB DESIGN</h5>
                <ul className="text-[9px] md:text-[10px] text-gray-500 leading-relaxed space-y-2">
                  <li>01. Website structure and logic</li>
                  <li>02. Wireframes for landing pages</li>
                  <li>03. High-fidelity UI design in Figma</li>
                  <li>04. Responsive design (desktop, tablet, mobile)</li>
                </ul>
              </div>

              {/* Service 3 */}
              <div>
                <div className="text-[8px] text-gray-600 font-mono mb-4">003</div>
                <h5 className="text-[11px] font-bold text-white tracking-[0.1em] uppercase mb-4">BRANDING DESIGN</h5>
                <ul className="text-[9px] md:text-[10px] text-gray-500 leading-relaxed space-y-2">
                  <li>01. Brand strategy and positioning</li>
                  <li>02. Logo design and visual identity</li>
                  <li>03. Typography and color systems</li>
                  <li>04. Brand guidelines and documentation</li>
                </ul>
              </div>

              {/* Service 4 */}
              <div>
                <div className="text-[8px] text-gray-600 font-mono mb-4">004</div>
                <h5 className="text-[11px] font-bold text-white tracking-[0.1em] uppercase mb-4">CREATIVE</h5>
                <ul className="text-[9px] md:text-[10px] text-gray-500 leading-relaxed space-y-2">
                  <li>01. Concept development and visual storytelling</li>
                  <li>02. Art direction across product and marketing</li>
                  <li>03. Campaign ideas with strong emotional impact</li>
                  <li>04. Creative direction for brand presence</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Column 3: Why Me & Works */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-20">
                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono">
                  HRACHOVA DARYNA
                </div>
                <a href="#menu" className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono flex items-center gap-2 hover:text-white transition-colors border-b border-transparent hover:border-gray-500 pb-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                  Menu
                </a>
              </div>
              
              <h3 className="text-4xl md:text-5xl font-sans font-black tracking-tighter text-right mb-16 text-white">
                WHY M<span className="font-serif italic font-light tracking-normal px-1">E</span>?
              </h3>
              
              {/* Word Cloud Area */}
              <div className="relative h-64 w-full mb-12 border-y border-white/5 py-4">
                <span className="absolute top-4 left-4 text-xl font-light text-gray-400 tracking-widest uppercase">
                  <sup className="text-[7px] mr-1 text-gray-600">[1]</sup>STRATEGIC
                </span>
                <span className="absolute top-16 right-0 text-2xl font-serif italic text-white">
                  <sup className="text-[7px] mr-1 text-gray-600">[2]</sup>INNOVATIVE
                </span>
                <span className="absolute top-32 left-0 text-2xl font-black tracking-tighter text-gray-200 uppercase">
                  <sup className="text-[7px] mr-1 text-gray-600">[3]</sup>PRODUCT-MINDED
                </span>
                <span className="absolute top-48 right-4 text-xl font-bold tracking-tight text-gray-500 uppercase">
                  <sup className="text-[7px] mr-1 text-gray-600">[4]</sup>IMPACT-DRIVEN
                </span>
                <span className="absolute bottom-4 left-4 text-xl font-light text-gray-600 tracking-widest uppercase">
                  BUSINESS-AWARE
                </span>
                
                {/* tiny text blocks */}
                <p className="absolute top-4 right-32 w-32 text-[6px] text-gray-500 leading-relaxed text-right font-mono">
                  Design decisions driven by business goals, not assumptions. Every interface is built to solve real problems and deliver measurable impact.
                </p>
                <p className="absolute bottom-16 right-0 w-24 text-[6px] text-gray-500 leading-relaxed text-right font-mono">
                  Understanding product-market fit, user needs, and business outcomes, not just aesthetics.
                </p>
              </div>
            </div>
            
            <div className="flex justify-between items-end mt-auto">
              <div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-mono mb-6">
                  HRACHOVA DARYNA
                </div>
                <h4 className="text-3xl font-sans font-black tracking-tighter text-white uppercase leading-none">
                  SELECTED<br/>
                  <span className="font-serif italic font-light tracking-normal pl-4">WORKS</span>
                </h4>
              </div>
              <div className="w-28 h-36 bg-zinc-800 rounded-lg flex-shrink-0 relative overflow-hidden border border-white/5 group">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <Image src="/tablue.webp" alt="Selected work" layout="fill" className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </div>

        </div>
      </section>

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
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                    <a
                      href={project.link}
                      className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm font-mono mt-2"
                    >
                      View Project <Link2 size={14} className="ml-1" />
                    </a>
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
