import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const pricingPlans = [
  {
    plan: 'Starter',
    amount: '₹14,999',
    period: 'One-time · Small business website',
    features: ['Up to 5 Pages', 'Responsive Design', 'Basic SEO Setup', 'Contact Form', '1 Month Support'],
    featured: false,
  },
  {
    plan: 'Professional',
    amount: '₹39,999',
    period: 'One-time · Growing businesses',
    features: ['Up to 15 Pages + CMS', 'Custom UI/UX Design', 'Advanced SEO + Analytics', 'E-Commerce Ready', 'API Integrations', '3 Months Support'],
    featured: true,
  },
  {
    plan: 'Enterprise',
    amount: 'Custom',
    period: 'Tailored to your requirements',
    features: ['Unlimited Pages & Features', 'Custom App Development', 'Dedicated Project Manager', 'Priority Support 24/7', 'SLA Guaranteed'],
    featured: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 px-[5vw] bg-background-alt">
      <ScrollReveal>
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            Transparent Pricing
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-foreground leading-[1.1] mb-4.5">
            Simple, Fair Pricing
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed max-w-[560px] mx-auto">
            No hidden fees. Pick a plan that fits your project, or contact us for a custom quote.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              hover={false}
              className={`p-10 relative ${
                plan.featured
                  ? 'bg-primary border-primary scale-[1.04] hover:scale-[1.04] hover:-translate-y-1'
                  : 'hover:-translate-y-1.5'
              } transition-all duration-300 hover:shadow-xl hover:shadow-primary/15`}
            >
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-primary-deep font-heading text-[11px] font-extrabold tracking-[0.1em] uppercase px-4 py-1.5 rounded-full">
                  MOST POPULAR
                </div>
              )}
              
              <div className={`text-xs font-bold tracking-[0.12em] uppercase mb-3 ${plan.featured ? 'text-accent' : 'text-accent'}`}>
                {plan.plan}
              </div>
              
              <div className={`font-heading text-5xl font-extrabold leading-none mb-1.5 ${plan.featured ? 'text-white' : 'text-foreground'}`}>
                {plan.amount}
              </div>
              
              <div className={`text-sm mb-7 ${plan.featured ? 'text-white/60' : 'text-foreground-muted'}`}>
                {plan.period}
              </div>
              
              <ul className="list-none mb-8">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className={`text-sm flex gap-2.5 items-center py-2 border-b ${
                      plan.featured
                        ? 'text-white/75 border-white/12'
                        : 'text-foreground-muted border-border'
                    }`}
                  >
                    <span className="w-5 h-5 bg-accent/15 text-accent rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link
                href="#contact"
                className={`block text-center py-3.5 rounded-lg font-heading text-sm font-bold tracking-wide no-underline transition-all duration-200 ${
                  plan.featured
                    ? 'bg-accent text-primary-deep hover:bg-accent-hover'
                    : 'border-[1.5px] border-primary text-primary hover:bg-primary hover:text-white'
                }`}
              >
                {plan.featured ? 'Get Started' : plan.plan === 'Enterprise' ? 'Talk to Sales' : 'Get Started'}
              </Link>
            </Card>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
