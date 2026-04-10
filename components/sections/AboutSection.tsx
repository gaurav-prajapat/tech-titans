import { Target, Zap, Shield } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const features = [
  {
    icon: Target,
    title: 'Strategic Approach',
    description: 'Every project starts with understanding your business goals, audience, and competitive landscape before writing a single line of code.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'We use agile methodologies and modern dev stacks to ship high-quality products on time, every time.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'All our products are built with security-first principles — your data and your users\' data stay protected.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-[5vw] bg-background-alt">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Visual */}
        <ScrollReveal>
          <div className="relative flex justify-center">
            <div className="w-[340px] h-[340px] bg-primary rounded-3xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-light to-primary-deep" />
              <div className="relative z-10 text-white text-center">
                <div className="text-6xl font-heading font-extrabold">TT</div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl p-5 shadow-xl shadow-primary/18 min-w-[160px]">
              <div className="font-heading text-[32px] font-extrabold text-primary">150+</div>
              <div className="text-xs text-foreground-muted">Happy Clients</div>
            </div>
          </div>
        </ScrollReveal>

        {/* Content */}
        <ScrollReveal delay={100}>
          <div className="section-label text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            About Tech Titans
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-foreground leading-[1.1] mb-4.5">
            Your Digital Transformation Partner
          </h2>
          <p className="text-foreground-muted leading-[1.8] text-base mb-8">
            Tech Titans is a full-service digital agency specializing in creating bespoke websites and applications that elevate brands and accelerate business growth. We combine technical mastery with strategic thinking to deliver solutions that don't just look great — they perform.
          </p>
          
          <div className="flex flex-col gap-5 mt-9">
            {features.map((feature, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="w-11 h-11 flex-shrink-0 bg-primary/8 rounded-2.5 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-base font-bold mb-1">{feature.title}</h4>
                  <p className="text-sm text-foreground-muted leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
