'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const pricingPlans = [
  {
    plan: 'Starter',
    badge: null,
    amount: '₹14,999',
    period: 'One-time payment',
    sub: 'Perfect for small businesses',
    features: [
      'Up to 5 Pages',
      'Responsive Design',
      'Basic SEO Setup',
      'Contact Form',
      '1 Month Support',
    ],
    featured: false,
    cta: 'Get Started',
  },
  {
    plan: 'Professional',
    badge: 'Most Popular',
    amount: '₹39,999',
    period: 'One-time payment',
    sub: 'For growing businesses',
    features: [
      'Up to 15 Pages + CMS',
      'Custom UI/UX Design',
      'Advanced SEO + Analytics',
      'E-Commerce Ready',
      'API Integrations',
      '3 Months Support',
    ],
    featured: true,
    cta: 'Get Started',
  },
  {
    plan: 'Enterprise',
    badge: null,
    amount: 'Custom',
    period: 'Tailored quote',
    sub: 'For large-scale projects',
    features: [
      'Unlimited Pages & Features',
      'Custom App Development',
      'Dedicated Project Manager',
      'Priority Support 24/7',
      'SLA Guaranteed',
    ],
    featured: false,
    cta: 'Talk to Sales',
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative py-16 sm:py-24 px-4 sm:px-[5vw] overflow-hidden"
      style={{ background: 'var(--color-background-alt)' }}
    >
      {/* ── Subtle background orbs ── */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,200,0.08) 0%, transparent 70%)',
          animation: 'pricingOrb 10s ease-in-out infinite',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(16,40,100,0.12) 0%, transparent 70%)',
          animation: 'pricingOrb 12s ease-in-out infinite reverse',
        }}
      />

      {/* ── Header ── */}
      <ScrollReveal>
        <div className="text-center mb-12 sm:mb-16 relative z-10">
          <p className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3">
            Transparent Pricing
          </p>
          <h2
            className="font-extrabold text-foreground leading-[1.1] mb-4"
            style={{ fontSize: 'clamp(28px, 3.5vw, 52px)' }}
          >
            Simple, Fair Pricing
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed max-w-[520px] mx-auto">
            No hidden fees. Pick a plan that fits your project, or contact us for a custom quote.
          </p>
        </div>
      </ScrollReveal>

      {/* ── Cards grid ── */}
      <div className="relative z-10 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {pricingPlans.map((plan, index) => (
          <ScrollReveal key={plan.plan} delay={index * 100}>
            <div
              className={`relative flex flex-col h-full rounded-2xl sm:rounded-3xl overflow-visible transition-all duration-300 group ${
                plan.featured
                  ? 'md:-translate-y-3 hover:md:-translate-y-5'
                  : 'hover:-translate-y-2'
              }`}
              style={
                plan.featured
                  ? {
                      background: 'linear-gradient(160deg, #102864 0%, #0a1c45 100%)',
                      boxShadow: '0 24px 64px rgba(0,212,200,0.18), 0 0 0 1px rgba(0,212,200,0.2)',
                    }
                  : {
                      background: 'var(--color-card)',
                      boxShadow: '0 8px 32px rgba(16,40,100,0.08)',
                      border: '1px solid var(--color-border)',
                    }
              }
            >
              {/* Featured card: animated accent top bar */}
              {plan.featured && (
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
                  style={{
                    background: 'linear-gradient(90deg, #00d4c8, #102864, #00d4c8)',
                    backgroundSize: '200% 100%',
                    animation: 'gradientSlide 3s linear infinite',
                  }}
                />
              )}

              {/* Badge — inside card, not absolute outside */}
              {plan.badge && (
                <div className="flex justify-center pt-5 pb-0">
                  <span
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-extrabold tracking-[0.12em] uppercase"
                    style={{
                      background: 'rgba(0,212,200,0.15)',
                      color: '#00d4c8',
                      border: '1px solid rgba(0,212,200,0.3)',
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent"
                      style={{ animation: 'pulse 1.5s ease-in-out infinite' }}
                    />
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Card body */}
              <div className={`flex flex-col flex-1 p-6 sm:p-8 ${plan.badge ? 'pt-4' : ''}`}>
                {/* Plan name */}
                <p
                  className="text-[11px] font-bold tracking-[0.14em] uppercase mb-4"
                  style={{ color: plan.featured ? 'rgba(0,212,200,0.8)' : 'var(--color-foreground-muted)' }}
                >
                  {plan.plan}
                </p>

                {/* Price */}
                <div className="mb-1">
                  <span
                    className="font-extrabold leading-none"
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(34px, 5vw, 48px)',
                      color: plan.featured ? '#ffffff' : 'var(--color-foreground)',
                    }}
                  >
                    {plan.amount}
                  </span>
                </div>
                <p
                  className="text-xs mb-0.5"
                  style={{ color: plan.featured ? 'rgba(255,255,255,0.5)' : 'var(--color-foreground-muted)' }}
                >
                  {plan.period}
                </p>
                <p
                  className="text-xs mb-7"
                  style={{ color: plan.featured ? 'rgba(255,255,255,0.4)' : 'var(--color-foreground-muted)' }}
                >
                  {plan.sub}
                </p>

                {/* Divider */}
                <div
                  className="h-px mb-6"
                  style={{
                    background: plan.featured
                      ? 'rgba(255,255,255,0.1)'
                      : 'var(--color-border)',
                  }}
                />

                {/* Features */}
                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          background: plan.featured
                            ? 'rgba(0,212,200,0.18)'
                            : 'rgba(0,212,200,0.10)',
                        }}
                      >
                        <Check
                          className="w-3 h-3"
                          style={{ color: '#00d4c8' }}
                          strokeWidth={2.5}
                        />
                      </span>
                      <span
                        className="text-sm"
                        style={{
                          color: plan.featured
                            ? 'rgba(255,255,255,0.78)'
                            : 'var(--color-foreground-muted)',
                        }}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="#contact"
                  className={`block text-center py-3.5 rounded-xl font-heading text-sm font-bold tracking-wide no-underline transition-all duration-200 hover:-translate-y-0.5 ${
                    plan.featured
                      ? ''
                      : 'hover:bg-primary hover:text-white'
                  }`}
                  style={
                    plan.featured
                      ? {
                          background: 'linear-gradient(135deg, #00d4c8, #00ede0)',
                          color: '#0a1c45',
                          boxShadow: '0 4px 20px rgba(0,212,200,0.35)',
                        }
                      : {
                          background: 'transparent',
                          color: 'var(--color-primary)',
                          border: '1.5px solid var(--color-primary)',
                        }
                  }
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* ── Footer note ── */}
      <ScrollReveal delay={350}>
        <p className="text-center text-xs text-foreground-muted mt-10 relative z-10">
          All plans include free consultation. Have questions?{' '}
          <Link href="#contact" className="text-accent underline underline-offset-2 hover:text-accent-hover transition-colors">
            Contact us
          </Link>
        </p>
      </ScrollReveal>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes pricingOrb {
          0%, 100% { transform: scale(1) translate(0, 0); }
          50%       { transform: scale(1.15) translate(-15px, 15px); }
        }
        @keyframes gradientSlide {
          0%   { background-position: 0% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.4); }
        }
      `}</style>
    </section>
  );
}