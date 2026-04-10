import { Card } from '@/components/ui/Card';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const testimonials = [
  {
    initials: 'AK',
    name: 'Arjun Kapoor',
    role: 'CEO, FashionHub India',
    text: "Tech Titans delivered our e-commerce platform ahead of schedule and it's performing beyond our expectations. Sales doubled in the first quarter after launch.",
  },
  {
    initials: 'PS',
    name: 'Priya Sharma',
    role: 'CTO, DataMetrics Pvt. Ltd.',
    text: "The SaaS dashboard they built for us is clean, fast, and our clients absolutely love it. The team was responsive and professional throughout.",
  },
  {
    initials: 'RV',
    name: 'Rahul Verma',
    role: 'Founder, QuickDeliver',
    text: "From ideation to delivery, Tech Titans was a true partner. The mobile app they built has 4.8 stars on both stores. Exceptional work!",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 px-[5vw] bg-background">
      <ScrollReveal>
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            Client Love
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-foreground leading-[1.1] mb-4.5">
            What Our Clients Say
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed max-w-[560px] mx-auto">
            Don't take our word for it — here's what the people we've worked with have to say.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {testimonials.map((testimonial, index) => (
          <ScrollReveal key={index} delay={index * 50}>
            <Card className="p-8 bg-background-alt">
              <div className="text-accent2 text-lg mb-4">★★★★★</div>
              <p className="text-sm text-foreground-muted leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3.5">
                <div className="w-[46px] h-[46px] rounded-full gradient-primary flex items-center justify-center font-heading text-base font-bold text-white">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="text-sm font-bold">{testimonial.name}</div>
                  <div className="text-xs text-foreground-muted">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
