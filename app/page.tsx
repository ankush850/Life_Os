"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLifeStore } from "@/store/useLifeStore";
import { Mail, Flame, Terminal, Wallet, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 127.14 96.36"
    fill="currentColor"
    {...props}
  >
    <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.43-5c.87-.64,1.71-1.32,2.51-2a75.46,75.46,0,0,0,72.69,0c.8.7,1.64,1.38,2.51,2a68.43,68.43,0,0,1-10.43,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.07,48.24,122.56,25.42,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function LandingPage() {
  const { push } = useRouter();
  const isLoggedIn = useLifeStore((state) => state.settings.isLoggedIn);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    if (useLifeStore.persist.hasHydrated()) {
      setHasHydrated(true);
    } else {
      const unsubFinish = useLifeStore.persist.onFinishHydration(() => {
        setHasHydrated(true);
      });
      return () => unsubFinish();
    }
  }, []);

  // Redirect to dashboard if logged in
  useEffect(() => {
    if (hasHydrated && isLoggedIn) {
      push("/dashboard");
    }
  }, [hasHydrated, isLoggedIn, push]);

  if (!hasHydrated || isLoggedIn) {
    return (
      <div className="min-h-screen bg-[hsl(201_100%_13%)] text-white flex items-center justify-center font-mono">
        <div className="flex flex-col items-center gap-4">
          <div className="size-6 border border-white border-t-transparent rounded-full animate-spin"></div>
          <span className="text-[11px] uppercase tracking-[0.2em] animate-pulse">Entering Sanctuary...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[hsl(201_100%_13%)] text-white font-sans selection:bg-white/20 flex flex-col">

      {/* ------------------------------------- */}
      {/* FULLSCREEN LOOPING VIDEO BACKGROUND */}
      {/* ------------------------------------- */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
      </video>

      {/* ------------------------------------- */}
      {/* NAVIGATION */}
      {/* ------------------------------------- */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-8 py-6 flex items-center justify-between">
        {/* Logo */}
        <div
          className="text-3xl tracking-tight text-white cursor-pointer select-none"
          style={{ fontFamily: "'Instrument Serif', serif" }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          LIFE OS
        </div>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-sm text-foreground hover:text-foreground transition-colors font-medium"
          >
            Home
          </a>
          <a
            href="#studio"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Studio
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            About
          </a>
          <a
            href="#journal"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("journal")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Journal
          </a>
          <a
            href="#reach-us"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("reach-us")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Reach Us
          </a>
        </nav>

        {/* CTA */}
        <button
          onClick={() => push("/login?signup=true")}
          className="px-6 py-2.5 rounded-full text-sm font-medium transition-all liquid-glass hover:scale-[1.03]"
        >
          Begin Journey
        </button>
      </header>

      {/* ------------------------------------- */}
      {/* HERO COMPOSITION */}
      {/* ------------------------------------- */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col items-center text-center gap-6 mt-12 md:mt-24">

          <h1
            className="text-5xl sm:text-7xl md:text-8xl font-normal leading-[0.95] tracking-[-2.46px] text-white animate-fade-rise max-w-6xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Where <em className="not-italic text-muted-foreground">dreams</em> rise<br className="hidden sm:block" />
            through the <em className="not-italic text-muted-foreground">silence.</em>
          </h1>

          <p className="text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed mt-4 animate-fade-rise-delay font-medium tracking-wide">
            LifeOS is a personal operating system for thinkers, creators, builders, and ambitious individuals seeking clarity, focus, and meaningful progress.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 animate-fade-rise-delay-2">
            <button
              onClick={() => push("/login?signup=true")}
              className="liquid-glass rounded-full px-8 py-4 text-sm font-medium text-white hover:scale-[1.03] transition-all duration-300"
            >
              Begin Journey
            </button>

            <button
              onClick={() => push("/login")}
              className="liquid-glass rounded-full px-8 py-4 text-sm font-medium text-black hover:text-black/85 hover:scale-[1.03] transition-all duration-300"
            >
              Explore LifeOS
            </button>
          </div>

        </div>
      </main>

      {/* ------------------------------------- */}
      {/* STUDIO SECTION */}
      {/* ------------------------------------- */}
      <section
        id="studio"
        className="relative z-10 w-full max-w-6xl mx-auto px-8 py-24 mt-12 md:mt-24"
      >
        <div className="flex flex-col items-center text-center gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-[#D4AF7A]"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Our Ecosystem</span>
            <div className="h-[1px] w-8 bg-[#D4AF7A]/50"></div>
          </motion.div>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-normal leading-tight text-white tracking-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            The systems behind your growth.
          </h2>

          <p className="text-white/60 text-sm sm:text-base max-w-2xl leading-relaxed font-light">
            LifeOS combines focus management, engineering progression, financial intelligence, and planning into one unified workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1: Focus Engine */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="liquid-glass rounded-[2rem] p-8 md:p-10 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-500 group flex flex-col gap-6"
          >
            <div className="size-12 rounded-2xl bg-[#D4AF7A]/10 text-[#D4AF7A] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Flame size={24} />
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-normal text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Focus Engine</h3>
              <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
                Track deep work sessions, build consistency, and eliminate distractions with measurable focus metrics.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Engineering Mode */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="liquid-glass rounded-[2rem] p-8 md:p-10 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-500 group flex flex-col gap-6"
          >
            <div className="size-12 rounded-2xl bg-[#D4AF7A]/10 text-[#D4AF7A] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Terminal size={24} />
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-normal text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Engineering Mode</h3>
              <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
                Monitor DSA progress, language learning hours, computer science mastery, and unfinished learning commitments.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Financial Engine */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="liquid-glass rounded-[2rem] p-8 md:p-10 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-500 group flex flex-col gap-6"
          >
            <div className="size-12 rounded-2xl bg-[#D4AF7A]/10 text-[#D4AF7A] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Wallet size={24} />
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-normal text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Financial Engine</h3>
              <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
                Understand spending patterns, predict budget overruns, and maintain long-term financial discipline.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Planner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="liquid-glass rounded-[2rem] p-8 md:p-10 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-500 group flex flex-col gap-6"
          >
            <div className="size-12 rounded-2xl bg-[#D4AF7A]/10 text-[#D4AF7A] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Calendar size={24} />
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-normal text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Planner</h3>
              <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
                Capture tasks, organize projects, and execute your goals without friction.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------- */}
      {/* ABOUT SECTION */}
      {/* ------------------------------------- */}
      <section
        id="about"
        className="relative z-10 w-full max-w-6xl mx-auto px-8 py-14 mt-8 md:mt-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="liquid-glass rounded-[2.5rem] py-12 px-8 md:py-14 md:px-16 border border-white/10 flex flex-col gap-10"
        >
          {/* Section Header */}
          <div className="flex flex-col gap-4 text-left">
            <div className="inline-flex items-center gap-2 text-[#D4AF7A]">
              <span className="text-xs font-bold uppercase tracking-[0.2em]">About LifeOS</span>
              <div className="h-[1px] w-8 bg-[#D4AF7A]/50"></div>
            </div>
            <h2
              className="text-5xl md:text-6xl font-normal leading-tight text-white tracking-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Modern life is fragmented.
            </h2>
          </div>

          {/* Core Description Container */}
          <div
            className="flex flex-col gap-8 w-full max-w-[70%] text-white/70 text-sm md:text-base leading-relaxed font-light text-left"
            style={{ lineHeight: '1.8' }}
          >
            <p>
              Our goals live in one app. Tasks in another. Learning progress disappears into notebooks. Financial decisions are scattered across spreadsheets and statements.
            </p>
            <p className="text-white font-medium text-base md:text-lg">
              LifeOS was created to bring everything together.
            </p>
            <p>
              A personal operating system for ambitious individuals seeking clarity, focus, and measurable growth. By unifying productivity, learning, financial awareness, and planning into a single workspace, LifeOS turns scattered efforts into intentional progress.
            </p>
          </div>

          {/* Thin Gold Divider Line */}
          <div className="w-full h-[0.5px] bg-gradient-to-r from-transparent via-[#D4A45F]/20 to-transparent mt-8 mb-4"></div>

          {/* Integrated Philosophy Section */}
          <div className="relative w-full flex flex-col items-center justify-center gap-5 text-center py-4">
            {/* Subtle Star Particles (Low opacity) */}
            <svg className="absolute -top-2 left-[20%] size-2.5 text-[#D4A45F]/15 animate-pulse pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
            </svg>
            <svg className="absolute bottom-2 right-[20%] size-2 text-[#D4A45F]/20 animate-pulse pointer-events-none" fill="currentColor" viewBox="0 0 24 24" style={{ animationDelay: '1s' }}>
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
            </svg>

            {/* Gold Label */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#D4A45F]">
                THE PHILOSOPHY
              </span>
            </div>

            {/* Subheading (Elegant Serif in Soft Ivory) */}
            <p 
              className="text-lg md:text-xl font-light text-[#F5F2EA]/80 tracking-wide max-w-2xl"
              style={{ fontFamily: "'Cormorant Garamond', 'Instrument Serif', serif" }}
            >
              Because growth should not feel chaotic.
            </p>

            {/* Large Glowing Hero Statement */}
            <h3 
              className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#F5F2EA] to-[#D4A45F]/95 drop-shadow-[0_0_10px_rgba(212,164,95,0.1)] select-none leading-none mt-1"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              It should feel intentional.
            </h3>
          </div>
        </motion.div>
      </section>

      {/* ------------------------------------- */}
      {/* JOURNAL SECTION */}
      {/* ------------------------------------- */}
      <section
        id="journal"
        className="relative z-10 w-full max-w-6xl mx-auto px-8 py-24 mt-12 md:mt-24"
      >
        <div className="flex flex-col items-center text-center gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-[#D4AF7A]"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em]">JOURNAL</span>
            <div className="h-[1px] w-8 bg-[#D4AF7A]/50"></div>
          </motion.div>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-normal leading-tight text-white tracking-tight max-w-4xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            A collection of ideas, lessons, and reflections on focus, engineering, personal growth, and intentional living.
          </h2>

          <p className="text-white/60 text-sm sm:text-base max-w-2xl leading-relaxed font-light">
            Exploring the systems, habits, and decisions that shape meaningful progress—one day at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Card 1: Focus */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="liquid-glass rounded-[2rem] p-8 border border-white/5 hover:border-[#D4AF7A]/30 hover:bg-white/5 transition-all duration-500 group flex flex-col justify-between h-full gap-8 cursor-pointer"
          >
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF7A]">
                Focus
              </span>
              <h3 
                className="text-2xl font-normal text-white group-hover:text-[#D4AF7A] transition-colors duration-300 leading-tight"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                The Cost of Constant Context Switching
              </h3>
              <p className="text-white/60 text-sm leading-relaxed font-light">
                Why productivity isn&apos;t about doing more, but about protecting attention.
              </p>
            </div>
            <div className="text-xs font-medium text-[#D4AF7A] flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
              Read reflection <span>→</span>
            </div>
          </motion.div>

          {/* Card 2: Engineering */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="liquid-glass rounded-[2rem] p-8 border border-white/5 hover:border-[#D4AF7A]/30 hover:bg-white/5 transition-all duration-500 group flex flex-col justify-between h-full gap-8 cursor-pointer"
          >
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF7A]">
                Engineering
              </span>
              <h3 
                className="text-2xl font-normal text-white group-hover:text-[#D4AF7A] transition-colors duration-300 leading-tight"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Building Skill, Not Just Completing Courses
              </h3>
              <p className="text-white/60 text-sm leading-relaxed font-light">
                The difference between consuming knowledge and developing mastery.
              </p>
            </div>
            <div className="text-xs font-medium text-[#D4AF7A] flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
              Read reflection <span>→</span>
            </div>
          </motion.div>

          {/* Card 3: Growth */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="liquid-glass rounded-[2rem] p-8 border border-white/5 hover:border-[#D4AF7A]/30 hover:bg-white/5 transition-all duration-500 group flex flex-col justify-between h-full gap-8 cursor-pointer"
          >
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF7A]">
                Growth
              </span>
              <h3 
                className="text-2xl font-normal text-white group-hover:text-[#D4AF7A] transition-colors duration-300 leading-tight"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Progress Is Often Invisible Until It Isn&apos;t
              </h3>
              <p className="text-white/60 text-sm leading-relaxed font-light">
                Small daily actions compound into extraordinary long-term outcomes.
              </p>
            </div>
            <div className="text-xs font-medium text-[#D4AF7A] flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
              Read reflection <span>→</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------- */}
      {/* REACH US SECTION */}
      {/* ------------------------------------- */}
      <section
        id="reach-us"
        className="relative z-10 w-full max-w-5xl mx-auto px-8 py-20 mt-12 md:mt-24 mb-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="liquid-glass rounded-[2.5rem] p-8 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-12 border border-white/10"
        >
          <div className="flex flex-col gap-5 max-w-md text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-[#D4AF7A]">
              <div className="h-[1px] w-8 bg-[#D4AF7A]/50 hidden lg:block"></div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Connect with us</span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-normal leading-tight text-white tracking-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Reach Us
            </h2>
            <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
              Have questions, ideas, or feedback? Get in touch with Ankush across any of these platforms. We&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:max-w-xl">
            {/* GitHub Card */}
            <motion.a
              href="https://github.com/ankush850"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 group"
            >
              <div className="p-3.5 rounded-xl bg-white/5 text-white/70 group-hover:text-[#D4AF7A] group-hover:bg-white/10 transition-all duration-300">
                <GithubIcon className="size-[22px]" />
              </div>
              <div className="flex flex-col min-w-0 text-left">
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">GitHub</span>
                <span className="text-sm font-semibold text-white/80 group-hover:text-white truncate">ankush850</span>
              </div>
            </motion.a>

            {/* Discord Card */}
            <motion.a
              href="https://discord.com/users/874900645868625961"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 group"
            >
              <div className="p-3.5 rounded-xl bg-white/5 text-white/70 group-hover:text-[#D4AF7A] group-hover:bg-white/10 transition-all duration-300">
                <DiscordIcon className="size-[22px]" />
              </div>
              <div className="flex flex-col min-w-0 text-left">
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Discord</span>
                <span className="text-sm font-semibold text-white/80 group-hover:text-white truncate">ankush850</span>
              </div>
            </motion.a>

            {/* LinkedIn Card */}
            <motion.a
              href="https://www.linkedin.com/in/ankush-rawat-6bb006314/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 group"
            >
              <div className="p-3.5 rounded-xl bg-white/5 text-white/70 group-hover:text-[#D4AF7A] group-hover:bg-white/10 transition-all duration-300">
                <LinkedinIcon className="size-[22px]" />
              </div>
              <div className="flex flex-col min-w-0 text-left">
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">LinkedIn</span>
                <span className="text-sm font-semibold text-white/80 group-hover:text-white truncate">Ankush Rawat</span>
              </div>
            </motion.a>

            {/* Email Card */}
            <motion.a
              href="mailto:Ankushsinghrawat154@gmail.com"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 group"
            >
              <div className="p-3.5 rounded-xl bg-white/5 text-white/70 group-hover:text-[#D4AF7A] group-hover:bg-white/10 transition-all duration-300">
                <Mail size={22} />
              </div>
              <div className="flex flex-col min-w-0 text-left">
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Email</span>
                <span className="text-sm font-semibold text-white/80 group-hover:text-white truncate" title="Ankushsinghrawat154@gmail.com">
                  Ankush Singh
                </span>
              </div>
            </motion.a>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
