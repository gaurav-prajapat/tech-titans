import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const products = [
  {
    gradient: 'from-primary to-primary-light',
    emoji: '🏢',
    badge: 'Business',
    title: 'TitanBiz — Corporate Website',
    description: 'A fully responsive, SEO-optimized corporate website template designed for modern businesses ready to impress.',
    features: ['Multi-page layout with CMS', 'SEO + Analytics integrated', 'Contact & booking forms', '3 months free support'],
    price: '₹24,999',
  },
  {
    gradient: 'from-[#0a3d62] to-[#0097a7]',
    emoji: '🛍️',
    badge: 'E-Commerce',
    title: 'TitanStore — Online Shop',
    description: 'Launch your online store in days with our pre-built e-commerce solution powered by secure payment gateways.',
    features: ['Razorpay / Stripe / PayPal', 'Inventory & order management', 'Customer dashboard', 'Mobile-first design'],
    price: '₹39,999',
  },
  {
    gradient: 'from-primary to-[#6a1b9a]',
    emoji: '📊',
    badge: 'SaaS',
    title: 'TitanDash — SaaS Dashboard',
    description: 'A powerful admin dashboard and analytics platform. Perfect for SaaS startups needing a clean, scalable UI.',
    features: ['Role-based access control', 'Real-time analytics', 'REST API & webhooks', 'White-label ready'],
    price: '₹59,999',
  },
  {
    gradient: 'from-[#1b5e20] to-primary',
    emoji: '📱',
    badge: 'Mobile',
    title: 'TitanApp — Mobile Starter',
    description: 'Cross-platform React Native app starter with auth, push notifications, and a beautiful UI kit ready to go.',
    features: ['iOS + Android', 'Firebase auth & notifications', 'Offline support', 'App Store submission help'],
    price: '₹49,999',
  },
  {
    gradient: 'from-[#b71c1c] to-primary',
    emoji: '🎓',
    badge: 'EdTech',
    title: 'TitanLearn — LMS Platform',
    description: 'A full-featured learning management system to sell courses, track student progress, and issue certificates.',
    features: ['Video streaming & quizzes', 'Student & instructor portals', 'Certificate generation', 'Payment gateway included'],
    price: '₹74,999',
  },
  {
    gradient: 'from-[#e65100] to-primary',
    emoji: '🏥',
    badge: 'Healthcare',
    title: 'TitanCare — Clinic Portal',
    description: 'A patient management system for clinics and hospitals — appointments, records, billing, and telemedicine-ready.',
    features: ['Appointment booking', 'Electronic health records', 'Billing & invoicing', 'Telemedicine ready'],
    price: '₹89,999',
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="py-16 sm:py-24 px-[4vw] sm:px-[5vw] bg-background-alt">
      <ScrollReveal>
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            Our Products
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-foreground leading-[1.1] mb-4.5">
            Ready-Made Digital Products
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed max-w-[560px] mx-auto">
            Pre-built, customizable solutions that give your business a powerful head start. Launch faster, scale smarter.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {products.map((product, index) => (
          <ScrollReveal key={index} delay={index * 50}>
            <Card>
              <div className={`h-[160px] sm:h-[200px] bg-gradient-to-br ${product.gradient} flex items-center justify-center text-5xl sm:text-6xl relative overflow-hidden`}>
                <span className="relative z-10">{product.emoji}</span>
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/50 to-transparent" />
              </div>
              <div className="p-5 sm:p-6">
                <Badge variant="default" className="mb-3">{product.badge}</Badge>
                <h3 className="text-lg font-bold mb-2">{product.title}</h3>
                <p className="text-sm text-foreground-muted leading-relaxed mb-4.5">{product.description}</p>
                <ul className="list-none mb-5">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="text-xs text-foreground-muted flex items-center gap-2 mb-1.5">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="font-heading text-xl sm:text-2xl font-extrabold text-primary mb-4">
                  {product.price} <span className="text-xs font-normal text-foreground-muted">/ one-time</span>
                </div>
                <Link
                  href="#contact"
                  className="inline-block w-full sm:w-auto bg-primary text-white px-6 py-2.5 rounded-lg font-heading text-xs font-bold tracking-wide no-underline transition-all duration-200 hover:bg-primary-light hover:-translate-y-0.5 text-center"
                >
                  Get This Product
                </Link>
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
