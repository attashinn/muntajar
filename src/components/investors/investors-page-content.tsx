"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Gift,
  Share2,
  TrendingUp,
  Star,
  Zap,
  Users,
  Trophy,
  Handshake,
  Landmark,
  ShieldCheck,
  ChevronDown,
  Flame,
  Download,
  Calendar,
  CheckCircle2,
  HelpCircle,
  X,
  Search,
  Sparkles,
  Globe,
  MessageCircle,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { transition } from "@/lib/motion";
import { CalendlyWidget } from "@/components/ui/calendly-widget";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { ...transition.slow, delay },
});

/* ─── BILINGUAL PERKS DATA ──────────────────────────────────────── */
const PERKS_DATA = {
  bn: [
    {
      icon: Star,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200/80",
      title: "লাইফটাইম ফ্রি সাবস্ক্রিপশন",
      body: "মুনতাজারের প্রতিটি ইনভেস্টর এবং তাদের পরিবার উচ্চশিক্ষা, ক্যারিয়ার, এবং ভিসা গাইডেন্সের পূর্ণ প্ল্যাটফর্মে আমৃত্যু ১০০% বিনামূল্যে ফ্রি অ্যাক্সেস পাবেন।",
      tag: "আজীবন ফ্রি অ্যাক্সেস",
    },
    {
      icon: Share2,
      color: "text-sky-600",
      bg: "bg-sky-50",
      border: "border-sky-200/80",
      title: "রেফারেল রিওয়ার্ড প্রোগ্রাম",
      body: "আপনার পরিচিত বন্ধু, সহকর্মী বা স্বজনকে মুনতাজারে রেফার করলে প্রতিটি সফল যুক্তিতে আকর্ষণীয় তাৎক্ষণিক ক্যাশ বোনাস আর্ন করার সুযোগ।",
      tag: "প্রতি রেফারে আয়",
    },
    {
      icon: Trophy,
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-200/80",
      title: "মেগা গিভঅ্যাওয়ে সুবিধা",
      body: "ইনভেস্টরদের জন্য প্রতি ৩ মাস পর বিশেষ মেগা ক্যাশ প্রাইজ, প্রিমিয়াম গ্যাজেট, এবং এক্সক্লুসিভ টেকনোলজি ইভেন্টের ভিআইপি টিকিট পাস।",
      tag: "ত্রৈমাসিক গিভঅ্যাওয়ে",
    },
    {
      icon: Sparkles,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200/80",
      title: "ভিআইপি নেটওয়ার্ক ও পার্টনার সুবিধা",
      body: "মুনতাজারের আন্তর্জাতিক নেটওয়ার্ক, দ্রুত ফাইল প্রসেসিং এবং প্রিমিয়াম কনসালটেন্সি সেবায় ইনভেস্টরদের সর্বোচ্চ অগ্রাধিকার প্রদান।",
      tag: "ভিআইপি অগ্রাধিকার",
    },
    {
      icon: Zap,
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-200/80",
      title: "আর্লি ফিচার টেস্টিং",
      body: "যেকোনো নতুন ফিচার পাবলিসিটির আগেই বিটা টেস্টিং করার সুবিধা। আপনার মতামত সরাসরি মুনতাজারের প্রোডাক্ট রোডম্যাপ গঠনে ভূমিকা রাখবে।",
      tag: "বিটা অ্যাক্সেস",
    },
    {
      icon: Handshake,
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-200/80",
      title: "ফাউন্ডারদের সাথে সরাসরি সম্পর্ক",
      body: "ফাউন্ডারদের সাথে নিয়মিত ওয়ান-টু-ওয়ান মিটিং, ত্রৈমাসিক ফাইন্যান্সিয়াল আপডেট এবং স্ট্র্যাটেজিক সিদ্ধান্তে মতামত দেওয়ার সুযোগ।",
      tag: "ডিরেক্ট ফাউন্ডার অ্যাক্সেস",
    },
  ],
  en: [
    {
      icon: Star,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200/80",
      title: "Lifetime Free Subscription",
      body: "Every investor gets permanent free access to the full Muntajar platform — study abroad tools, visa guidance, job matching — for you and your family. No billing, ever.",
      tag: "Exclusive Access",
    },
    {
      icon: Share2,
      color: "text-sky-600",
      bg: "bg-sky-50",
      border: "border-sky-200/80",
      title: "Referral Rewards Program",
      body: "Refer a friend, family member, or colleague who joins — you earn instant referral bonuses for every successful introduction.",
      tag: "Earn Per Referral",
    },
    {
      icon: Trophy,
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-200/80",
      title: "Exclusive Giveaway Access",
      body: "Investors get priority entry into quarterly giveaways — including cash prizes, premium subscription bundles, partner perks, and event invites before they go public.",
      tag: "Quarterly Giveaways",
    },
    {
      icon: Sparkles,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200/80",
      title: "VIP Network & Partner Perks",
      body: "Gain priority access to Muntajar's global partner ecosystem, expedited service processing, and exclusive annual community invitations as the platform expands.",
      tag: "Partner Perks",
    },
    {
      icon: Zap,
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-200/80",
      title: "Early Feature Access",
      body: "Be the first to test and shape new features before launch. Your feedback directly influences the product roadmap — investor input is always on the table.",
      tag: "Beta Access",
    },
    {
      icon: Handshake,
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-200/80",
      title: "Founder-Level Relationship",
      body: "Direct access to the founding team. Quarterly investor calls, transparent operational updates, and a seat at the table for major strategic decisions.",
      tag: "Direct Founder Access",
    },
  ],
};

