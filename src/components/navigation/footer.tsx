import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { contact } from "@/lib/site-data";

const menuColumns = [
  {
    title: "Programs",
    links: [
      { label: "Study Abroad", href: "/services/study-abroad" },
      { label: "Scholarships", href: "/services/study-abroad" },
      { label: "Workforce Mobility", href: "/services/workforce" },
      { label: "Career Development", href: "/services/skilled-professionals" },
    ],
  },
  {
    title: "For Students",
    links: [
      { label: "Explore Programs", href: "/services/study-abroad" },
      { label: "Application Guide", href: "/guides" },
      { label: "Student Resources", href: "/dashboard" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/about" },
      { label: "Careers", href: "/work" },
      { label: "News & Updates", href: "/guides" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/guides" },
      { label: "Guides", href: "/guides" },
      { label: "Events", href: "/success-stories" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#0D0C0A] text-stone-400 border-t border-stone-900">
      <Container className="pt-16 pb-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-stone-900">
          
          {/* Logo & Description */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <Image
              src="/images/logo.png"
              alt="Muntajar"
              width={160}
              height={40}
              className="h-8 w-auto mb-4 brightness-0 invert"
            />
            <span className="text-[7.5px] tracking-[0.16em] font-extrabold uppercase text-stone-500 mb-4">
              Bridging Gaps. Building Futures.
            </span>
            <p className="text-xs leading-relaxed max-w-sm mb-5 text-stone-500">
              A global platform for education, career and workforce mobility.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-2.5 mt-2">
              {[
                { icon: (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>), href: "https://facebook.com/muntajarglobal" },
                { icon: (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>), href: "https://linkedin.com/company/muntajar" },
                { icon: (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>), href: "https://instagram.com/muntajar.global" },
                { icon: (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.56 49.56 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="10 15 15 12 10 9 10 15"/></svg>), href: "https://youtube.com/@muntajar" },
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-full border border-stone-900 bg-transparent flex items-center justify-center text-stone-500 hover:text-white hover:border-stone-700 transition-colors cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-5 gap-8 text-left">
            {menuColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] font-normal text-stone-400 hover:text-orange-500 transition-colors"
                      >
                        {col.title === "Programs" && link.label === "Scholarships" ? "Scholarships" : link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Get in Touch column */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
                Get in touch
              </h4>
              <ul className="space-y-3.5 text-[13px]">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2.5 text-stone-400 hover:text-orange-500 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                    info@muntajar.com
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contact.phone}`}
                    className="inline-flex items-center gap-2.5 text-stone-400 hover:text-orange-500 transition-colors animate-pulse"
                  >
                    <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                    +880 1712-345678
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-stone-400">
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>Dhaka, Bangladesh</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-medium text-stone-600">
          <p>&copy; 2024 Muntajar. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

      </Container>
    </footer>
  );
}
