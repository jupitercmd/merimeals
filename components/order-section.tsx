'use client';

import { useState, FormEvent } from 'react';

export default function OrderSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    mealSelection: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('[v0] Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="order" className="py-20 bg-cream">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-primary font-sans text-sm font-semibold tracking-wider uppercase mb-2">
            Ready to Order?
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Place Your Order Today
          </h2>
          <p className="text-lg text-foreground/60 font-sans max-w-xl mx-auto">
            Order by Sunday for delivery Monday–Thursday. Fresh, organic, homemade.
          </p>
        </div>

        <div className="bg-primary-foreground rounded-2xl shadow-lg p-8 md:p-10">
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                Thank you for your order!
              </h3>
              <p className="text-foreground/60 font-sans mb-6">
                We&apos;ve received your information and will be in touch within 24 hours to confirm your meal preferences and delivery details.
              </p>
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-6 py-3 bg-sage text-primary-foreground font-sans font-semibold rounded-full hover:opacity-90 transition-all"
              >
                Browse Menu Again
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block font-sans text-sm font-semibold text-foreground mb-2">
                  Full Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-foreground/10 rounded-lg font-sans text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-sans text-sm font-semibold text-foreground mb-2">
                  Email Address <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-foreground/10 rounded-lg font-sans text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block font-sans text-sm font-semibold text-foreground mb-2">
                  Phone Number <span className="text-primary">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-foreground/10 rounded-lg font-sans text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="(555) 123-4567"
                />
              </div>

              {/* Address */}
              <div>
                <label htmlFor="address" className="block font-sans text-sm font-semibold text-foreground mb-2">
                  Delivery Address <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-foreground/10 rounded-lg font-sans text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="123 Main St, Your City, ST 12345"
                />
              </div>

              {/* Meal Selection */}
              <div>
                <label htmlFor="mealSelection" className="block font-sans text-sm font-semibold text-foreground mb-2">
                  Interested In <span className="text-primary">*</span>
                </label>
                <select
                  id="mealSelection"
                  name="mealSelection"
                  value={formData.mealSelection}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-foreground/10 rounded-lg font-sans text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                >
                  <option value="">Select an option...</option>
                  <option value="weekly">Weekly Meal Plan (4 meals)</option>
                  <option value="biweekly">Bi-Weekly Plan</option>
                  <option value="custom">Custom Order</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-sans text-sm font-semibold text-foreground mb-2">
                  Special Requests or Dietary Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-foreground/10 rounded-lg font-sans text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
                  placeholder="Let us know about any allergies, preferences, or special requests..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-6 py-4 bg-primary text-primary-foreground font-sans font-semibold text-lg rounded-lg hover:opacity-90 transition-all"
              >
                Get Started
              </button>

              <p className="text-center text-foreground/50 font-sans text-sm">
                We&apos;ll be in touch within 24 hours to confirm your order.
              </p>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-center space-y-4">
          <p className="font-sans text-foreground/60">
            Questions? Reach out anytime.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="mailto:hello@merimeals.com"
              className="font-sans text-primary font-semibold hover:underline underline-offset-2"
            >
              hello@merimeals.com
            </a>
            <span className="text-foreground/30">•</span>
            <p className="font-sans text-foreground/60">
              Mon-Fri, 9am-6pm
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
