"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/lang-context";

export function Navbar({ className }: { className?: string }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);
  const [servicesExpanded, setServicesExpanded] = React.useState(false);
  const { lang, setLang } = useLang();
  const pathname = usePathname();

  // Close mobile drawer on route change
  React.useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock background scroll when mobile navbar is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinkClass =
    "text-xs sm:text-sm font-semibold text-stone-700 hover:text-stone-950 transition-colors py-2 cursor-pointer";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/60 shadow-xs",
          className
        )}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav className="flex items-center justify-between h-16 md:h-20">
            
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0 select-none">
              <Image
                src="/images/logo.png"
                alt="Muntajar"
                width={140}
                height={34}
                className="h-6 sm:h-7 w-auto"
                priority
              />
            </Link>

            {/* Center Desktop Links */}
            <div className="hidden lg:flex items-center gap-8">
              <Link href="/" className={cn(navLinkClass, pathname === "/" && "text-stone-950 font-bold")}>
                Home
              </Link>
              <Link href="/destinations" className={cn(navLinkClass, pathname === "/destinations" && "text-stone-950 font-bold")}>
                Destinations
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMenu("services")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-stone-700 hover:text-stone-950 transition-colors py-2 cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </button>

                {activeMenu === "services" && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-white border border-stone-200 rounded-2xl shadow-xl p-2 z-50 animate-in fade-in duration-150">
                    <Link
                      href="/services/study-abroad"
                      className="block p-2.5 rounded-xl hover:bg-stone-50 transition-colors text-xs font-bold text-stone-800"
                    >
                      Study Abroad & Scholarships
                    </Link>
                    <Link
                      href="/services/workforce"
                      className="block p-2.5 rounded-xl hover:bg-stone-50 transition-colors text-xs font-bold text-stone-800"
                    >
                      Overseas Jobs & Placement
                    </Link>
                    <Link
                      href="/services/visa-migration"
                      className="block p-2.5 rounded-xl hover:bg-stone-50 transition-colors text-xs font-bold text-stone-800"
                    >
                      Visa, PR & Migration Routes
                    </Link>
                  </div>
                )}
              </div>

              <Link href="/investors" className={cn(navLinkClass, pathname === "/investors" && "text-stone-950 font-bold")}>
                Investors
              </Link>
              <Link href="/pricing" className={cn(navLinkClass, pathname === "/pricing" && "text-stone-950 font-bold")}>
                Pricing
              </Link>
              <Link href="/about" className={cn(navLinkClass, pathname === "/about" && "text-stone-950 font-bold")}>
                About Us
              </Link>
              <Link href="/contact" className={cn(navLinkClass, pathname === "/contact" && "text-stone-950 font-bold")}>
                Contact
              </Link>
            </div>

            {/* Right Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Language Switcher Toggle */}
              <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-stone-100 border border-stone-200/80 shadow-2xs mr-1">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer select-none",
                    lang === "en" ? "bg-stone-950 text-white shadow-2xs" : "text-stone-600 hover:text-stone-950"
                  )}
                >
                  <svg className="w-3.5 h-3.5 rounded-full shrink-0 border border-stone-200" viewBox="0 0 640 480">
                    <path fill="#012169" d="M0 0h640v480H0z"/>
                    <path fill="#FFF" d="m0 0 640 480M640 0 0 480" stroke="#FFF" strokeWidth="60"/>
                    <path stroke="#C8102E" strokeWidth="40" d="m0 0 640 480M640 0 0 480"/>
                    <path fill="#FFF" d="M280 0h80v480h-80zM0 200h640v80H0z"/>
                    <path fill="#C8102E" d="M300 0h40v480h-40zM0 220h640v40H0z"/>
                  </svg>
                  <span>EN</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer select-none",
                    lang === "bn" ? "bg-stone-950 text-white font-solaimanlipi shadow-2xs" : "text-stone-600 hover:text-stone-950 font-solaimanlipi"
                  )}
                >
                  <svg className="w-3.5 h-3.5 rounded-full shrink-0 border border-stone-200" viewBox="0 0 640 480">
                    <rect width="640" height="480" fill="#006a4e" />
                    <circle cx="280" cy="240" r="160" fill="#f42a41" />
                  </svg>
                  <span>বাংলা</span>
                </button>
              </div>

              <Link
                href="/login"
                className="text-xs font-bold text-stone-800 hover:text-stone-950 px-5 py-2.5 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors"
              >
                Login
              </Link>

              <Link
                href="/check-eligibility"
                className="text-xs font-bold text-white bg-stone-950 hover:bg-stone-800 px-6 py-2.5 rounded-full transition-colors shadow-xs cursor-pointer"
              >
                Get started
              </Link>
            </div>

            {/* Mobile Header Controls: Language Toggle + Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-stone-100 border border-stone-200/80">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-all cursor-pointer",
                    lang === "en" ? "bg-stone-950 text-white" : "text-stone-600"
                  )}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-all cursor-pointer font-solaimanlipi",
                    lang === "bn" ? "bg-stone-950 text-white" : "text-stone-600"
                  )}
                >
                  বাংলা
                </button>
              </div>

              <button
                type="button"
                className="p-2 text-stone-900 rounded-full hover:bg-stone-100 transition-colors cursor-pointer select-none"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? <X className="w-6 h-6 text-stone-900" /> : <Menu className="w-6 h-6 text-stone-900" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Full Screen Mobile Menu Drawer (outside header to prevent CSS bugs) */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-[999] bg-white flex flex-col justify-between overflow-y-auto px-6 py-6 animate-in fade-in duration-150">
          {/* Top Bar inside Drawer */}
          <div className="flex items-center justify-between h-14 border-b border-stone-200/80 pb-3">
            <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center shrink-0">
              <Image
                src="/images/logo.png"
                alt="Muntajar"
                width={130}
                height={32}
                className="h-6 w-auto"
                priority
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-2 text-stone-900 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-stone-900" />
            </button>
          </div>

          {/* Navigation Links List */}
          <div className="py-6 space-y-2 flex-1">
            <Link
              href="/"
              className={cn(
                "flex items-center justify-between py-3 px-4 rounded-xl text-base font-extrabold text-stone-900 hover:bg-stone-100 transition-colors",
                pathname === "/" && "bg-amber-50 text-amber-900"
              )}
              onClick={() => setIsOpen(false)}
            >
              <span>Home</span>
            </Link>

            <Link
              href="/destinations"
              className={cn(
                "flex items-center justify-between py-3 px-4 rounded-xl text-base font-bold text-stone-900 hover:bg-stone-100 transition-colors",
                pathname === "/destinations" && "bg-amber-50 text-amber-900"
              )}
              onClick={() => setIsOpen(false)}
            >
              <span>Destinations</span>
            </Link>

            {/* Services Submenu on Mobile */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setServicesExpanded(!servicesExpanded)}
                className="w-full flex items-center justify-between py-3 px-4 rounded-xl text-base font-bold text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown className={cn("w-5 h-5 text-stone-500 transition-transform", servicesExpanded && "rotate-180")} />
              </button>
              {servicesExpanded && (
                <div className="ml-3 mt-1 space-y-1 pl-3 border-l-2 border-amber-400 bg-stone-50 rounded-xl p-3">
                  <Link
                    href="/services/study-abroad"
                    className="block py-2 text-xs font-bold text-stone-800 hover:text-amber-700"
                    onClick={() => setIsOpen(false)}
                  >
                    Study Abroad & Scholarships
                  </Link>
                  <Link
                    href="/services/workforce"
                    className="block py-2 text-xs font-bold text-stone-800 hover:text-amber-700"
                    onClick={() => setIsOpen(false)}
                  >
                    Overseas Jobs & Placement
                  </Link>
                  <Link
                    href="/services/visa-migration"
                    className="block py-2 text-xs font-bold text-stone-800 hover:text-amber-700"
                    onClick={() => setIsOpen(false)}
                  >
                    Visa, PR & Migration Routes
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/investors"
              className={cn(
                "flex items-center justify-between py-3 px-4 rounded-xl text-base font-bold text-stone-900 hover:bg-stone-100 transition-colors",
                pathname === "/investors" && "bg-amber-50 text-amber-900 font-extrabold"
              )}
              onClick={() => setIsOpen(false)}
            >
              <div className="flex items-center gap-2">
                <span>Investors</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[#92400E] text-[10px] font-extrabold">NEW</span>
              </div>
            </Link>

            <Link
              href="/pricing"
              className={cn(
                "flex items-center justify-between py-3 px-4 rounded-xl text-base font-bold text-stone-900 hover:bg-stone-100 transition-colors",
                pathname === "/pricing" && "bg-amber-50 text-amber-900"
              )}
              onClick={() => setIsOpen(false)}
            >
              <span>Pricing</span>
            </Link>

            <Link
              href="/about"
              className={cn(
                "flex items-center justify-between py-3 px-4 rounded-xl text-base font-bold text-stone-900 hover:bg-stone-100 transition-colors",
                pathname === "/about" && "bg-amber-50 text-amber-900"
              )}
              onClick={() => setIsOpen(false)}
            >
              <span>About Us</span>
            </Link>

            <Link
              href="/contact"
              className={cn(
                "flex items-center justify-between py-3 px-4 rounded-xl text-base font-bold text-stone-900 hover:bg-stone-100 transition-colors",
                pathname === "/contact" && "bg-amber-50 text-amber-900"
              )}
              onClick={() => setIsOpen(false)}
            >
              <span>Contact</span>
            </Link>
          </div>

          {/* Mobile Bottom Action Buttons */}
          <div className="pt-4 border-t border-stone-200/80 space-y-3 shrink-0">
            <Link
              href="/check-eligibility"
              className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-extrabold bg-stone-950 text-white rounded-full shadow-md cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <span>Get started</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>

            <Link
              href="/login"
              className="w-full block text-center py-3 text-sm font-bold bg-stone-100 text-stone-900 rounded-full hover:bg-stone-200 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
