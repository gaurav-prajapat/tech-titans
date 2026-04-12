import Link from 'next/link';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const words = ['Stunning', 'Powerful', 'Scalable', 'Modern', 'Fast'];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-[80px] sm:pt-[100px] pb-[48px] sm:pb-[64px] px-4 sm:px-[5vw]"
      style={{ background: 'var(--gradient-hero, #040d1a)' }}
    >
      {/* ── Animated grid ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,200,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,200,0.07) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          animation: 'gridDrift 20s linear infinite',
        }}
      />

      {/* ── Floating orbs ── */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(280px, 45vw, 640px)',
          height: 'clamp(280px, 45vw, 640px)',
          right: '-10%',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'radial-gradient(circle, rgba(0,212,200,0.20) 0%, transparent 70%)',
          animation: 'orbPulse 6s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(160px, 25vw, 360px)',
          height: 'clamp(160px, 25vw, 360px)',
          left: '-5%',
          bottom: '10%',
          background: 'radial-gradient(circle, rgba(0,212,200,0.10) 0%, transparent 70%)',
          animation: 'orbPulse 8s ease-in-out infinite reverse',
        }}
      />

      {/* ── Floating particles ── */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${4 + (i % 3) * 3}px`,
            height: `${4 + (i % 3) * 3}px`,
            background: 'rgba(0,212,200,0.6)',
            top: `${15 + i * 13}%`,
            left: `${10 + i * 14}%`,
            animation: `floatParticle ${4 + i * 0.8}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-[720px]">
        {/* Badge */}
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 bg-accent/12 border border-accent/35 text-accent text-xs tracking-[0.12em] uppercase font-semibold px-4 py-1.5 rounded-full mb-6 sm:mb-7">
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            Building Digital Empires
          </div>
        </ScrollReveal>

        {/* Headline */}
        <ScrollReveal delay={100}>
          <h1
            className="font-extrabold leading-[1.06] text-white mb-5 sm:mb-6"
            style={{ fontSize: 'clamp(36px, 6.5vw, 82px)' }}
          >
            We Build{' '}
            <span className="relative inline-block">
              <span
                className="text-accent"
                style={{ animation: 'shimmer 3s ease-in-out infinite' }}
              >
                Digital
              </span>
            </span>
            <br />
            Future for Your
            <br />
            Business
          </h1>
        </ScrollReveal>

        {/* Animated rotating words */}
        <ScrollReveal delay={150}>
          <div className="flex items-center gap-3 mb-4 sm:mb-5">
            <span className="text-white/50 text-sm sm:text-base font-light">We create</span>
            <div
              className="overflow-hidden"
              style={{ height: '28px' }}
            >
              <div style={{ animation: 'wordCycle 10s steps(5, end) infinite' }}>
                {words.map((word) => (
                  <div
                    key={word}
                    className="font-bold text-accent text-sm sm:text-base"
                    style={{ height: '28px', lineHeight: '28px' }}
                  >
                    {word} Websites
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Description */}
        <ScrollReveal delay={200}>
          <p
            className="font-light text-white/70 leading-relaxed mb-10 sm:mb-12"
            style={{ fontSize: 'clamp(15px, 1.6vw, 18px)', maxWidth: '560px' }}
          >
            From stunning websites to powerful applications — Tech Titans transforms
            your vision into digital reality. We deliver cutting-edge solutions that
            drive real results.
          </p>
        </ScrollReveal>

        {/* CTAs */}
        <ScrollReveal delay={300}>
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 mb-12 sm:mb-16">
            <Link
              href="#products"
              className="relative overflow-hidden bg-accent text-primary-deep px-8 py-4 rounded-lg font-heading text-sm font-bold tracking-wide no-underline text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl group"
              style={{ boxShadow: '0 0 0 0 rgba(0,212,200,0)' }}
            >
              <span className="relative z-10">Explore Products</span>
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.15), transparent)' }}
              />
            </Link>
            <Link
              href="#portfolio"
              className="border-[1.5px] border-white/35 text-white px-8 py-[15px] rounded-lg font-heading text-sm font-semibold tracking-wide no-underline text-center transition-all duration-200 hover:border-accent/70 hover:bg-accent/8 hover:-translate-y-0.5"
            >
              View Portfolio
            </Link>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal delay={400}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-10 pt-8 border-t border-white/10">
            {[
              { value: '150+', label: 'Projects Delivered' },
              { value: '98%', label: 'Client Satisfaction' },
              { value: '5+', label: 'Years Experience' },
              { value: '30+', label: 'Team Members' },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <div
                  className="font-heading font-extrabold text-accent leading-none transition-transform duration-200 group-hover:scale-105"
                  style={{ fontSize: 'clamp(26px, 3.5vw, 38px)' }}
                >
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs text-white/50 mt-1.5 tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* ── Keyframe styles ── */}
      <style>{`
        @keyframes gridDrift {
          0%   { background-position: 0 0; }
          100% { background-position: 56px 56px; }
        }
        @keyframes orbPulse {
          0%, 100% { transform: translateY(-50%) scale(1);   opacity: 1; }
          50%       { transform: translateY(-52%) scale(1.08); opacity: 0.85; }
        }
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0)    opacity(1); }
          50%       { transform: translateY(-18px) opacity(0.5); }
        }
        @keyframes shimmer {
          0%, 100% { text-shadow: 0 0 20px rgba(0,212,200,0.4); }
          50%       { text-shadow: 0 0 40px rgba(0,212,200,0.9), 0 0 80px rgba(0,212,200,0.3); }
        }
        @keyframes wordCycle {
          0%   { transform: translateY(0); }
          20%  { transform: translateY(-28px); }
          40%  { transform: translateY(-56px); }
          60%  { transform: translateY(-84px); }
          80%  { transform: translateY(-112px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}