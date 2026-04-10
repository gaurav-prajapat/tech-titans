import Link from 'next/link';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen gradient-hero flex items-center relative overflow-hidden pt-[100px] pb-[60px] px-[5vw]">
      {/* Grid Background */}
      <div className="absolute inset-0" style={{
        backgroundImage: `
          linear-gradient(rgba(0,212,200,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,200,0.06) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px'
      }} />
      
      {/* Glow Effect */}
      <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(0,212,200,0.18)_0%,transparent_70%)] rounded-full pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 max-w-[700px]">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 bg-accent/12 border border-accent/35 text-accent text-xs tracking-[0.1em] uppercase font-semibold px-4 py-1.5 rounded-full mb-7">
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            Building Digital Empires
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={100}>
          <h1 className="text-[clamp(42px,6vw,80px)] font-extrabold leading-[1.05] text-white mb-6">
            We Build the <span className="text-accent">Digital</span>
            <br />
            Future for Your
            <br />
            Business
          </h1>
        </ScrollReveal>
        
        <ScrollReveal delay={200}>
          <p className="text-lg font-light text-white/72 leading-relaxed max-w-[560px] mb-12">
            From stunning websites to powerful applications — Tech Titans transforms your vision into digital reality. We deliver cutting-edge solutions that drive real results.
          </p>
        </ScrollReveal>
        
        <ScrollReveal delay={300}>
          <div className="flex gap-4 flex-wrap mb-16">
            <Link
              href="#products"
              className="bg-accent text-primary-deep px-9 py-4 rounded-lg font-heading text-sm font-bold tracking-wide no-underline transition-all duration-200 hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/35"
            >
              Explore Products
            </Link>
            <Link
              href="#portfolio"
              className="border-[1.5px] border-white/40 text-white px-9 py-[15px] rounded-lg font-heading text-sm font-semibold tracking-wide no-underline transition-all duration-200 hover:border-white hover:bg-white/8"
            >
              View Portfolio
            </Link>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={400}>
          <div className="flex gap-12 mt-16 pt-10 border-t border-white/10 flex-wrap">
            <div>
              <div className="font-heading text-[36px] font-extrabold text-accent leading-none">150+</div>
              <div className="text-xs text-white/55 mt-1 tracking-wide">Projects Delivered</div>
            </div>
            <div>
              <div className="font-heading text-[36px] font-extrabold text-accent leading-none">98%</div>
              <div className="text-xs text-white/55 mt-1 tracking-wide">Client Satisfaction</div>
            </div>
            <div>
              <div className="font-heading text-[36px] font-extrabold text-accent leading-none">5+</div>
              <div className="text-xs text-white/55 mt-1 tracking-wide">Years Experience</div>
            </div>
            <div>
              <div className="font-heading text-[36px] font-extrabold text-accent leading-none">30+</div>
              <div className="text-xs text-white/55 mt-1 tracking-wide">Team Members</div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
