import { ScrollReveal } from '@/components/ui/ScrollReveal';

const portfolioItems = [
  { gradient: 'from-primary to-[#0097a7]', emoji: '🛒', title: 'LuxeCart', subtitle: 'E-Commerce Platform', overlay: 'LuxeCart E-Commerce', tech: 'Fashion & Lifestyle · React + Node.js' },
  { gradient: 'from-[#1b5e20] to-primary', emoji: '📈', title: 'GreenMetrics', subtitle: 'SaaS Dashboard', overlay: 'GreenMetrics SaaS', tech: 'FinTech · Next.js + PostgreSQL' },
  { gradient: 'from-[#6a1b9a] to-primary', emoji: '🎓', title: 'SkillUp LMS', subtitle: 'Learning Platform', overlay: 'SkillUp LMS', tech: 'EdTech · React Native + Firebase' },
  { gradient: 'from-[#e65100] to-primary', emoji: '🏥', title: 'MediEase', subtitle: 'Clinic Management', overlay: 'MediEase Clinic', tech: 'Healthcare · Vue.js + Laravel' },
  { gradient: 'from-[#b71c1c] to-[#0a3d62]', emoji: '🚗', title: 'DriveNow', subtitle: 'Mobile App', overlay: 'DriveNow Mobile App', tech: 'Automotive · React Native' },
  { gradient: 'from-primary to-[#f9a825]', emoji: '🏨', title: 'StayLux', subtitle: 'Hotel Booking Platform', overlay: 'StayLux Booking', tech: 'Hospitality · Next.js + Stripe' },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-16 sm:py-24 px-[4vw] sm:px-[5vw] bg-background-alt">
      <ScrollReveal>
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            Our Work
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-foreground leading-[1.1] mb-4.5">
            Portfolio Highlights
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed max-w-[560px] mx-auto">
            A selection of projects we've delivered for clients across industries.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {portfolioItems.map((item, index) => (
            <div key={index} className="rounded-2xl overflow-hidden relative aspect-[4/3] cursor-pointer group hover:scale-[1.02] transition-transform duration-250">
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} flex items-center justify-center text-5xl sm:text-6xl`}>
                {item.emoji}
              </div>
              
              {/* Always visible title */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-primary-deep/85 to-transparent">
                <h4 className="text-xs sm:text-sm font-bold text-white">{item.title}</h4>
                <p className="text-[10px] sm:text-xs text-white/65">{item.subtitle}</p>
              </div>
              
              {/* Hover overlay - tap to reveal on mobile */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/92 via-primary-deep/30 to-transparent flex flex-col justify-end p-4 sm:p-6 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300">
                <h4 className="text-base sm:text-lg font-bold text-white">{item.overlay}</h4>
                <p className="text-[10px] sm:text-xs text-white/70 mt-1">{item.tech}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
