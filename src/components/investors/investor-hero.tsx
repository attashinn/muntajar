"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { transition } from "@/lib/motion";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { ...transition.slow, delay },
});

/** Full-bleed brand film used under the investor pitch */
export const INVESTOR_HERO_VIDEO =
  "https://videos.pexels.com/video-files/3209829/3209829-uhd_2560_1440_25fps.mp4";

export const INVESTOR_HERO_POSTER =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80";

export function InvestorHero() {
  return (
    <section className="relative overflow-hidden bg-[#0f0f0e]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,93,26,0.18),transparent_55%)]" />

      <Container className="relative z-10 pt-16 pb-10 md:pt-24 md:pb-14">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            {...fadeUp(0.05)}
            className="font-display text-3xl text-white sm:text-4xl md:text-[2.75rem]"
          >
            Muntajar
          </motion.p>

          <motion.h1
            {...fadeUp(0.18)}
            className="mt-6 font-sans text-[2.15rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-[3.35rem]"
          >
            Invest in the operating system for global mobility
          </motion.h1>

          <motion.p
            {...fadeUp(0.32)}
            className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-stone-300 sm:text-xl"
          >
            We are building the broker-free platform Bangladeshi students,
            professionals, and workers use to study, work, and relocate abroad —
            with transparency at the core.
          </motion.p>

          <motion.div
            {...fadeUp(0.46)}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Button size="lg" asChild>
              <Link href="#investor-inquiry">
                Start a conversation
                <ArrowRight />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="#thesis">Read the thesis</Link>
            </Button>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...transition.slow, delay: 0.55 }}
        className="relative z-10 w-full"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden border-t border-white/10 bg-stone-900 md:aspect-[21/9]">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={INVESTOR_HERO_POSTER}
            aria-label="Muntajar investor overview film"
          >
            <source src={INVESTOR_HERO_VIDEO} type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f0e]/70 via-transparent to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
