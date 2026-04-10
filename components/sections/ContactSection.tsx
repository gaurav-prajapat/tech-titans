'use client';

import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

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
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 px-[5vw] bg-primary-deep">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-20 items-start">
        {/* Info */}
        <ScrollReveal>
          <div className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-3.5">
            Get In Touch
          </div>
          <h2 className="text-[clamp(30px,3.5vw,52px)] font-extrabold text-white leading-[1.1] mb-6">
            Let's Build Something <span className="text-accent">Amazing</span>
          </h2>
          <div className="text-white/75">
            <p className="text-base leading-relaxed mb-10">
              Ready to transform your business digitally? Tell us about your project and we'll get back to you within 24 hours.
            </p>
            
            <div className="flex gap-4 items-center mb-5.5">
              <div className="w-[46px] h-[46px] rounded-xl bg-accent/12 border border-accent/25 flex items-center justify-center text-xl flex-shrink-0">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h5 className="text-xs text-white/50 mb-0.5">Email</h5>
                <p className="text-sm text-white">hello@techtitans.in</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-center mb-5.5">
              <div className="w-[46px] h-[46px] rounded-xl bg-accent/12 border border-accent/25 flex items-center justify-center text-xl flex-shrink-0">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h5 className="text-xs text-white/50 mb-0.5">Phone</h5>
                <p className="text-sm text-white">+91 98765 43210</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-center mb-5.5">
              <div className="w-[46px] h-[46px] rounded-xl bg-accent/12 border border-accent/25 flex items-center justify-center text-xl flex-shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h5 className="text-xs text-white/50 mb-0.5">Office</h5>
                <p className="text-sm text-white">Indore, Madhya Pradesh, India</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-center">
              <div className="w-[46px] h-[46px] rounded-xl bg-accent/12 border border-accent/25 flex items-center justify-center text-xl flex-shrink-0">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h5 className="text-xs text-white/50 mb-0.5">Working Hours</h5>
                <p className="text-sm text-white">Mon – Sat, 9:00 AM – 7:00 PM IST</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Form */}
        <ScrollReveal delay={100}>
          <div className="bg-white rounded-3xl p-12 px-10">
            <h3 className="font-heading text-xl font-extrabold mb-7">Start Your Project</h3>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✓</div>
                <h4 className="font-heading text-xl font-bold text-foreground mb-2">Message Sent!</h4>
                <p className="text-foreground-muted">We'll contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-foreground tracking-wide">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Arjun"
                      required
                      className="px-4 py-3.5 border-[1.5px] border-border rounded-lg text-sm text-foreground outline-none transition-colors duration-200 focus:border-primary bg-background-alt"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-foreground tracking-wide">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Sharma"
                      required
                      className="px-4 py-3.5 border-[1.5px] border-border rounded-lg text-sm text-foreground outline-none transition-colors duration-200 focus:border-primary bg-background-alt"
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 mb-5">
                  <label className="text-xs font-semibold text-foreground tracking-wide">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="px-4 py-3.5 border-[1.5px] border-border rounded-lg text-sm text-foreground outline-none transition-colors duration-200 focus:border-primary bg-background-alt"
                  />
                </div>
                
                <div className="flex flex-col gap-2 mb-5">
                  <label className="text-xs font-semibold text-foreground tracking-wide">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="px-4 py-3.5 border-[1.5px] border-border rounded-lg text-sm text-foreground outline-none transition-colors duration-200 focus:border-primary bg-background-alt"
                  />
                </div>
                
                <div className="flex flex-col gap-2 mb-5">
                  <label className="text-xs font-semibold text-foreground tracking-wide">Service Interested In</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="px-4 py-3.5 border-[1.5px] border-border rounded-lg text-sm text-foreground outline-none transition-colors duration-200 focus:border-primary bg-background-alt"
                  >
                    <option value="">Select a service...</option>
                    <option>Website Development</option>
                    <option>Mobile Application</option>
                    <option>E-Commerce Solution</option>
                    <option>SaaS / Cloud App</option>
                    <option>Ready-Made Product</option>
                    <option>Other</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-2 mb-5">
                  <label className="text-xs font-semibold text-foreground tracking-wide">Budget Range</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="px-4 py-3.5 border-[1.5px] border-border rounded-lg text-sm text-foreground outline-none transition-colors duration-200 focus:border-primary bg-background-alt"
                  >
                    <option value="">Select budget...</option>
                    <option>Under ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>₹1,00,000+</option>
                    <option>Let's discuss</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-2 mb-5">
                  <label className="text-xs font-semibold text-foreground tracking-wide">Tell Us About Your Project</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, goals, timeline..."
                    required
                    rows={5}
                    className="px-4 py-3.5 border-[1.5px] border-border rounded-lg text-sm text-foreground outline-none transition-colors duration-200 focus:border-primary bg-background-alt resize-vertical"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white py-4 border-none rounded-lg font-heading text-base font-bold tracking-wide cursor-pointer transition-all duration-200 hover:bg-primary-light hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
