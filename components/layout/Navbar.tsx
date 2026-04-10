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
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          current = section.getAttribute('id') || '';
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] bg-primary-deep/97 backdrop-blur-md px-[5vw] flex items-center justify-between h-[72px] border-b border-accent/20">
      {/* Logo */}
      <Link href="#home" className="flex items-center gap-3.5 no-underline">
        <div className="flex flex-col leading-none">
          <span className="font-heading text-lg font-extrabold text-white tracking-wide">
            TECH TITANS
          </span>
          <span className="text-[9px] font-normal text-accent tracking-[0.12em] uppercase mt-0.5">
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

      {/* CTA & Theme Toggle */}
      <div className="hidden lg:flex items-center gap-4">
        <ThemeToggle />
        <Link
          href="#contact"
          className="bg-accent text-primary-deep px-6 py-2.5 rounded-md font-heading text-xs font-bold tracking-wide no-underline transition-all duration-200 hover:bg-accent-hover hover:-translate-y-0.5"
        >
          GET STARTED
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden flex items-center gap-3">
        <ThemeToggle />
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col gap-1.5 cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden fixed top-[72px] left-0 right-0 bg-primary-deep/98 px-[5vw] py-6 flex flex-col gap-5 z-[999]">
          {navLinks.map((link, index) => (
            <Link
              key={`mobile-${link.href}-${index}`}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-white/78 no-underline text-sm font-medium tracking-wide transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="bg-accent text-primary-deep px-6 py-2.5 rounded-md font-heading text-xs font-bold tracking-wide no-underline text-center mt-2"
          >
            GET STARTED
          </Link>
        </div>
      )}
    </nav>
  );
}