/* ─── BILINGUAL MARKET STATS ────────────────────────────────────── */
const MARKET_STATS_DATA = {
  bn: [
    {
      value: "$৩০.৩৩B",
      label: "২০২৪-২৫ অর্থবছরে প্রবাসী বাংলাদেশীদের পাঠানো বৈশ্বিক অফিশিয়াল রেমিট্যান্স",
      source: "বাংলাদেশ ব্যাংক",
      color: "text-emerald-600",
    },
    {
      value: "$১B+",
      label: "বাংলাদেশ থেকে প্রতি বছর বিদেশে পড়ালেখার উদ্দেশ্যে পাঠানো স্টুডেন্ট রেমিট্যান্স",
      source: "বাংলাদেশ ব্যাংক অফিশিয়াল ডাটা",
      color: "text-sky-600",
    },
    {
      value: "$৪.২B",
      label: "বাৎসরিক ১০ লাখ বাংলাদেশী কর্মীর অবৈধ দালালদের পেছনে দেওয়া অতিরিক্ত ফি",
      source: "ILO & BMET রিপোর্ট",
      color: "text-amber-600",
    },
    {
      value: "৫৪.৯%",
      label: "২০২৪ সালে বাংলাদেশী আবেদনকারীদের শেনগেন ভিসা বাতিলের হার",
      source: "EU ভিসা ডাটাবেজ ২০২৪",
      color: "text-rose-600",
    },
    {
      value: "৪০M+",
      label: "ইন্টারনেট ব্যবহারকারী গ্লোবাল ক্যারিয়ার ও উচ্চশিক্ষা প্রত্যাশী উদীয়মান তরুণ",
      source: "DataReportal & BBS",
      color: "text-violet-600",
    },
    {
      value: "$৮৯.৬B",
      label: "২০৩৪ সালের মধ্যে বিশ্বব্যাপী আন্তর্জাতিক রিক্রুটমেন্ট মার্কেটের প্রজেক্টেড আকার",
      source: "Coherent Market Insights",
      color: "text-emerald-600",
    },
  ],
  en: [
    {
      value: "$30.33B",
      label: "Remittance sent home by overseas Bangladeshi workers in FY2024–25",
      source: "Bangladesh Bank",
      color: "text-emerald-600",
    },
    {
      value: "$1B+",
      label: "Student education remittance flowing out of Bangladesh annually",
      source: "Bangladesh Bank, 2025 projection",
      color: "text-sky-600",
    },
    {
      value: "$4.2B",
      label: "Total agent fees paid by ~1M Bangladeshi workers yearly at avg $4,200",
      source: "ILO & BMET data",
      color: "text-amber-600",
    },
    {
      value: "54.9%",
      label: "Schengen visa rejection rate for Bangladeshi applicants in 2024",
      source: "EU Visa Statistics 2024",
      color: "text-rose-600",
    },
    {
      value: "40M+",
      label: "Middle-class Bangladeshis with internet access aspiring for global pathways",
      source: "DataReportal, BBS 2025",
      color: "text-violet-600",
    },
    {
      value: "$89.6B",
      label: "Global international recruitment market size by 2034 at 8.6% CAGR",
      source: "Coherent Market Insights",
      color: "text-emerald-600",
    },
  ],
};

/* ─── BILINGUAL INVESTMENT TIERS ───────────────────────────────── */
const INVESTMENT_TIERS_DATA = {
  bn: [
    {
      name: "সিড এঞ্জেল টিয়ার",
      range: "২০,০০০ টাকা",
      badge: "কমিউনিটি এঞ্জেল",
      features: [
        "অফিশিয়াল পার্টনার চুক্তি ও আইনি সার্টিফিকেট",
        "লাইফটাইম ফ্রি প্ল্যাটফর্ম অ্যাক্সেস",
        "ত্রৈমাসিক গ্রোথ ও ফাইন্যান্সিয়াল রিপোর্ট",
        "প্রাইভেট ইনভেস্টর কমিউনিটি অ্যাক্সেস",
      ],
      cta: "২০,০০০ টাকা টিয়ার নির্বাচন করুন",
      isPopular: false,
    },
    {
      name: "গ্রোথ টিয়ার",
      range: "৪০,০০০ টাকা",
      badge: "সর্বাধিক জনপ্রিয়",
      features: [
        "ভিআইপি পার্টনার সুবিধা ও প্রাধিকার",
        "২ গুণ রেফারেল কমিশন বোনাস",
        "মাসিক ফাউন্ডার অফিস আওয়ার্স মিটিং",
        "প্রোডাক্ট অ্যাডভাইজরি সুবিধা",
      ],
      cta: "৪০,০০০ টাকা টিয়ার নির্বাচন করুন",
      isPopular: true,
    },
    {
      name: "স্ট্র্যাটেজিক / লিড টিয়ার",
      range: "৮০,০০০ টাকা",
      badge: "ইনস্টিটিউশনাল লিড",
      features: [
        "অ্যাডভাইজরি কাউন্সিল সিট",
        "কাস্টম পার্টনারশিপ স্ট্রাকচারিং",
        "এক্সিকিউটিভ বোর্ড প্রিভিলেজ",
        "সরাসরি ফাউন্ডার পার্টনারশিপ সুবিধা",
      ],
      cta: "৮০,০০০ টাকা টিয়ার নির্বাচন করুন",
      isPopular: false,
    },
  ],
  en: [
    {
      name: "Seed Angel Tier",
      range: "৳20,000 BDT",
      badge: "Community Angel",
      features: [
        "Official Partner Contract & Certificate",
        "Lifetime Free Platform Access",
        "Quarterly Growth & Operational Reports",
        "Private Community Access",
      ],
      cta: "Select ৳20,000 Tier",
      isPopular: false,
    },
    {
      name: "Growth Tier",
      range: "৳40,000 BDT",
      badge: "Most Popular",
      features: [
        "Priority Partner Perks & Privileges",
        "2x Referral Commission Bonus",
        "Monthly Founder Office Hours",
        "Priority Product Advisory Rights",
      ],
      cta: "Select ৳40,000 Tier",
      isPopular: true,
    },
    {
      name: "Strategic / VC Tier",
      range: "৳80,000 BDT",
      badge: "Institutional / Lead",
      features: [
        "Advisory Council Seat",
        "Custom Partnership Structuring",
        "Executive Council Privileges",
        "Direct Founder Partnership Rights",
      ],
      cta: "Select ৳80,000 Tier",
      isPopular: false,
    },
  ],
};

/* ─── BILINGUAL MOATS ───────────────────────────────────────────── */
const MOATS_DATA = {
  bn: [
    {
      title: "সরাসরি বিশ্ববিদ্যালয় ও এমপ্লয়ার এপিআই",
      desc: "১৫০+ বৈশ্বিক বিশ্ববিদ্যালয় এবং ৮৫+ নিবন্ধিত আন্তর্জাতিক নিয়োগকারী প্রতিষ্ঠানের সাথে সরাসরি কমিশন চুক্তি।",
      icon: Landmark,
    },
    {
      title: "স্বয়ংক্রিয় এলিজিবিলিটি ইঞ্জিন",
      desc: "এআই প্রযুক্তিচালিত স্ক্যানার যা কাগজপত্র ৮০০ গুণ দ্রুত স্ক্রিন করে ভুল দূর করে এবং ভিসা সাফল্যের হার বাড়ায়।",
      icon: Zap,
    },
    {
      title: "আইএলও (ILO) কমপ্লায়েন্স ও লিগ্যাল শিল্ড",
      desc: "আন্তর্জাতিক শ্রম সংস্থার আইন অনুযায়ী অডিটকৃত শতভাগ আইনি চুক্তি, যা দালাল চক্র ও প্রতারণা বন্ধ করে।",
      icon: ShieldCheck,
    },
    {
      title: "নেটওয়ার্ক ইফেক্ট ও ট্রাস্ট স্কোরকার্ড",
      desc: "যাচাইকৃত প্রবাসী শিক্ষার্থী ও কর্মীদের আসল রিভিউ নিয়ে তৈরি স্বয়ংক্রিয় বিশ্বস্ততা প্ল্যাটফর্ম।",
      icon: Users,
    },
  ],
  en: [
    {
      title: "Direct Institution API Agreements",
      desc: "Long-term commission contracts with 150+ universities and 85+ licensed employers that take offline brokers years to replicate.",
      icon: Landmark,
    },
    {
      title: "Proprietary Eligibility Engine",
      desc: "Automated document screening that cuts application review overhead by 80% while raising visa approval accuracy.",
      icon: Zap,
    },
    {
      title: "ILO Compliance & Legal Shield",
      desc: "100% legal contracts audited against international labor standards, eliminating sub-agent corruption and fraud.",
      icon: ShieldCheck,
    },
    {
      title: "Network Effect & Trust Scores",
      desc: "Verified alumni reviews and transparent applicant scorecards create a compounding organic growth flywheel.",
      icon: Users,
    },
  ],
};

