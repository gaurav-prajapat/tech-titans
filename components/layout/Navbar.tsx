'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 150) {
          current = section.getAttribute('id') || '';
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[1000] bg-primary-deep/97 backdrop-blur-md border-b border-accent/20"
        style={{ width: '100%', maxWidth: '100vw', boxSizing: 'border-box' }}
      >
        <div className="flex items-center justify-between h-[64px] px-4 sm:px-6 lg:px-[5vw] w-full box-border">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3 no-underline flex-shrink-0 min-w-0">
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-heading text-base sm:text-lg font-extrabold text-white tracking-wide whitespace-nowrap">
                TECH TITANS
              </span>
              <span className="text-[8px] sm:text-[9px] font-normal text-accent tracking-[0.10em] uppercase mt-0.5 whitespace-nowrap hidden xs:block sm:block">
                WEBSITE & APPLICATION SOLUTIONS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex gap-9 list-none">
            {navLinks.map((link, index) => (
              <li key={`desktop-${link.href}-${index}`}>
                <Link
                  href={link.href}
                  className={`text-white/78 no-underline text-sm font-medium tracking-wide transition-colors duration-200 relative pb-0.5 hover:text-white ${
                    activeSection === link.href.slice(1) ? 'text-white' : ''
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA & Theme Toggle */}
          <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
            <ThemeToggle />
            <Link
              href="#contact"
              className="bg-accent text-primary-deep px-6 py-2.5 rounded-md font-heading text-xs font-bold tracking-wide no-underline transition-all duration-200 hover:bg-accent-hover hover:-translate-y-0.5"
            >
              GET STARTED
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="lg:hidden flex items-center gap-1 flex-shrink-0">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center w-10 h-10 cursor-pointer rounded-lg hover:bg-white/10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen
                ? <X className="w-5 h-5 text-white" strokeWidth={2} />
                : <Menu className="w-5 h-5 text-white" strokeWidth={2} />
              }
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-[998] backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Panel — rendered outside <nav> to avoid stacking issues */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`lg:hidden fixed top-[64px] left-0 right-0 z-[999] bg-primary-deep/98 backdrop-blur-md border-b border-accent/20 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <div className="px-4 sm:px-6 py-5 flex flex-col gap-1">
          {navLinks.map((link, index) => (
            <Link
              key={`mobile-${link.href}-${index}`}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`no-underline text-[15px] font-medium tracking-wide transition-colors duration-200 py-3 px-3 rounded-lg min-h-[48px] flex items-center border border-transparent ${
                activeSection === link.href.slice(1)
                  ? 'text-accent bg-accent/8 border-accent/20'
                  : 'text-white/75 hover:text-white hover:bg-white/6'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-3 pt-3 border-t border-white/10">
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="bg-accent text-primary-deep px-6 py-3.5 rounded-lg font-heading text-sm font-bold tracking-wide no-underline text-center min-h-[48px] flex items-center justify-center transition-all duration-200 hover:bg-accent-hover active:scale-95"
            >
              GET STARTED
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}