import { ScrollReveal } from '@/components/ui/ScrollReveal';

const steps = [
  {
    num: '01',
    title: 'Discovery & Strategy',
    description: 'We understand your goals, audience, and competitors to craft the perfect digital strategy for your project.',
  },
  {
    num: '02',
    title: 'Design & Prototype',
    description: 'Our designers create stunning wireframes and interactive prototypes before a single line of code is written.',
  },
  {
    num: '03',
    title: 'Build & Test',
    description: 'Our engineers build, test, and optimize every feature with precision — quality is non-negotiable at Tech Titans.',
  },
  {
    num: '04',
    title: 'Launch & Support',
    description: 'We deploy your product, handle go-live, and provide ongoing maintenance and support to keep it thriving.',
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-16 sm:py-24 px-[4vw] sm:px-[5vw] bg-background">
      <ScrollReveal>
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            How We Work
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-foreground leading-[1.1] mb-4.5">
            Our 4-Step Process
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed max-w-[560px] mx-auto">
            A proven workflow that transforms your idea into a world-class digital product efficiently and transparently.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-0 relative">
          {/* Connecting Line - Desktop Only */}
          <div className="hidden lg:block absolute top-9 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-accent to-primary z-0" />
          
          {steps.map((step, index) => (
            <div key={index} className="text-center px-3 sm:px-5 relative z-10">
              <div className="w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] rounded-full bg-primary border-4 border-white shadow-[0_0_0_3px_var(--accent)] flex items-center justify-center font-heading text-lg sm:text-xl font-extrabold text-white mx-auto mb-4 sm:mb-6">
                {step.num}
              </div>
              <h4 className="text-sm sm:text-base font-bold mb-2 sm:mb-2.5">{step.title}</h4>
              <p className="text-[11px] sm:text-xs text-foreground-muted leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
