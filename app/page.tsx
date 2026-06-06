"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLifeStore } from "@/store/useLifeStore";
import { createClient } from "@/lib/supabase/client";
import { Mail, Flame, Terminal, Wallet, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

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
      const checkSession = async () => {
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          push("/dashboard");
        } else {
          // Stale login state
          useLifeStore.getState().updateSettings({ isLoggedIn: false });
        }
      };
      checkSession();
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
      {/* ABOUT SECTION (REDESIGNED GLASSMORPHISM) */}
      {/* ------------------------------------- */}
      <section
        id="about"
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 py-16 md:py-24 mt-8 md:mt-16 overflow-hidden"
      >


        {/* Dark Overlay to maintain text contrast */}
        <div className="absolute inset-0 bg-black/15 pointer-events-none -z-10" />

        {/* Starfield SVG overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-50 -z-10">
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10%" cy="15%" r="1" fill="#fff" opacity="0.8" className="animate-pulse" style={{ animationDuration: '3s' }} />
            <circle cx="30%" cy="25%" r="1.5" fill="#fff" opacity="0.6" />
            <circle cx="50%" cy="10%" r="1" fill="#fff" opacity="0.9" />
            <circle cx="70%" cy="30%" r="1.2" fill="#D4AF7A" opacity="0.7" className="animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }} />
            <circle cx="90%" cy="20%" r="1" fill="#fff" opacity="0.5" />
            <circle cx="15%" cy="45%" r="1.2" fill="#fff" opacity="0.7" />
            <circle cx="45%" cy="55%" r="1" fill="#fff" opacity="0.8" className="animate-pulse" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
            <circle cx="65%" cy="50%" r="1.5" fill="#fff" opacity="0.6" />
            <circle cx="85%" cy="60%" r="1.3" fill="#D4AF7A" opacity="0.8" />
            <circle cx="25%" cy="75%" r="1" fill="#fff" opacity="0.4" />
            <circle cx="55%" cy="85%" r="1.2" fill="#fff" opacity="0.9" className="animate-pulse" style={{ animationDuration: '5s' }} />
            <circle cx="75%" cy="70%" r="1" fill="#fff" opacity="0.6" />
            <circle cx="95%" cy="80%" r="1.5" fill="#fff" opacity="0.7" />
          </svg>
        </div>

        {/* Ambient Glowing Nebulae Layers */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#D4AF7A]/5 blur-[120px] pointer-events-none -z-10" />

        {/* Massive Glassmorphism Panel (85-90% Transparent, Frosted, Rounded Corners 40px) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-5xl mx-auto px-6 py-12 md:p-14 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
          style={{
            background: 'rgba(5, 15, 35, 0.15)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '40px',
          }}
        >
          {/* Soft Blue Ambient Glow around edges */}
          <div className="absolute inset-0 rounded-[40px] shadow-[0_0_80px_rgba(59,130,246,0.15)] pointer-events-none z-0" />

          {/* Left Column: Content */}
          <div className="w-full lg:w-7/12 flex flex-col gap-6 text-left relative z-10">
            <div className="flex flex-col gap-3">
              <div className="text-[#D4AF7A] text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-2">
                <span>ABOUT LIFEOS</span>
                <div className="h-[1px] w-6 bg-[#D4AF7A]/60"></div>
              </div>

              <h2
                className="text-4xl sm:text-5xl md:text-[54px] font-normal leading-[1.15] text-white tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.25)]"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Modern life is <br />
                fragmented<span className="text-[#D4AF7A]">.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-5 text-white/75 font-light leading-relaxed text-xs sm:text-sm md:text-base">
              <p className="text-white/90 text-sm sm:text-base md:text-lg font-normal max-w-xl">
                Our goals live in one app. Tasks in another. Learning progress disappears into notebooks. Financial decisions are scattered across spreadsheets and statements.
              </p>

              <p className="max-w-xl text-white/60">
                LifeOS brings everything together. A personal operating system for ambitious individuals seeking clarity, focus, and measurable growth. By unifying productivity, learning, financial awareness, and planning into a single workspace, LifeOS turns scattered efforts into intentional progress.
              </p>

              {/* Core Feature Grid - 4 Floating Glass Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-left">
                {/* Productivity Card */}
                <div
                  className="p-5 rounded-2xl hover:border-white/20 transition-all duration-300 flex flex-col gap-2 group/pillar cursor-default"
                  style={{
                    background: 'rgba(5, 15, 35, 0.25)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#D4AF7A] shadow-[0_0_8px_#D4AF7A]" />
                    <h4 className="text-[11px] font-bold tracking-widest uppercase text-[#D4AF7A]">Productivity</h4>
                  </div>
                  <p className="text-white/50 text-[11px] sm:text-xs leading-relaxed font-light">
                    Unifying tasks, projects, and daily focus in one interface to eliminate tool fragmentation.
                  </p>
                </div>

                {/* Growth Card */}
                <div
                  className="p-5 rounded-2xl hover:border-white/20 transition-all duration-300 flex flex-col gap-2 group/pillar cursor-default"
                  style={{
                    background: 'rgba(5, 15, 35, 0.25)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
                    <h4 className="text-[11px] font-bold tracking-widest uppercase text-[#3B82F6]">Growth</h4>
                  </div>
                  <p className="text-white/50 text-[11px] sm:text-xs leading-relaxed font-light">
                    Compounding daily actions, tracking consistency, and reflecting on your path over time.
                  </p>
                </div>

                {/* Learning Card */}
                <div
                  className="p-5 rounded-2xl hover:border-white/20 transition-all duration-300 flex flex-col gap-2 group/pillar cursor-default"
                  style={{
                    background: 'rgba(5, 15, 35, 0.25)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#D4AF7A] shadow-[0_0_8px_#D4AF7A]" />
                    <h4 className="text-[11px] font-bold tracking-widest uppercase text-[#D4AF7A]">Learning</h4>
                  </div>
                  <p className="text-white/50 text-[11px] sm:text-xs leading-relaxed font-light">
                    Structuring DSA practice, language learning, and CS concepts in one active commitment list.
                  </p>
                </div>

                {/* Life Management Card */}
                <div
                  className="p-5 rounded-2xl hover:border-white/20 transition-all duration-300 flex flex-col gap-2 group/pillar cursor-default"
                  style={{
                    background: 'rgba(5, 15, 35, 0.25)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
                    <h4 className="text-[11px] font-bold tracking-widest uppercase text-[#3B82F6]">Life Management</h4>
                  </div>
                  <p className="text-white/50 text-[11px] sm:text-xs leading-relaxed font-light">
                    Balancing financial targets, focus metrics, and calendar timelines under a single system.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Logo */}
          <div className="w-full lg:w-5/12 flex justify-center items-center relative z-10">
            {/* Floating Transparent Glass Card for the logo */}
            <div
              className="relative w-full max-w-[320px] aspect-square rounded-[2rem] flex items-center justify-center p-8 overflow-hidden group hover:border-[#D4AF7A]/30 transition-all duration-700 shadow-2xl"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              {/* Subtle top light sheen on card */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

              {/* Soft blue and gold glow around logo */}
              <div className="absolute w-40 h-40 rounded-full bg-blue-500/10 blur-[40px] pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
              <div className="absolute w-36 h-36 rounded-full bg-[#D4AF7A]/10 blur-[50px] pointer-events-none" style={{ animationDelay: '2s' }} />

              {/* Inner fine gold border detail inside the card */}
              <div className="absolute inset-px rounded-[1.9rem] border border-white/5 pointer-events-none" />

              {/* perfectly centered logo with smooth vertical floating */}
              <motion.div
                className="relative z-10 flex items-center justify-center w-36 h-36 sm:w-40 sm:h-40"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
              >
                <Image
                  src="/logo.png"
                  alt="LifeOS Logo"
                  width={160}
                  height={160}
                  className="w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(212,175,122,0.25)] select-none pointer-events-none"
                  priority
                />
              </motion.div>
            </div>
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
