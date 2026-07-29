"use client";

import React from "react";
import { GraduationCap } from "lucide-react";

interface UniversityLogoProps {
  name: string;
  logoUrl?: string | null;
  className?: string;
  size?: number;
}

const UNIVERSITY_LOGOS: Record<string, { bg: string; text: string; emblem: string }> = {
  "University of Oxford": {
    bg: "bg-[#002147]",
    text: "text-white",
    emblem: "OXFORD",
  },
  "Technical University of Munich (TUM)": {
    bg: "bg-[#3070B3]",
    text: "text-white",
    emblem: "TUM",
  },
  "University of Toronto": {
    bg: "bg-[#002A5C]",
    text: "text-white",
    emblem: "UofT",
  },
  "Imperial College London": {
    bg: "bg-[#002B49]",
    text: "text-white",
    emblem: "IMPERIAL",
  },
  "Harvard University": {
    bg: "bg-[#A51C30]",
    text: "text-white",
    emblem: "HARVARD",
  },
  "Stanford University": {
    bg: "bg-[#8C1515]",
    text: "text-white",
    emblem: "STANFORD",
  },
  "University of Cambridge": {
    bg: "bg-[#A3C1AD]",
    text: "text-stone-950",
    emblem: "CAMBRIDGE",
  },
};

export function UniversityLogoBadge({
  name,
  logoUrl,
  className = "w-14 h-14",
}: UniversityLogoProps) {
  const preset = UNIVERSITY_LOGOS[name] || {
    bg: "bg-stone-950",
    text: "text-white",
    emblem: name.slice(0, 3).toUpperCase(),
  };

  return (
    <div
      className={`rounded-2xl flex flex-col items-center justify-center p-1 font-black shadow-2xs border border-stone-200 shrink-0 ${preset.bg} ${preset.text} ${className}`}
      title={name}
    >
      <GraduationCap className="w-4 h-4 opacity-90 mb-0.5" />
      <span className="text-[9px] font-black uppercase tracking-wider leading-none">{preset.emblem}</span>
    </div>
  );
}