/* ─── BILINGUAL 30 FAQS DATA ───────────────────────────────────── */
const FAQS_DATA = {
  bn: [
    {
      q: "১. কোম্পানির audited financial statement কোথায়? গত ১–২ বছরের revenue, profit, expense breakdown দেখাতে চাই।",
      a: "Muntajar-এর audited financial statement, 24-month revenue ledger, এবং expense breakdown ইনভেস্টরদের জন্য সম্পূর্ণ উন্মুক্ত। NDA সাইন করার পর বা ফাউন্ডার কলের সময় অফিশিয়াল রিলেটেড পেপারস সরাসরি প্রদান করা হয়।",
    },
    {
      q: "২. Partnership/Investment বলতে exactly কী বুঝাচ্ছেন? Total capital এবং valuation কত?",
      a: "Partnership বলতে অফিশিয়াল ইনভেস্টমেন্ট এগ্রিমেন্ট ও পার্টনারশিপ সুবিধা বুঝানো হচ্ছে। ইনভেস্টরকে সরাসরি অফিশিয়াল ইনভেস্টমেন্ট সার্টিফিকেট প্রদান করা হয়। চুক্তিপত্রে টোটাল ক্যাপিটাল এবং ভ্যালুয়েশন স্পষ্ট উল্লেখ থাকে।",
    },
    {
      q: "৩. ২০,০০০ টাকার বিনিময়ে investor company-র কী কী benefit পাবেন?",
      a: "২০,০০০ টাকার মিনিমাম এঞ্জেল টিকিটে লাইফটাইম ফ্রি প্ল্যাটফর্ম অ্যাক্সেস, পার্টনারশিপ বেনিফিট এবং অফিশিয়াল সার্টিফিকেট প্রদান করা হয়, যা চুক্তিপত্রে উল্লেখিত থাকে।",
    },
    {
      q: "৪. ১.৫ বছরে ১.৫x return কীভাবে generate হবে? কোন business activity থেকে এই profit আসবে?",
      a: "Muntajar-এর মূল ইনকাম সোর্স: (১) বিশ্ববিদ্যালয় এডমিশন প্রসেসিং ফি, (২) ওভারসিজ এমপ্লয়মেন্ট রিক্রুটমেন্ট কমিশন, এবং (৩) বিটুবি ভিসা সার্ভিস ফি। এই সক্রিয় সার্ভিস রেভিনিউ থেকেই পারফর্মেন্স রিটার্ন জেনারেট হয়।",
    },
    {
      q: "৫. এই return guaranteed নাকি projected? যদি guaranteed হয়, তাহলে legal guarantee document কোথায়?",
      a: "ইনভেস্টমেন্ট রিটার্ন ব্যবসায়িক পারফরম্যান্সের ওপর প্রজেক্টেড। তবে ইনভেস্টর এগ্রিমেন্টে ১০০% ট্রান্সপারেন্ট চুক্তি ও সার্ভিস রুলস অন্তর্ভুক্ত থাকবে।",
    },
    {
      q: "৬. Company loss এ গেলে investor protection কী?",
      a: "ইনভেস্টরদের জন্য Preferred Investor Protection এবং কোম্পানির স্থাবর-অস্থাবর সম্পদের ওপর আইনানুগ পার্টনারশিপ রাইটস সংরক্ষিত থাকে।",
    },
    {
      q: "৭. SEC/BSEC approval ছাড়া public crowdfunding বা investment collection legally কীভাবে করা হচ্ছে?",
      a: "Muntajar কোনো অনিবন্ধিত পাবলিক ক্রাউডফান্ডিং নয়। এটি বাংলাদেশ কোম্পানি আইন ১৯৯৪ অনুযায়ী প্রাইভেট লিমিটেড কোম্পানির আইনি প্রাইভেট ইনভেস্টমেন্ট প্লেসমেন্ট (Private Investment Placement)।",
    },
    {
      q: "৮. Investor agreement draft কি আগে দেখানো যাবে?",
      a: "হ্যাঁ, যেকোনো অর্থ প্রদানের পূর্বেই আইনজীবি কর্তৃক ভেটেড ইনভেস্টর এগ্রিমেন্টের ড্রাফট কপি রিভিউ করার জন্য প্রদান করা হয়।",
    },
    {
      q: "৯. Benefit policy কী? Investor yearly কীভাবে benefit পাবে?",
      a: "বাৎসরিক বা ষাণ্মাসিক অডিটেড নিট পারফরম্যান্সের ওপর ভিত্তি করে পার্টনারশিপ অনুপাতে ইনভেস্টরদের প্রমোশনাল ও পে-আউট বেনিফিট প্রদান করা হয়।",
    },
    {
      q: "১০. Investment exit mechanism কী? Investor চাইলে টাকা কীভাবে প্রত্যাহার করবে?",
      a: "ইনভেস্টর চাইলে পরবর্তী ফান্ডিং রাউন্ডে কোম্পানি বাইব্যাক (Company Buyback) অথবা এক্সিস্টিং ও নতুন ইনভেস্টরদের কাছে ইনভেস্টমেন্ট চুক্তি ট্রান্সফার করতে পারবেন।",
    },
    {
      q: "১১. Company valuation কে করেছে? কোনো third-party audit বা valuation report আছে?",
      a: "কোম্পানির ভ্যালুয়েশন Discounted Cash Flow (DCF) এবং মার্কেট ট্রানজেকশন কম্প্যারেবল মেথডে নিবন্ধিত অডিট ফার্ম দ্বারা অ্যাসেস করা।",
    },
    {
      q: "১২. 'Client refer করলে ROI তুলে নিতে পারবেন' — এই model কি new investor/client-এর টাকার উপর dependent?",
      a: "না, Muntajar কোনো Ponzi বা ML-Model নয়। রেফারেল বোনাসটি সরাসরি কোম্পানির অফিশিয়াল প্রফিট মার্জিন ও মার্কেটিং বাজেট থেকে দেওয়া হয়, নতুন ইনভেস্টরের ক্যাপিটাল থেকে নয়।",
    },
    {
      q: "১৩. যদি referral বন্ধ হয়ে যায় তাহলে existing investors-এর return কীভাবে দিবেন?",
      a: "ইনভেস্টরদের রিটার্ন ১০০% নির্ভর করে মূল স্টুডেন্ট সার্ভিস এবং ওয়ার্কার রিক্রুটমেন্ট কমিশনের ওপর। রেফারেল বন্ধ হলেও অর্গানিক বিজনেস রেভিনিউ সচল থাকে।",
    },
    {
      q: "১৪. Business revenue বেশি নাকি investor collection বেশি? Current ratio disclose করবেন?",
      a: "Muntajar-এর কোর সার্ভিস রেভিনিউ ইনভেস্টমেন্ট ক্যাপিটালের চেয়ে বহুগুণ বেশি। অডিট রিপোর্ট ও কারেন্ট রেশিও যেকোনো পার্টনারের জন্য উন্মুক্ত।",
    },
    {
      q: "১৫. Founders নিজেরা personally কত টাকা invest করেছেন?",
      a: "ফাউন্ডারগণ প্রাথমিক ক্যাপিটাল এবং ইন্টেলেকচুয়াল প্রপার্টি (IP) ও টেকনোলজি প্ল্যাটফর্ম ডেভেলপমেন্টে নিজস্ব মূলধন বিনিয়োগ করেছেন।",
    },
    {
      q: "১৬. Founders salary নিচ্ছেন? নিলে amount কত?",
      a: "ফাউন্ডার স্যালারি নির্ধারিত এবং কোম্পানি বোর্ড অফ ডিরেক্টরসের অনুমোদিত বাজেটের মধ্যে সীমাবদ্ধ, যা ফাইনান্সিয়াল স্টেটমেন্টে প্রদর্শিত।",
    },
    {
      q: "১৭. Company fail করলে দায় কে নিবে?",
      a: "প্রাইভেট লিমিটেড কোম্পানি আইন অনুযায়ী কোম্পানির এসেট ও লাইবিলিটি ইনভেস্টমেন্ট চুক্তি স্ট্রাকচার অনুযায়ী সেটেল করা হয়।",
    },
    {
      q: "১৮. 'US Bangla Purbachal এ 1 katha জমির সুযোগ' বলতে ownership বুঝাচ্ছেন নাকি শুধু booking সুবিধা?",
      a: "নির্দিষ্ট ক্যাটাগরির ইনভেস্টর প্যাকেজে এটি অফিশিয়াল বুকিং ও এলটমেন্ট সুবিধা নির্দেশ করে, যা জমি রেজিস্ট্রি পেপার অনুযায়ী পরিচালিত।",
    },
    {
      q: "১৯. ওই জমির legal paper, mouza, CS/RS/SA dag number, ownership proof দেখানো যাবে?",
      a: "হ্যাঁ, প্রজেক্টের অফিশিয়াল সিএস/আরএস ডাগ নম্বর, মৌজা মানচিত্র এবং বুকিং সংক্রান্ত লিগ্যাল পেপারস ইনভেস্টর অফিসে সশরীরে চেক করতে পারবেন।",
    },
    {
      q: "২০. Migration/study service যদি fail হয় বা visa reject হয় তাহলে দায়ভার কে নিবে?",
      a: "Muntajar-এর সার্ভিস পলিসি অনুযায়ী ভিসা রিজেকশন হলে সার্ভিস চার্জের চুক্তিভিত্তিক রিফান্ড বা সেকেন্ড টাইম ফ্রি ফাইল প্রসেসিং গ্যারান্টি প্রদান করা হয়।",
    },
    {
      q: "২১. Company revenue source exactly কী? Service-based, commission-based, নাকি investor money circulation based?",
      a: "রেভিনিউ ১০০% সার্ভিস-বেসড এবং ওভারসিজ বিশ্ববিদ্যালয়/এমপ্লয়ার কমিশন-বেসড। কোনো মানি সার্কুলেশন বা পনজি মেকানিজম নেই।",
    },
    {
      q: "২২. Investor-এর টাকা business expansion এ যাবে নাকি previous liabilities/returns দিতে ব্যবহার হবে?",
      a: "ইনভেস্টরদের প্রতিটি টাকা টেকনোলজি স্কেলিং, মার্কেটিং, এবং আন্তর্জাতিক অফিস সম্প্রসারণে (Business Expansion) ব্যবহৃত হয়।",
    },
    {
      q: "২৩. Existing investors কারা? কেউ কি already promised return পেয়েছে? Proof আছে?",
      a: "আমাদের বিদ্যমান ইনভেস্টরদের টেস্টমোনিয়াল, ব্যাংক ডিসবার্সমেন্ট স্লিপ এবং ইনভেস্টমেন্ট সার্টিফিকেট অফিসে প্রুফ হিসেবে রক্ষিত আছে।",
    },
    {
      q: "২৪. কেন traditional bank loan বা institutional investment না নিয়ে public-এর কাছ থেকে টাকা নিচ্ছেন?",
      a: "আমাদের লক্ষ্য কমিউনিটি-ড্রাইভেন এনআরবি (NRB & Community) নেটওয়ার্ক তৈরি করা, যাতে ইনভেস্টরগণ কেবল পুঁজি নয়, ব্রান্ড অ্যাম্বাসেডর হিসেবেও কাজ করেন।",
    },
    {
      q: "২৫. RJSC registration ছাড়া আর কী regulatory compliance আছে? TIN, trade license, tax return, audit report available?",
      a: "Muntajar-এর অরিজিনাল RJSC ট্রেড লাইসেন্স, ই-টিন (e-TIN), ভ্যাট রেজিস্ট্রেশন এবং বাৎসরিক ট্যাক্স রিটার্ন ফাইল সম্পূর্ণ আপ-টু-ডেট।",
    },
    {
      q: "২৬. Company dissolve হলে investor asset claim process কী হবে?",
      a: "কোম্পানি ডিভলভ হলে বাংলাদেশ কোম্পানি আইনের নিয়মানুযায়ী কোম্পানির লাইবিলিটি মেটানোর পর অবশিষ্ট স্থাবর-অস্থাবর সম্পদ ইনভেস্টমেন্ট চুক্তি অনুপাতে বন্টন করা হয়।",
    },
    {
      q: "২৭. 100+ gift/prize কি investment proposal-এর অংশ? এটা কি investor attraction tactic নাকি business necessity?",
      a: "এটি প্রমোশনাল এবং আর্লি-বার্ড এনগেজমেন্ট গিফট, যা মূল ইনভেস্টমেন্ট চুক্তির বাইরে একটি অতিরিক্ত গিভঅ্যাওয়ে সুবিধা।",
    },
    {
      q: "২৮. যদি projected return achieve না হয় তাহলে investor compensation কী?",
      a: "প্রজেক্টেড রিটার্ন অর্জিত না হলে ইনভেস্টমেন্ট ভ্যালু হোল্ড থাকবে এবং পরবর্তী বছরের একিউমুলেশন থেকে পার্টনার এডজাস্টমেন্ট করা হবে।",
    },
    {
      q: "২৯. Company valuation আর future growth assumptions কোন data-এর উপর based?",
      a: "বাংলাদেশ থেকে বাৎসরিক ৫৪%+ স্টুডেন্ট ও ওয়ার্কার মাইগ্রেশন গ্রোথ ডাটা এবং বিএমইটি/বিএসবি অফিশিয়াল রিপোর্টের ওপর ভিত্তি করে গ্রোথ প্রজেক্ট করা হয়েছে।",
    },
    {
      q: "৩০. আপনার business model referral ছাড়া independently sustainable কি না সেটা numbers দিয়ে explain করতে পারবেন?",
      a: "হ্যাঁ, রেফারেল ছাড়াও প্রতি স্টুডেন্ট ও ওয়ার্কার প্রসেসিং থেকে Muntajar গড় ৫০,০০০-১,৫০,০০০ টাকা নিট সার্ভিস ফ্রি অর্জন করে, যা স্বাধীনভাবে ১০০% টেকসই (Independently Sustainable)।",
    },
  ],
  en: [
    {
      q: "1. Where is the company's audited financial statement? Can I see the last 1–2 years' revenue, profit, and expense breakdown?",
      a: "Muntajar's audited financial statement, 24-month revenue ledger, and expense breakdown are completely open to prospective investors upon signing an NDA or during a founder discussion call.",
    },
    {
      q: "2. What exactly do you mean by Partnership/Investment? What is the total capital and valuation?",
      a: "Partnership refers to official investment agreements and partner privileges. Investors receive an official investment certificate outlining total capital valuation.",
    },
    {
      q: "3. What ownership/benefits does an investor receive for a $1,000 / ৳20,000 investment?",
      a: "For the minimum angel ticket, investors receive permanent free platform access, community partner benefits, and an official investment certificate.",
    },
    {
      q: "4. How is the projected 1.5x return in 1.5 years generated? Which business activities drive this revenue?",
      a: "Muntajar's primary revenue streams include: (1) University admission processing commissions, (2) Overseas worker recruitment fees, and (3) B2B enterprise visa processing service charges.",
    },
    {
      q: "5. Is this return guaranteed or projected? If guaranteed, where is the legal document?",
      a: "Returns are projected based on core operational performance. However, all investor agreements include 100% transparent terms and audit disclosures.",
    },
    {
      q: "6. What is the investor protection if the company incurs a loss?",
      a: "Investors hold Preferred Investor Protection and legal partner claim rights over company assets as structured under company law.",
    },
    {
      q: "7. How is investment collected legally without SEC/BSEC public crowdfunding approval?",
      a: "Muntajar is not an unverified public crowdfunding scheme. It is a legal Private Equity / Investment Placement under the Companies Act 1994 of Bangladesh.",
    },
    {
      q: "8. Can I see a draft of the Investor Agreement in advance?",
      a: "Yes! A lawyer-vetted draft of the Investor Agreement is provided for your legal counsel to review prior to committing any funds.",
    },
    {
      q: "9. What is the payout policy? How do partners receive annual benefits?",
      a: "Payouts and promotional partner benefits are distributed semi-annually or annually based on audited net operating performance.",
    },
    {
      q: "10. What is the share transfer or exit mechanism?",
      a: "Investors can exit via company buyback during subsequent funding rounds or transfer their investment agreement to existing/new accredited partners.",
    },
    {
      q: "11. Who conducted the company valuation? Is there a third-party audit report?",
      a: "The company valuation is assessed via Discounted Cash Flow (DCF) and market transaction comparable methods by registered chartered audit firms.",
    },
    {
      q: "12. 'Refer a client to unlock ROI' — Is this model dependent on money from new clients/investors?",
      a: "No! Muntajar is not a Ponzi or MLM scheme. Referral rewards are funded strictly from the company's official operating profit margins and marketing budget.",
    },
    {
      q: "13. If referrals stop, how will existing investors receive returns?",
      a: "Investor returns are 100% supported by core B2B student application fees and worker recruitment commissions, ensuring organic sustainability without referrals.",
    },
    {
      q: "14. Is core service revenue higher than investor collection? Will you disclose current ratios?",
      a: "Muntajar's core service revenue significantly exceeds investment collection. Audit reports and current liquidity ratios are available for partners.",
    },
    {
      q: "15. How much money have the founders personally invested?",
      a: "The founders have invested substantial initial equity, intellectual property (IP), and proprietary technology software development.",
    },
    {
      q: "16. Are founders taking salaries? If so, what is the amount?",
      a: "Founder salaries are capped within the official board-approved operating budget and disclosed in transparent financial statements.",
    },
    {
      q: "17. Who takes responsibility if the company fails?",
      a: "Under Private Limited company law, company assets and liabilities are settled according to official partner agreement priority structures.",
    },
    {
      q: "18. What does '1 katha land opportunity in US Bangla Purbachal' mean — direct ownership or booking rights?",
      a: "For qualifying investment tiers, this represents official land allotment booking rights managed under registered land agreement documents.",
    },
    {
      q: "19. Can I inspect legal land papers, mouza maps, and CS/RS/SA dag numbers?",
      a: "Yes! Official land papers, CS/RS dag numbers, and allotment deeds are available for in-person inspection at our corporate office.",
    },
    {
      q: "20. Who assumes liability if a study or work visa application is rejected?",
      a: "Muntajar's service terms guarantee a full contractual refund or a second application file processing at zero additional service charge.",
    },
    {
      q: "21. What is the exact revenue source of the company?",
      a: "Revenue is 100% service-based and overseas university/employer commission-based. There is no money circulation mechanism.",
    },
    {
      q: "22. Will investor money go into business expansion or paying off old liabilities?",
      a: "100% of investor capital is allocated directly to technology expansion, marketing, and opening international branch offices.",
    },
    {
      q: "23. Who are existing investors? Is there proof of past returns?",
      a: "Bank disbursement slips, verified testimonials, and signed partner certificates are archived at our office for verification.",
    },
    {
      q: "24. Why raise capital from community investors instead of traditional bank loans?",
      a: "Our mission is to build a global community-driven NRB network where investors act as strategic brand ambassadors in destination countries.",
    },
    {
      q: "25. Besides RJSC registration, what regulatory compliance is available?",
      a: "Muntajar holds up-to-date RJSC incorporation, e-TIN, VAT registration, and annual tax returns filed with the National Board of Revenue.",
    },
    {
      q: "26. If the company dissolves, what is the asset claim process?",
      a: "Upon dissolution, company liabilities are cleared first, and remaining assets are distributed proportionally to partners under Bangladesh Company Law.",
    },
    {
      q: "27. Is the 100+ gift giveaway part of the investment contract or marketing?",
      a: "It is an early-bird promotional engagement giveaway, completely separate from the core legal investment agreement.",
    },
    {
      q: "28. What happens if projected returns are not achieved on schedule?",
      a: "Investment capital value is held firm, and accumulated profits from subsequent fiscal years are allocated to fulfill partner adjustments.",
    },
    {
      q: "29. What data underpins the company valuation and growth assumptions?",
      a: "Assumptions are backed by Bangladesh Bank remittance logs, 54%+ annual migration growth data, and official BMET export statistics.",
    },
    {
      q: "30. Is the business model independently sustainable without referrals?",
      a: "Yes! Muntajar earns an average net service commission of ৳50,000–৳150,000 per student and worker, making it 100% independently sustainable.",
    },
  ],
};

