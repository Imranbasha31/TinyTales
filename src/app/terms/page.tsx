import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | TinyTales',
  description: 'Terms and conditions for using TinyTales e-commerce platform.',
};

export default function TermsOfService() {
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
          <h1 className="text-heading font-bold text-4xl lg:text-5xl text-navy tracking-tight mb-4">Terms of Service</h1>
          <p className="text-text-body text-lg text-text-muted max-w-2xl">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </header>

        <div className="prose prose-navy max-w-none">
          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">1. Acceptance of Terms</h2>
            <p className="text-text-body mb-4">By accessing and using TinyTales ("the Website"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree with any part of these Terms, you may not use the Website.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">2. Eligibility</h2>
            <p className="text-text-body mb-4">You must be at least 18 years old to use this Website. By using this Website, you represent and warrant that you are at least 18 years of age and have the legal capacity to enter into these Terms.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">3. Account Registration</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>You must provide accurate, current, and complete information during registration</li>
              <li>You are responsible for maintaining the confidentiality of your account credentials</li>
              <li>You are responsible for all activities that occur under your account</li>
              <li>You must notify us immediately of any unauthorized use of your account</li>
              <li>We reserve the right to suspend or terminate accounts that violate these Terms</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">4. Products and Pricing</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>All prices are in Indian Rupees (INR) and include applicable taxes unless stated otherwise</li>
              <li>We reserve the right to change prices at any time without prior notice</li>
              <li>Product descriptions, images, and specifications are for reference only</li>
              <li>We make reasonable efforts to ensure accuracy but do not warrant that product descriptions are error-free</li>
              <li>Availability of products is subject to change without notice</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">5. Orders and Payment</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>All orders are subject to acceptance and availability</li>
              <li>We reserve the right to refuse or cancel any order at our discretion</li>
              <li>Payment must be received in full before order processing</li>
              <li>We accept payments via Razorpay (UPI, cards, net banking, wallets) and Cash on Delivery</li>
              <li>Order confirmation does not constitute acceptance of your order</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">6. Shipping and Delivery</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>We ship within India only</li>
              <li>Standard shipping: 5-7 business days (free on orders above ₹999)</li>
              <li>Express shipping: 2-3 business days (₹99)</li>
              <li>Delivery times are estimates and not guaranteed</li>
              <li>Risk of loss passes to you upon delivery</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">7. Returns and Refunds</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Returns accepted within 15 days of delivery for unused, undamaged items in original packaging</li>
              <li>Refunds processed to original payment method within 7-10 business days</li>
              <li>Shipping charges are non-refundable unless the return is due to our error</li>
              <li>Personalized, intimate, and perishable items are non-returnable</li>
              <li>Contact support@tinytales.in to initiate a return</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">7. Cancellations</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Orders can be cancelled before they are shipped</li>
              <li>Cancellation requests after shipping may not be honored</li>
              <li>Refunds for cancelled orders processed within 5-7 business days</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">8. Intellectual Property</h2>
            <p className="text-text-body mb-4">All content on this Website, including text, graphics, logos, images, and software, is the property of TinyTales or its licensors and is protected by Indian and international copyright laws. You may not reproduce, distribute, or create derivative works without our express written permission.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">9. User Content</h2>
            <p className="text-text-body mb-4">You may submit reviews, comments, and other content ("User Content"). By submitting User Content, you grant us a worldwide, royalty-free, perpetual license to use, reproduce, and display such content. You represent that you own or have rights to all User Content you submit.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">10. Prohibited Activities</h2>
            <p className="text-text-body mb-4">You agree not to:</p>
            <ul className="list-disc list-inside space-y-2 text-text-body mb-6">
              <li>Use the Website for any illegal purpose</li>
              <li>Interfere with or disrupt the Website</li>
              <li>Attempt to gain unauthorized access to any systems</li>
              <li>Use automated systems to scrape or extract data</li>
              <li>Transmit viruses or harmful code</li>
              <li>Impersonate any person or entity</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">10. Disclaimers</h2>
            <p className="text-text-body mb-4">THE WEBSITE AND ALL CONTENT ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">11. Limitation of Liability</h2>
            <p className="text-text-body mb-4">IN NO EVENT SHALL TINYTALES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, OR GOODWILL, ARISING OUT OF OR RELATED TO YOUR USE OF THE WEBSITE.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">11. Indemnification</h2>
            <p className="text-text-body mb-4">You agree to indemnify and hold TinyTales harmless from any claims, damages, or expenses arising from your use of the Website, violation of these Terms, or violation of any rights of third parties.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">12. Governing Law and Disputes</h2>
            <p className="text-text-body mb-4">These Terms shall be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">12. Changes to Terms</h2>
            <p className="text-text-body mb-4">We may modify these Terms at any time. Continued use of the Website after changes constitutes acceptance of the new Terms. We will notify you of material changes via email or Website notice.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">13. Contact Us</h2>
            <address className="not-italic text-text-body">
              <p>TinyTales</p>
              <p>Email: legal@tinytales.in</p>
              <p>Phone: +91 22 0000 0000</p>
              <p>Address: Mumbai, Maharashtra, India</p>
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}