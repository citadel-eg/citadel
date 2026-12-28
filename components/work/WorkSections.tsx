"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { motion } from "@/lib/motion";
import { CaseStudy } from "@/components/CaseStudy";
import type { CaseStudyData } from "@/lib/sanity";

// ==========================================
// 01 / WORK HERO
// ==========================================
export function WorkHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: motion.ease.out },
          delay: 0.1,
        });

        tl.fromTo(
          "[data-animate='work-badge']",
          { opacity: 0, y: -10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
            clearProps: "opacity,transform",
          },
          0,
        );

        tl.fromTo(
          "[data-animate='work-title']",
          { opacity: 0, yPercent: 100 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
          0.06,
        );

        tl.fromTo(
          "[data-animate='work-copy']",
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "opacity,transform",
          },
          0.16,
        );

        tl.eventCallback("onComplete", () => {
          gsap.set("[data-animate]", { clearProps: "opacity,transform" });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-animate]", { opacity: 1, y: 0, yPercent: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full pt-12 pb-16 md:pt-20 md:pb-24 px-6 sm:px-10 md:px-20 border-b border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <div className="lg:col-span-8 space-y-6">
          <span
            data-animate="work-badge"
            className="text-xs font-semibold tracking-[3px] uppercase text-brand font-mono block opacity-0"
          >
            CITADEL / SELECTED WORK
          </span>

          <div className="overflow-hidden py-1">
            <h1
              data-animate="work-title"
              className="text-3xl sm:text-5xl lg:text-[60px] font-bold text-white tracking-tight uppercase leading-[1.1] opacity-0"
            >
              UNDERSTANDING THE CHALLENGE CHANGES THE SOLUTION.
            </h1>
          </div>
        </div>

        <div className="lg:col-span-4 lg:pt-14">
          <p
            data-animate="work-copy"
            className="text-base sm:text-lg text-white/70 font-normal leading-relaxed opacity-0"
          >
            Explore our work through the problems, decisions, and outcomes
            behind each project—not just the final interface.
          </p>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 02 / PROJECT GALLERY (Case Study 3D Panorama)
// ==========================================

export function WorkProjectGallery({
  projects,
}: {
  projects?: CaseStudyData[];
} = {}) {
  return (
    <CaseStudy
      sectionNumber="02"
      sectionTitle="Project Gallery"
      headline="Understanding the challenge changes the solution."
      projects={projects}
    />
  );
}

// ==========================================
// 02.5 / IN-HOUSE PRODUCT — FEL QAHWA GAME
// ==========================================
export function WorkFelQahwaShowcase() {
  return (
    <section className="relative w-full py-16 md:py-24 px-6 sm:px-10 md:px-20 border-b border-white/10">
      <div className="space-y-10">
        <div className="flex items-center gap-4">
          <span className="text-xs sm:text-[13px] font-semibold tracking-[3px] uppercase text-brand font-mono">
            03
          </span>
          <span className="w-10 h-px bg-white/30" />
          <span className="text-xs sm:text-[13px] font-semibold tracking-[3px] uppercase text-white/80">
            CITADEL STUDIO / IN-HOUSE MOBILE GAME
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border border-white/15 rounded-2xl p-6 sm:p-10 bg-gradient-to-br from-[#0e161a] via-[#0a1014] to-[#05070a] hover:border-brand/50 transition-colors duration-300">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#11534e] text-[#ffce43] border border-[#ffce43]/30">
                Android APK • Live
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/5 text-white/75 border border-white/15">
                Flutter &amp; Pure Dart Engine
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/5 text-white/75 border border-white/15">
                100% Offline • 5–10 Players
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight uppercase leading-[1.1]">
                FEL QAHWA — CAFÉ MAFIA
              </h2>
              <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
                Built in-house by Citadel: a single-phone pass-and-play Egyptian
                café Mafia game designed for real hangouts. Features a
                deterministic Pure Dart state engine verified across 1,000+
                simulated matches, 14 animated characters, built-in Arabic
                narrator voice, 3D card reveals, and cinematic endings.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/fel-qahwa"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ffce43] text-[#1a102c] font-bold text-sm sm:text-base hover:bg-[#ffd96b] transition-transform active:translate-y-0.5"
              >
                <span>Explore Fel Qahwa</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href="/fel-qahwa/downloads/fel-qahwa-latest.apk"
                download="Fel-Qahwa.apk"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/25 text-white font-semibold text-sm sm:text-base hover:border-brand hover:text-brand transition-colors"
              >
                <span>Download APK</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Link
              href="/fel-qahwa"
              className="group block rounded-2xl border-2 border-[#1a102c] p-6 bg-[#11534e] shadow-[0_12px_40px_rgba(17,83,78,0.35)] transition-transform duration-300 group-hover:-translate-y-1"
            >
              <div className="flex justify-center mb-4">
                <img
                  src="/fel-qahwa/branding/logo.svg"
                  alt="ف القهوة"
                  className="h-14 w-auto"
                />
              </div>
              <div className="flex items-center justify-center gap-3 py-2">
                <img
                  src="/fel-qahwa/static/shai.png"
                  alt="Tea Character"
                  className="w-32 sm:w-36 h-32 sm:h-36 object-contain transition-transform duration-300 group-hover:-translate-y-1"
                />
                <span className="px-3 py-1 rounded-full bg-[#1a102c] text-[#ffce43] font-bold text-xs tracking-wider">
                  VS
                </span>
                <img
                  src="/fel-qahwa/gifs/mafia_kanaka.gif"
                  alt="Mafia Kanaka"
                  className="w-32 sm:w-36 h-32 sm:h-36 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-center text-xs sm:text-sm text-[#fff2d7]/90 font-medium mt-3">
                One phone. The whole squad plays.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 03 / CONNECTED AREAS OF WORK
// ==========================================
export function WorkConnectedAreas() {
  const sectionRef = useRef<HTMLElement>(null);

  const areas = [
    {
      id: "/01",
      title: "AUTOMATION",
      desc: "Reduce repeated work and unnecessary handoffs.",
    },
    {
      id: "/02",
      title: "OPERATIONS",
      desc: "Connect workflows, people, and information.",
    },
    {
      id: "/03",
      title: "DIGITAL PRODUCTS",
      desc: "Build products around needs proven in real work.",
    },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: motion.scrollStart,
            once: true,
          },
          onComplete: () => {
            if (sectionRef.current) {
              gsap.set(sectionRef.current.querySelectorAll("[data-animate]"), {
                clearProps: "all",
              });
            }
          },
        });

        tl.fromTo(
          "[data-animate='caw-marker']",
          { opacity: 0, x: -12 },
          { opacity: 1, x: 0, duration: motion.duration.fast },
          0,
        );

        tl.fromTo(
          "[data-animate='caw-sub']",
          { opacity: 0, y: motion.distanceSm },
          { opacity: 1, y: 0, duration: motion.duration.base },
          0.05,
        );

        tl.fromTo(
          "[data-animate='caw-card']",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: motion.ease.out,
          },
          0.12,
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-animate]", { opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 md:py-24 px-6 sm:px-10 md:px-20 border-b border-white/10"
    >
      <div className="space-y-10 md:space-y-12">
        <div className="space-y-4">
          <div data-animate="caw-marker" className="flex items-center gap-4">
            <span className="text-xs sm:text-[13px] font-semibold tracking-[3px] uppercase text-brand font-mono">
              04
            </span>
            <span className="w-10 h-px bg-white/30" />
            <span className="text-xs sm:text-[13px] font-semibold tracking-[3px] uppercase text-white/80">
              CONNECTED AREAS OF WORK
            </span>
          </div>

          <p
            data-animate="caw-sub"
            className="text-base sm:text-lg text-white/70 font-normal leading-relaxed"
          >
            The strongest projects connect business operations, the people doing
            the work, and the systems they rely on.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {areas.map((a) => (
            <article
              key={a.id}
              data-animate="caw-card"
              className="border border-white/20 hover:border-brand/60 rounded-md p-8 gap-3 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_24px_rgba(196,162,84,0.12)] "
            >
              <div className="space-y-3">
                <span className="text-xs font-semibold tracking-[2px] text-brand font-mono">
                  {a.id}
                </span>
                <h3 className="text-xl font-bold text-white tracking-wide uppercase">
                  {a.title}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-white/70 font-normal leading-relaxed">
                {a.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
