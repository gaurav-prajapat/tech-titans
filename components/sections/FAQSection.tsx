'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const faqs = [
  {
    question: 'How long does it take to build a website?',
    answer: 'Typical timelines range from 2–4 weeks for a standard website to 3–6 months for complex web applications. We share a detailed project timeline after the discovery call so you always know what to expect.',
  },
  {
    question: 'Do you offer post-launch support?',
    answer: 'Yes! Every project includes a support period (1–3 months depending on your plan). After that, we offer affordable monthly maintenance packages covering security updates, performance monitoring, and feature additions.',
  },
  {
    question: 'Can I use your ready-made products and customize them?',
    answer: 'Absolutely. All our products are built to be white-labeled and fully customized to match your brand identity, business logic, and feature requirements. We handle every aspect of customization for you.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer: 'Our primary stack includes React, Next.js, React Native, Node.js, Laravel, Python (Django/FastAPI), PostgreSQL, MongoDB, Firebase, and AWS/GCP cloud infrastructure. We choose the right tools for your specific project needs.',
  },
  {
    question: 'How do payments and project milestones work?',
    answer: 'We follow a milestone-based payment structure: typically 30% upfront, 40% at design approval, and 30% upon delivery. This ensures alignment at every stage and protects both parties throughout the project.',
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-[5vw] bg-background">
      <ScrollReveal>
        <div className="text-center mb-16">
          <div className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            Got Questions?
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-foreground leading-[1.1] mb-4.5">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-foreground-muted leading-relaxed max-w-[560px] mx-auto">
            Everything you need to know before getting started with Tech Titans.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="max-w-[800px] mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full bg-none border-none py-6 text-left cursor-pointer flex justify-between items-center gap-5 font-heading text-base font-bold text-foreground"
              >
                <span>{faq.question}</span>
                <span
                  className={`w-7 h-7 rounded-full bg-background-alt flex items-center justify-center text-lg text-primary flex-shrink-0 transition-all duration-250 ${
                    openIndex === index ? 'rotate-45 bg-primary text-white' : ''
                  }`}
                >
                  <Plus className="w-4 h-4" />
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-350 ${
                  openIndex === index ? 'max-h-[300px] pb-6' : 'max-h-0'
                }`}
              >
                <p className="text-sm text-foreground-muted leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
