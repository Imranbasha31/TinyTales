import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us | TinyTales',
  description: 'Get in touch with TinyTales - we\'d love to hear from you.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <header className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-text-muted hover:text-baby-pink transition-colors mb-8">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-heading font-bold text-4xl lg:text-5xl text-navy tracking-tight mb-4">Contact Us</h1>
          <p className="text-text-body text-lg text-text-muted max-w-2xl">We'd love to hear from you. Reach out and we'll get back to you as soon as possible.</p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-8">
            <div className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm">
              <h2 className="text-heading font-bold text-xl text-navy mb-6">Send us a message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-navy mb-2">First Name</label>
                    <input type="text" id="firstName" name="firstName" required className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" placeholder="John" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-navy mb-2">Last Name</label>
                    <input type="text" id="lastName" name="lastName" required className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">Email Address</label>
                  <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-navy mb-2">Phone Number</label>
                  <input type="tel" id="phone" name="phone" className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-navy mb-2">Subject</label>
                  <select id="subject" name="subject" required className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors">
                    <option value="">Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="orders">Orders & Shipping</option>
                    <option value="returns">Returns & Refunds</option>
                    <option value="products">Product Questions</option>
                    <option value="account">Account & Billing</option>
                    <option value="partnerships">Partnerships & Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-navy mb-2">Message</label>
                  <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors resize-none" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="w-full py-3 px-6 bg-navy text-white rounded-lg font-medium text-sm hover:bg-[#233146] transition-colors">
                  Send Message
                </button>
              </form>
            </div>

            <div className="bg-soft-pink/50 rounded-xl border border-baby-pink/20 p-6">
              <h3 className="font-heading font-bold text-navy mb-4">Prefer to call or email?</h3>
              <div className="space-y-3 text-text-body">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-baby-pink flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <p className="font-medium text-navy">Call Us</p>
                    <p className="text-text-muted text-sm">+91 22 0000 0000</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-baby-pink flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="22,6 12,13 2,6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <p className="font-medium text-navy">Email Us</p>
                    <p className="text-text-muted text-sm">hello@tinytales.in</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-baby-pink flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <p className="font-medium text-navy">Visit Us</p>
                    <p className="text-text-muted text-sm">Mumbai, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm">
            <h2 className="text-heading font-bold text-xl text-navy mb-6">Business Hours</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-body">Monday - Friday</span>
                <span className="font-medium text-navy">9:00 AM - 6:00 PM IST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-body">Saturday</span>
                <span className="font-medium text-navy">10:00 AM - 4:00 PM IST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-body">Sunday</span>
                <span className="font-medium text-navy">Closed</span>
              </div>
            </div>
            <p className="text-text-muted text-sm mt-6">Response time: Within 24 hours on business days</p>
          </div>
        </div>

        <div className="lg:col-span-2 mt-12">
          <div className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm">
            <h2 className="text-heading font-bold text-xl text-navy mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <details className="group border border-navy/10 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                  <span className="font-medium text-navy">How long does shipping take?</span>
                  <svg className="w-5 h-5 text-text-muted transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-4 pb-4 text-text-body">
                  Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days.
                </div>
              </details>
              <details className="group border border-navy/10 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                  <span className="font-medium text-navy">What is your return policy?</span>
                  <svg className="w-5 h-5 text-text-muted transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-4 pb-4 text-text-body">
                  Returns accepted within 15 days of delivery. Items must be unused, in original packaging with tags attached.
                </div>
              </details>
              <details className="group border border-navy/10 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                  <span className="font-medium text-navy">Do you offer Cash on Delivery?</span>
                  <svg className="w-5 h-5 text-text-muted transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-4 pb-4 text-text-body">
                  Yes! We offer Cash on Delivery (COD) for all orders. Pay when your order arrives.
                </div>
              </details>
              <details className="group border border-navy/10 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                  <span className="font-medium text-navy">How do I track my order?</span>
                  <svg className="w-5 h-5 text-text-muted transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-4 pb-4 text-text-body">
                  You'll receive an email and SMS with tracking details once your order ships. You can also track in your account under "My Orders."
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}