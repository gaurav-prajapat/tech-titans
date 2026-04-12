import Link from 'next/link';
import { LinkIcon } from 'lucide-react';

const footerLinks = {
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Our Process', href: '#process' },
    { label: 'Careers', href: '#contact' },
  ],
  services: [
    { label: 'Web Development', href: '#services' },
    { label: 'Mobile Apps', href: '#services' },
    { label: 'E-Commerce', href: '#services' },
    { label: 'SaaS Solutions', href: '#services' },
    { label: 'UI/UX Design', href: '#services' },
  ],
  products: [
    { label: 'TitanBiz', href: '#products' },
    { label: 'TitanStore', href: '#products' },
    { label: 'TitanDash', href: '#products' },
    { label: 'TitanApp', href: '#products' },
    { label: 'TitanLearn', href: '#products' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary-deep pt-12 sm:pt-16 pb-6 sm:pb-8 px-[4vw] sm:px-[5vw] border-t border-white/6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-[60px] mb-12 sm:mb-[60px]">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex flex-col leading-none">
              <span className="font-heading text-base font-extrabold text-white">
                TECH TITANS
              </span>
              <span className="text-[9px] text-accent tracking-[0.1em] uppercase">
                Website & Application Solutions
              </span>
            </div>
          </div>
          <p className="text-sm text-white/50 leading-relaxed mb-6">
            Transforming bold ideas into powerful digital products. Your success is our mission — one pixel, one line of code at a time.
          </p>
          <div className="flex gap-2.5 sm:gap-3">
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center text-white text-sm font-bold hover:bg-accent/15 hover:border-accent transition-all duration-200"
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center text-white text-sm font-bold hover:bg-accent/15 hover:border-accent transition-all duration-200"
              aria-label="Twitter"
            >
              𝕏
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center text-white text-sm font-bold hover:bg-accent/15 hover:border-accent transition-all duration-200"
              aria-label="Instagram"
            >
              ig
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center text-white text-sm font-bold hover:bg-accent/15 hover:border-accent transition-all duration-200"
              aria-label="GitHub"
            >
              gh
            </a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h5 className="font-heading text-sm font-bold text-white mb-5 tracking-wide">
            Company
          </h5>
          <ul className="list-none">
            {footerLinks.company.map((link, index) => (
              <li key={`company-${link.label}-${index}`} className="mb-2.5">
                <Link
                  href={link.href}
                  className="text-white/50 no-underline text-sm transition-colors duration-200 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h5 className="font-heading text-sm font-bold text-white mb-5 tracking-wide">
            Services
          </h5>
          <ul className="list-none">
            {footerLinks.services.map((link, index) => (
              <li key={`service-${link.label}-${index}`} className="mb-2.5">
                <Link
                  href={link.href}
                  className="text-white/50 no-underline text-sm transition-colors duration-200 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <div>
          <h5 className="font-heading text-sm font-bold text-white mb-5 tracking-wide">
            Products
          </h5>
          <ul className="list-none">
            {footerLinks.products.map((link, index) => (
              <li key={`product-${link.label}-${index}`} className="mb-2.5">
                <Link
                  href={link.href}
                  className="text-white/50 no-underline text-sm transition-colors duration-200 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/6 pt-6 sm:pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 flex-wrap">
        <p className="text-xs text-white/35">
          © 2026 Tech Titans. All rights reserved. Crafted with ❤️ in Indore, India.
        </p>
        <div className="flex gap-6">
          <Link href="#" className="text-xs text-white/35 no-underline transition-colors duration-200 hover:text-accent">
            Privacy Policy
          </Link>
          <Link href="#" className="text-xs text-white/35 no-underline transition-colors duration-200 hover:text-accent">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs text-white/35 no-underline transition-colors duration-200 hover:text-accent">
            Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
