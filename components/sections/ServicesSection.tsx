import { Globe, Smartphone, ShoppingCart, Cloud, Palette, Wrench } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Custom, responsive, high-performance websites engineered for conversions and built with the latest frameworks including React, Next.js, and more.',
    tag: 'Web Dev',
  },
  {
    icon: Smartphone,
    title: 'Mobile Applications',
    description: 'Native and cross-platform mobile apps for iOS and Android that provide seamless experiences and keep your users engaged.',
    tag: 'Mobile',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description: 'Full-featured online stores with secure payments, inventory management, and analytics dashboards to scale your sales.',
    tag: 'E-Commerce',
  },
  {
    icon: Cloud,
    title: 'Cloud & SaaS Development',
    description: 'Scalable SaaS platforms and cloud-native applications built on AWS, GCP, and Azure with robust APIs and microservices.',
    tag: 'Cloud',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Research-driven design that converts — from wireframes and prototypes to polished design systems and brand identities.',
    tag: 'Design',
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    description: 'Ongoing support, performance optimization, security updates, and feature additions to keep your digital assets running perfectly.',
    tag: 'Support',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 px-[5vw] bg-background">
      <ScrollReveal>
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            What We Do
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-foreground leading-[1.1] mb-4.5">
            Our Services
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed max-w-[560px] mx-auto">
            Comprehensive digital services to cover every aspect of your online presence and business automation.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {services.map((service, index) => (
          <ScrollReveal key={index} delay={index * 50} className="h-full">
            <Card className="h-full p-9 relative overflow-hidden group flex flex-col">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              <div className="w-[60px] h-[60px] gradient-primary rounded-2xl flex items-center justify-center text-2xl mb-5.5 shrink-0">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-sm text-foreground-muted leading-relaxed mb-6">{service.description}</p>
              <Badge variant="outline" className="mt-auto w-fit">{service.tag}</Badge>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
