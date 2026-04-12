import { Target, Zap, Shield } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const features = [
  {
    icon: Target,
    title: 'Strategic Approach',
    description:
      'Every project starts with understanding your business goals, audience, and competitive landscape before writing a single line of code.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description:
      'We use agile methodologies and modern dev stacks to ship high-quality products on time, every time.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description:
      "All our products are built with security-first principles — your data and your users' data stay protected.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 px-4 sm:px-[5vw] bg-background-alt overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* ── Visual column ── */}
        <ScrollReveal>
          {/* Outer wrapper: constrains width, provides safe padding for the floating badge */}
          <div className="relative w-full flex justify-center px-4 pb-10 sm:pb-12">
            {/* Card */}
            <div
              className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-square rounded-3xl flex items-center justify-center overflow-hidden flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, var(--color-primary-light, #1a3a6e), var(--color-primary-deep, #040d1a))',
              }}
            >
              {/* Inner glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 30% 30%, rgba(0,212,200,0.18) 0%, transparent 65%)',
                }}
              />
              {/* Monogram */}
              <span
                className="relative z-10 text-white font-extrabold select-none"
                style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(56px, 14vw, 80px)' }}
              >
                TT
              </span>
            </div>

            {/* Floating badge — anchored inside the padded wrapper so it never overflows */}
            <div
              className="absolute bottom-0 right-4 sm:right-0 bg-white rounded-2xl py-3 px-4 sm:py-4 sm:px-5 shadow-xl"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.13)' }}
            >
              <div
                className="font-extrabold leading-none"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(24px, 5vw, 34px)',
                  color: 'var(--color-primary, #0b1f4a)',
                }}
              >
                150+
              </div>
              <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 whitespace-nowrap">
                Happy Clients
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* ── Content column ── */}
        <ScrollReveal delay={100}>
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3">
              About Tech Titans
            </p>

            <h2
              className="font-extrabold leading-[1.1] text-foreground mb-5"
              style={{ fontSize: 'clamp(28px, 3.5vw, 52px)' }}
            >
              Your Digital Transformation Partner
            </h2>

            <p className="text-foreground-muted leading-[1.8] text-base mb-8">
              Tech Titans is a full-service digital agency specializing in creating
              bespoke websites and applications that elevate brands and accelerate
              business growth. We combine technical mastery with strategic thinking to
              deliver solutions that don't just look great — they perform.
            </p>

            {/* Feature list */}
            <div className="flex flex-col gap-5">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div
                    className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(var(--color-primary-rgb, 11,31,74), 0.08)' }}
                  >
                    <feature.icon
                      className="w-4.5 h-4.5 sm:w-5 sm:h-5"
                      style={{ color: 'var(--color-primary, #0b1f4a)' }}
                      strokeWidth={2}
                    />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold mb-1 text-foreground">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-foreground-muted leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}