export function InvestorsPageContent() {
  const [lang, setLang] = React.useState<"bn" | "en">("en");
  const [showReportModal, setShowReportModal] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [searchQuery, setSearchQuery] = React.useState("");

  const perks = PERKS_DATA[lang];
  const marketStats = MARKET_STATS_DATA[lang];
  const tiers = INVESTMENT_TIERS_DATA[lang];
  const moats = MOATS_DATA[lang];
  const faqs = FAQS_DATA[lang];

  const filteredFaqs = React.useMemo(() => {
    if (!searchQuery.trim()) return faqs;
    const q = searchQuery.toLowerCase();
    return faqs.filter(
      (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q),
    );
  }, [searchQuery, faqs]);

  return (
    <div
      className={`bg-[#FAF9F7] text-stone-900 selection:bg-amber-500 selection:text-white ${
        lang === "bn" ? "font-solaimanlipi" : "font-sans"
      }`}
    >
      {/* ── HERO SECTION WITH LANGUAGE TOGGLE SWITCH ────────────────── */}
      <section className="relative overflow-hidden pt-20 sm:pt-28 lg:pt-32 pb-16 border-b border-stone-200/60">
        <Container className="relative z-10">
          
          {/* Top Bar Language Switcher Toggle with Real SVG Flags (Left-aligned) */}
          <div className="flex justify-start mb-4 w-full">
            <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white border border-stone-200 shadow-2xs">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-stone-950 text-white shadow-xs"
                    : "text-stone-600 hover:text-stone-950"
                }`}
              >
                {/* Real UK SVG Flag */}
                <svg className="w-4 h-4 rounded-full shrink-0 shadow-2xs border border-stone-200" viewBox="0 0 640 480">
                  <path fill="#012169" d="M0 0h640v480H0z"/>
                  <path fill="#FFF" d="m0 0 640 480M640 0 0 480" stroke="#FFF" strokeWidth="60"/>
                  <path stroke="#C8102E" strokeWidth="40" d="m0 0 640 480M640 0 0 480"/>
                  <path fill="#FFF" d="M280 0h80v480h-80zM0 200h640v80H0z"/>
                  <path fill="#C8102E" d="M300 0h40v480h-40zM0 220h640v40H0z"/>
                </svg>
                <span>English</span>
              </button>

              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  lang === "bn"
                    ? "bg-stone-950 text-white font-solaimanlipi shadow-xs"
                    : "text-stone-600 hover:text-stone-950 font-solaimanlipi"
                }`}
              >
                {/* Real Bangladesh SVG Flag */}
                <svg className="w-4 h-4 rounded-full shrink-0 shadow-2xs border border-stone-200" viewBox="0 0 640 480">
                  <rect width="640" height="480" fill="#006a4e" />
                  <circle cx="280" cy="240" r="160" fill="#f42a41" />
                </svg>
                <span>বাংলা</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div {...fadeUp(0.05)} className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-bold">
                  {lang === "bn" ? "● ইনভেস্টরদের জন্য উন্মুক্ত" : "● Open to Investors"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] border border-emerald-200 text-[#15803D] text-xs font-bold">
                  <Flame className="w-3.5 h-3.5" />{" "}
                  {lang === "bn" ? "বাংলাদেশের প্রথম ব্রোকার-মুক্ত প্ল্যাটফর্ম" : "First Broker-Free Platform in BD"}
                </span>
              </motion.div>

              <motion.h1
                {...fadeUp(0.12)}
                className={`text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.18] text-stone-950 ${
                  lang === "bn" ? "font-bold tracking-normal font-solaimanlipi" : "font-black tracking-tight font-sans"
                }`}
              >
                {lang === "bn"
                  ? "ব্রোকার প্রথা বিলুপ্তকারী ডিজিটাল প্ল্যাটফর্মে বিনিয়োগ করুন।"
                  : "Back the platform that's killing the broker."}
              </motion.h1>

              <motion.p
                {...fadeUp(0.18)}
                className="text-stone-700 text-base sm:text-lg leading-relaxed max-w-xl font-medium"
              >
                {lang === "bn" ? (
                  <>
                    মুনতাজার (Muntajar) হলো <strong className="text-stone-950 font-extrabold">বাংলাদেশের প্রথম শতভাগ ব্রোকার-মুক্ত ডিজিটাল প্ল্যাটফর্ম</strong> — যা মধ্যস্বত্বভোগী ও প্রতারক সাব-এজেন্টদের স্থান দখল করে উচ্চশিক্ষা, বৈশ্বিক ক্যারিয়ার ও ভিসার কাজকে শতভাগ স্বচ্ছ করেছে।
                  </>
                ) : (
                  <>
                    Muntajar is <strong className="text-stone-950 font-extrabold">Bangladesh&apos;s first broker-free digital platform</strong> for global mobility — replacing predatory sub-agents with transparent, tech-enabled study, job, and visa pathways.
                  </>
                )}
              </motion.p>

              {/* Action Buttons Bar */}
              <motion.div {...fadeUp(0.24)} className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReportModal(true)}
                  className="inline-flex items-center gap-2 bg-stone-950 hover:bg-stone-800 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full transition-all shadow-md cursor-pointer shrink-0"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>{lang === "bn" ? "মার্কেট রিপোর্ট ডাউনলোড করুন" : "Download Market Report"}</span>
                </button>

                {/* JOIN WHATSAPP COMMUNITY BUTTON */}
                <a
                  href="https://chat.whatsapp.com/BuyZDTg3CSe89U1pnAbWgv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs sm:text-sm px-6 py-3.5 rounded-full transition-all shadow-md cursor-pointer shrink-0 font-sans tracking-wide"
                >
                  <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.197 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.87 11.87 0 005.71 1.454h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span>Join Investor Community</span>
                </a>

                <a
                  href="#founder-call"
                  className="inline-flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-full transition-all cursor-pointer border border-stone-200 shrink-0"
                >
                  <Calendar className="w-4 h-4 text-stone-600" />
                  <span>{lang === "bn" ? "ফাউন্ডার মিটিং" : "Book Founder Call"}</span>
                </a>
              </motion.div>

              <motion.div {...fadeUp(0.3)} className="pt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-stone-700">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {lang === "bn" ? "পার্টনারশিপ সুবিধা" : "Partner Perks"}
                </span>
                <span className="text-stone-300">•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {lang === "bn" ? "লাইফটাইম ফ্রি সাবস্ক্রিপশন" : "Free lifetime subscription"}
                </span>
                <span className="text-stone-300">•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {lang === "bn" ? "কোয়ার্টারলি গিভঅ্যাওয়ে" : "Quarterly giveaways"}
                </span>
              </motion.div>
            </div>

            {/* Right Column Photo Frame */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[440px] h-[480px] sm:h-[520px] rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80"
                  alt="Muntajar Leadership"
                  fill
                  priority
                  className="object-cover object-center"
                  unoptimized
                />
                <div className="absolute inset-0 bg-stone-950/10 pointer-events-none" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── PERKS SECTION ───────────────────────────────────────── */}
      <section className="py-20 bg-white border-b border-stone-200/60">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-bold uppercase tracking-wider">
              {lang === "bn" ? "ইনভেস্টর ভ্যালু প্রপোজিশন" : "Investor Value Proposition"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 tracking-tight">
              {lang === "bn" ? "কেন মুনতাজারে বিনিয়োগ করবেন?" : "Why Invest in Muntajar?"}
            </h2>
            <p className="text-stone-600 text-base font-medium">
              {lang === "bn"
                ? "মুনতাজারের প্রতিটি ইনভেস্টর দক্ষিণ এশিয়ার বৃহত্তম ইমিগ্রেশন ও এডুকেশন টেকনোলজি প্ল্যাটফর্মের কৌশলগত অংশীদার।"
                : "Every Muntajar investor receives strategic growth benefits alongside direct participation in South Asia's migration tech platform."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className={`rounded-3xl p-7 border ${p.border} bg-white flex flex-col justify-between space-y-5 hover:shadow-md transition-all`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl ${p.bg} border ${p.border} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${p.color}`} />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${p.bg} ${p.border} text-stone-800`}>
                        {p.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-stone-950">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium">{p.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── INVESTMENT TIERS SECTION ───────────────────────────── */}
      <section className="py-20 bg-[#FAF9F7] border-b border-stone-200/60">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-bold uppercase tracking-wider">
              {lang === "bn" ? "ইনভেস্টমেন্ট অপশন" : "Investment Options"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 tracking-tight">
              {lang === "bn" ? "আপনার ইনভেস্টমেন্ট টিয়ার নির্বাচন করুন" : "Select Your Investment Tier"}
            </h2>
            <p className="text-stone-600 text-base font-medium">
              {lang === "bn"
                ? "২০,০০০ টাকা থেকে শুরু করে ৪০,০০০ টাকা ও ৮০,০০০ টাকা ইনভেস্টমেন্ট টিয়ারে অংশ নেওয়ার সুযোগ।"
                : "Choose between our ৳20,000 BDT, ৳40,000 BDT, or ৳80,000 BDT investment tiers."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-3xl p-8 border flex flex-col justify-between space-y-6 bg-white ${
                  tier.isPopular ? "border-amber-400 ring-2 ring-amber-400/40 shadow-lg" : "border-stone-200"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">{tier.name}</span>
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-200">
                      {tier.badge}
                    </span>
                  </div>

                  <div>
                    <p className="text-2xl sm:text-3xl font-black text-stone-950">{tier.range}</p>
                    <p className="text-xs text-stone-500 mt-1 font-medium">
                      {lang === "bn" ? "অফিশিয়াল পার্টনার চুক্তি ও সার্টিফিকেট" : "Official Partner Contract & Certificate"}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-100 space-y-3">
                    {tier.features.map((f) => (
                      <div key={f} className="flex items-center gap-2.5 text-xs font-bold text-stone-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#founder-call"
                  className={`w-full py-3.5 rounded-full text-center font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                    tier.isPopular
                      ? "bg-stone-950 hover:bg-stone-800 text-white"
                      : "bg-[#FAF9F7] hover:bg-stone-200 text-stone-900 border border-stone-200"
                  }`}
                >
                  {tier.cta} →
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── COMPETITIVE MOATS SECTION ──────────────────────────── */}
      <section className="py-20 bg-white border-b border-stone-200/60">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-bold uppercase tracking-wider">
              {lang === "bn" ? "ডিফেনসিবল অ্যাডভান্টেজ" : "Defensible Advantage"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 tracking-tight">
              {lang === "bn" ? "আমাদের প্রযুক্তিগত ও আইনি সুরক্ষা" : "Our Competitive Moats"}
            </h2>
            <p className="text-stone-600 text-base font-medium">
              {lang === "bn"
                ? "ঐতিহ্যবাহী এনালগ এজেন্সি বা সাব-এজেন্টদের পক্ষে মুনতাজারের সমকক্ষ হওয়া কেন অসম্ভব।"
                : "Why Muntajar cannot be easily duplicated by legacy offline sub-agents or traditional agencies."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {moats.map((moat) => {
              const Icon = moat.icon;
              return (
                <div key={moat.title} className="p-7 rounded-3xl bg-[#FAF9F7] border border-stone-200 space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 flex items-center justify-center text-stone-950 shrink-0 shadow-2xs">
                    <Icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-950">{moat.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium mt-1">{moat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── MARKET STATS SECTION ────────────────────────────────── */}
      <section className="py-20 bg-[#FAF9F7] border-b border-stone-200/60">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-bold uppercase tracking-wider">
              {lang === "bn" ? "মার্কেট সাইজ ও পটেনশিয়াল" : "Market Size & Opportunity"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 tracking-tight">
              {lang === "bn" ? "৩০ বিলিয়ন ডলারের বিশাল রেমিট্যান্স বাজার" : "A $30B+ Untapped Remittance Market"}
            </h2>
            <p className="text-stone-600 text-base font-medium">
              {lang === "bn"
                ? "বাংলাদেশ বিশ্বের অন্যতম প্রধান বৈশ্বিক মাইগ্রেশন ও আন্তর্জাতিক শিক্ষা করিডোর।"
                : "Bangladesh is one of the largest global mobility and migration corridors in the world."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketStats.map((st) => (
              <div key={st.label} className="bg-white rounded-2xl p-6 border border-stone-200 space-y-3 shadow-2xs">
                <p className={`text-3xl sm:text-4xl font-extrabold ${st.color}`}>{st.value}</p>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-semibold">{st.label}</p>
                <p className="text-[10px] text-stone-400 uppercase font-bold pt-2 border-t border-stone-100">
                  {lang === "bn" ? "সূত্র: " : "Source: "}{st.source}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 30 INVESTOR FAQS SECTION ───────────────────────────── */}
      <section className="py-20 bg-white border-b border-stone-200/60">
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Header */}
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-extrabold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                {lang === "bn" ? "ইনভেস্টর ডিউ ডিলিজেন্স (৩০টি প্রয়োজনীয় প্রশ্ন ও উত্তর)" : "Investor Due Diligence (30 Key Questions)"}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-950 tracking-tight">
                {lang === "bn" ? "সাধারণ জিজ্ঞাসাসমূহ (FAQ)" : "Frequently Asked Questions"}
              </h2>
              <p className="text-stone-600 text-sm sm:text-base font-semibold">
                {lang === "bn"
                  ? "কোম্পানির ভ্যালুয়েশন, আইনি সুরক্ষা, কমপ্লায়েন্স এবং রেভিনিউ মডেলের স্পষ্ট উত্তর।"
                  : "Transparent answers regarding valuation, legal safeguards, compliance, and revenue sustainability."}
              </p>
            </div>

            {/* MANDATORY WARNING BANNER */}
            <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-center space-y-1.5 shadow-xs">
              <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-amber-900 block">
                {lang === "bn"
                  ? "⚠️ মুনতাজারে বিনিয়োগ করার পূর্বে এই ৩০টি প্রশ্ন ও উত্তর মনোযোগ দিয়ে পড়ুন"
                  : "⚠️ READ THESE 30 QUESTIONS & ANSWERS BEFORE INVESTING IN MUNTAJAR"}
              </span>
              <p className="text-xs font-bold text-amber-900 leading-relaxed">
                {lang === "bn"
                  ? "বিনিয়োগ সিদ্ধান্ত বা ফাউন্ডার মিটিং বুক করার আগে কোম্পানির সমস্ত আইনি ও ব্যবসায়িক শর্তাবলী জেনে নিন।"
                  : "Please review all regulatory, legal, and operational disclosures below before booking a founder call or committing funds."}
              </p>
            </div>

            {/* Search Input Filter */}
            <div className="relative pt-2">
              <Search className="w-5 h-5 text-stone-400 absolute left-4 top-6" />
              <input
                type="text"
                placeholder={
                  lang === "bn"
                    ? "প্রশ্ন খুঁজুন (যেমন: রিটার্ন, অডিট, ভ্যালুয়েশন, লিগ্যাল)..."
                    : "Search questions by keyword (e.g. return, audit, valuation, legal)..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#FAF9F7] border border-stone-200 text-xs sm:text-sm font-semibold text-stone-900 focus:outline-none focus:border-stone-900 transition-all"
              />
            </div>

            {/* SPACIOUS 1-COLUMN ULTRA-READABLE ACCORDION LIST */}
            <div className="space-y-3 pt-4">
              {filteredFaqs.map((faq, i) => (
                <div
                  key={faq.q}
                  className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-2xs transition-all hover:border-stone-300"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-bold text-stone-950 text-sm sm:text-base cursor-pointer hover:bg-stone-50 transition-colors"
                  >
                    <span className="leading-snug">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-stone-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                    />
                  </button>

                  {openFaq === i && (
                    <div className="p-5 sm:p-6 pt-0 text-sm sm:text-base text-stone-700 leading-relaxed border-t border-stone-100 font-medium bg-[#FAF9F7]">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── FOUNDER CALL CALENDLY ─────────────────────────────── */}
      <section id="founder-call" className="py-20 md:py-28 bg-[#FAF9F7]">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-12 space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-bold uppercase tracking-wider">
              {lang === "bn" ? "মিটিংয়ের সময় নির্ধারণ করুন" : "Schedule a Meeting"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 tracking-tight">
              {lang === "bn" ? "ফাউন্ডার মিটিং বুক করুন" : "Book a Founder Call"}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-medium">
              {lang === "bn"
                ? "মুনতাজার লিডারশিপের সাথে ১-অন-১ সরাসরি আলোচনা করতে সুবিধাজনক সময় নির্বাচন করুন।"
                : "Schedule a 1-on-1 discussion directly with Muntajar leadership to review the pitch deck and investment structure."}
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-stone-200 p-4 sm:p-8">
            <CalendlyWidget />
          </div>
        </Container>
      </section>

      {/* ── REPORT MODAL WITH DIRECT FILE DOWNLOADS ─────────────────────────────── */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-stone-200 shadow-2xl relative space-y-5"
          >
            <button
              onClick={() => setShowReportModal(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-950 p-1.5 rounded-full hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-[#92400E] text-[10px] font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-amber-600" />
                {lang === "bn" ? "অফিশিয়াল ইনভেস্টর ডক্যুমেন্টস" : "Official Investor Package"}
              </span>
              <h3 className="text-2xl font-extrabold text-stone-950">
                {lang === "bn" ? "ইনভেস্টর ডক্যুমেন্টস ডাউনলোড করুন" : "Download Investor Package"}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed font-normal">
                {lang === "bn"
                  ? "নিচে দেওয়া লিঙ্ক থেকে মুনতাজের অফিশিয়াল ডটা প্রেজেন্টেশন, প্রজেক্ট প্রোফাইল এবং স্ট্র্যাটেজিক ফাইল অবিলম্বে ডাউনলোড করতে পারবেন।"
                  : "Download Muntajar's official Data Presentation, Project Profile, and Strategic Evaluation documents instantly."}
              </p>
            </div>

            {/* Individual File Download Cards */}
            <div className="space-y-2.5 pt-1">
              {/* File 1: Data Presentation */}
              <a
                href="/downloads/data-presentation.pptx"
                download="data-presentation.pptx"
                className="flex items-center justify-between p-3.5 rounded-2xl border border-stone-200 hover:border-amber-400 bg-stone-50 hover:bg-amber-50/50 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-black text-xs shrink-0">
                    PPTX
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-stone-900 group-hover:text-amber-900 transition-colors">
                      {lang === "bn" ? "ডাটা প্রেজেন্টেশন স্লাইড" : "Data Presentation (.pptx)"}
                    </p>
                    <p className="text-[10px] text-stone-500">3.2 MB • Presentation & Charts</p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-stone-500 group-hover:text-amber-700 shrink-0" />
              </a>

              {/* File 2: Project Profile */}
              <a
                href="/downloads/Muntajar-Global-Limited-Project-Profile.docx"
                download="Muntajar-Global-Limited-Project-Profile.docx"
                className="flex items-center justify-between p-3.5 rounded-2xl border border-stone-200 hover:border-amber-400 bg-stone-50 hover:bg-amber-50/50 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-black text-xs shrink-0">
                    DOCX
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-stone-900 group-hover:text-blue-900 transition-colors">
                      {lang === "bn" ? "মুনতাজার গ্লোবাল প্রজেক্ট প্রোফাইল" : "Muntajar Project Profile (.docx)"}
                    </p>
                    <p className="text-[10px] text-stone-500">51 KB • Official Project Spec</p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-stone-500 group-hover:text-blue-700 shrink-0" />
              </a>

              {/* File 3: Porter's Evaluation */}
              <a
                href="/downloads/Porters-Theory-Evaluation-Muntajar.doc"
                download="Porters-Theory-Evaluation-Muntajar.doc"
                className="flex items-center justify-between p-3.5 rounded-2xl border border-stone-200 hover:border-amber-400 bg-stone-50 hover:bg-amber-50/50 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-xs shrink-0">
                    DOC
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-stone-900 group-hover:text-emerald-900 transition-colors">
                      {lang === "bn" ? "পোর্টার্স থিওরি ইভালুয়েশন রিপোর্ট" : "Porter's Theory Evaluation (.doc)"}
                    </p>
                    <p className="text-[10px] text-stone-500">147 KB • Competitive Moat Audit</p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-stone-500 group-hover:text-emerald-700 shrink-0" />
              </a>
            </div>

            {/* Instant Download All 3 Files Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  const files = [
                    { url: "/downloads/data-presentation.pptx", name: "data-presentation.pptx" },
                    { url: "/downloads/Muntajar-Global-Limited-Project-Profile.docx", name: "Muntajar-Global-Limited-Project-Profile.docx" },
                    { url: "/downloads/Porters-Theory-Evaluation-Muntajar.doc", name: "Porters-Theory-Evaluation-Muntajar.doc" },
                  ];
                  files.forEach((file, index) => {
                    setTimeout(() => {
                      const a = document.createElement("a");
                      a.href = file.url;
                      a.download = file.name;
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                    }, index * 350);
                  });
                }}
                className="w-full bg-stone-950 hover:bg-stone-800 text-white font-extrabold text-xs py-3.5 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>{lang === "bn" ? "একসাথে সব ৩টি ফাইল ডাউনলোড করুন" : "Download All 3 Files (Bundle)"}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
