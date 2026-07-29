"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HelpCircle, ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/layout/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { transition } from "@/lib/motion";
import { faqItems } from "@/lib/homepage-data";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { ...transition.slow, delay },
});

export function FaqSection() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-white text-stone-950 border-t border-stone-200">
      <Container>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (4 cols) */}
          <motion.div {...fadeUp(0)} className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
              Frequently Asked Questions
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight leading-[1.15]">
              Questions We Hear Often.
            </h2>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-normal">
              Still unsure about university shortlisting, broker fees, or visa compliance? Talk directly with a senior counsellor.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#FAF9F7] text-stone-950 font-medium text-sm border border-stone-200 hover:bg-stone-100 transition-colors"
              >
                <span>Ask an Advisor Directly</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column Accordion (8 cols) */}
          <motion.div {...fadeUp(0.1)} className="lg:col-span-8">
            <div className="bg-[#FAF9F7] rounded-3xl p-6 sm:p-8 border border-stone-200">
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqItems.map((item, i) => (
                  <AccordionItem
                    key={item.question}
                    value={`item-${i}`}
                    className="border border-stone-200/80 rounded-2xl bg-white px-5 sm:px-6 py-2 transition-all"
                  >
                    <AccordionTrigger className="text-left text-base font-bold text-stone-950 hover:text-amber-700 hover:no-underline py-4">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-stone-600 text-xs sm:text-sm leading-relaxed font-normal pt-1 pb-4 border-t border-stone-100">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
