'use client';

import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle, Send } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const contactInfo = [
  { icon: Mail,  label: 'Email',         value: 'hello@techtitans.in' },
  { icon: Phone, label: 'Phone',         value: '+91 98765 43210' },
  { icon: MapPin,label: 'Office',        value: 'Indore, Madhya Pradesh, India' },
  { icon: Clock, label: 'Working Hours', value: 'Mon – Sat, 9:00 AM – 7:00 PM IST' },
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ── shared input className ── */
  const inputCls =
    'w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-200 min-h-[46px] ' +
    'bg-background-alt dark:bg-white/5 ' +
    'border border-border dark:border-white/10 ' +
    'text-foreground dark:text-white ' +
    'placeholder:text-foreground-muted/60 dark:placeholder:text-white/40 ' +
    'focus:border-accent focus:bg-white dark:focus:bg-white/8 focus:shadow-[0_0_0_3px_rgba(0,212,200,0.12)]';

  const labelCls = 'block text-[11px] font-semibold tracking-[0.08em] uppercase mb-1.5 text-foreground dark:text-white/70';

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 px-4 sm:px-[5vw] overflow-hidden"
      style={{ background: 'var(--color-primary-deep)' }}
    >
      {/* ── Background decoration ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,200,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,200,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,200,0.10) 0%, transparent 65%)',
          animation: 'ctaOrb 8s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -bottom-40 -right-20 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(16,40,100,0.35) 0%, transparent 65%)',
          animation: 'ctaOrb 10s ease-in-out infinite reverse',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-16 items-start">

        {/* ── Left: Info ── */}
        <ScrollReveal>
          <p className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3">
            Get In Touch
          </p>
          <h2
            className="font-extrabold text-white leading-[1.1] mb-5"
            style={{ fontSize: 'clamp(28px, 3.5vw, 52px)' }}
          >
            Let's Build Something{' '}
            <span
              className="text-accent"
              style={{ animation: 'shimmer 3s ease-in-out infinite' }}
            >
              Amazing
            </span>
          </h2>
          <p className="text-white/65 text-base leading-relaxed mb-10 max-w-[420px]">
            Ready to transform your business digitally? Tell us about your project
            and we'll get back to you within 24 hours.
          </p>

          {/* Contact info cards */}
          <div className="flex flex-col gap-4">
            {contactInfo.map(({ icon: Icon, label, value }, i) => (
              <div
                key={label}
                className="flex gap-4 items-center p-4 rounded-2xl border border-white/8 transition-all duration-300 hover:border-accent/30 hover:bg-white/4 group"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 transition-colors duration-200 group-hover:bg-accent/18">
                  <Icon className="w-4.5 h-4.5 text-accent" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 font-medium tracking-wide uppercase mb-0.5">{label}</p>
                  <p className="text-sm text-white/85 font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* ── Right: Form card ── */}
        <ScrollReveal delay={120}>
          <div
            className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-9 overflow-hidden bg-white dark:bg-gray-800 shadow-2xl dark:shadow-gray-900/50"
          >
            {/* Accent top bar */}
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
              style={{ background: 'linear-gradient(90deg, #00d4c8, #102864)' }}
            />

            {submitted ? (
              <div className="text-center py-14" style={{ animation: 'fadeInUp 0.5s ease' }}>
                <div className="flex justify-center mb-4">
                  <CheckCircle className="w-16 h-16 text-accent" strokeWidth={1.5} />
                </div>
                <h4 className="font-heading text-xl font-bold text-foreground dark:text-white mb-2">
                  Message Sent!
                </h4>
                <p className="text-foreground-muted dark:text-white/60 text-sm">
                  We'll contact you within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-heading text-xl font-extrabold text-foreground dark:text-white mb-1.5">
                  Start Your Project
                </h3>
                <p className="text-foreground-muted dark:text-white/60 text-xs mb-7">
                  Fill in the details below — it takes less than 2 minutes.
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  {/* Name row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className={labelCls}>First Name</label>
                      <input
                        type="text" name="firstName" value={formData.firstName}
                        onChange={handleChange} placeholder="Arjun" required
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Last Name</label>
                      <input
                        type="text" name="lastName" value={formData.lastName}
                        onChange={handleChange} placeholder="Sharma" required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="mb-4">
                    <label className={labelCls}>Email Address</label>
                    <input
                      type="email" name="email" value={formData.email}
                      onChange={handleChange} placeholder="you@example.com" required
                      className={inputCls}
                    />
                  </div>

                  {/* Phone */}
                  <div className="mb-4">
                    <label className={labelCls}>Phone Number</label>
                    <input
                      type="tel" name="phone" value={formData.phone}
                      onChange={handleChange} placeholder="+91 98765 43210"
                      className={inputCls}
                    />
                  </div>

                  {/* Service + Budget row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className={labelCls}>Service</label>
                      <select
                        name="service" value={formData.service}
                        onChange={handleChange} required
                        className={inputCls}
                      >
                        <option value="" className="bg-white dark:bg-gray-800 text-foreground dark:text-white">Select a service...</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">Website Development</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">Mobile Application</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">E-Commerce Solution</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">SaaS / Cloud App</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">Ready-Made Product</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Budget Range</label>
                      <select
                        name="budget" value={formData.budget}
                        onChange={handleChange}
                        className={inputCls}
                      >
                        <option value="" className="bg-white dark:bg-gray-800 text-foreground dark:text-white">Select budget...</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">Under ₹25,000</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">₹25,000 – ₹50,000</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">₹50,000 – ₹1,00,000</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">₹1,00,000+</option>
                        <option className="bg-white dark:bg-gray-800 text-foreground dark:text-white">Let's discuss</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label className={labelCls}>Project Details</label>
                    <textarea
                      name="message" value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your project, goals, timeline..."
                      required rows={4}
                      className={`${inputCls} resize-none min-h-[110px]`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative w-full py-4 rounded-xl font-heading text-sm font-bold tracking-wide text-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed min-h-[52px] flex items-center justify-center gap-2 group"
                    style={{
                      background: isSubmitting
                        ? '#102864'
                        : 'linear-gradient(135deg, #102864 0%, #00d4c8 100%)',
                      boxShadow: '0 4px 24px rgba(0,212,200,0.25)',
                    }}
                  >
                    {/* Shimmer overlay on hover */}
                    <span
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1), transparent)' }}
                    />
                    {isSubmitting ? (
                      <>
                        <span
                          className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                          style={{ animation: 'spin 0.7s linear infinite' }}
                        />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" strokeWidth={2} />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-foreground-muted dark:text-white/50 mt-4">
                    🔒 Your information is secure and never shared.
                  </p>
                </form>
              </>
            )}
          </div>
        </ScrollReveal>
      </div>

      {/* ── Keyframes (scoped to this section) ── */}
      <style>{`
        @keyframes ctaOrb {
          0%, 100% { transform: scale(1) translate(0, 0); }
          50%       { transform: scale(1.1) translate(12px, -12px); }
        }
        @keyframes shimmer {
          0%, 100% { text-shadow: 0 0 20px rgba(0,212,200,0.4); }
          50%       { text-shadow: 0 0 40px rgba(0,212,200,0.9), 0 0 80px rgba(0,212,200,0.3); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}