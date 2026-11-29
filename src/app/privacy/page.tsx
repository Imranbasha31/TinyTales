import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | TinyTales',
  description: 'Learn how TinyTales collects, uses, and protects your personal information.',
};

export default function PrivacyPolicy() {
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
          <h1 className="text-heading font-bold text-4xl lg:text-5xl text-navy tracking-tight mb-4">Privacy Policy</h1>
          <p className="text-text-body text-lg text-text-muted max-w-2xl">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </header>

        <div className="prose prose-navy max-w-none">
          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">1. Information We Collect</h2>
            <p className="text-text-body mb-4">We collect information you provide directly to us, including:</p>
            <ul className="list-disc list-inside space-y-2 text-text-body mb-6">
              <li>Account information: name, email, phone number, password</li>
              <li>Shipping and billing addresses</li>
              <li>Order history and preferences</li>
              <li>Communication preferences</li>
              <li>Payment information (processed securely via Razorpay)</li>
            </ul>
            <p className="text-text-body mb-4">We also collect information automatically:</p>
            <ul className="list-disc list-inside space-y-2 text-text-body mb-6">
              <li>Device information: browser type, operating system, device identifiers</li>
              <li>Usage data: pages visited, time spent, clicks, search queries</li>
              <li>Location data: IP address, approximate geographic location</li>
              <li>Cookies and similar technologies</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">2. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Process and fulfill orders</li>
              <li>Manage your account and preferences</li>
              <li>Send order confirmations, shipping updates, and promotional emails</li>
              <li>Improve our website and services</li>
              <li>Prevent fraud and ensure security</li>
              <li>Comply with legal obligations</li>
              <li>Personalize your shopping experience</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">3. Information Sharing</h2>
            <p className="text-text-body mb-4">We do not sell your personal information. We may share your information with:</p>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li><strong>Service providers:</strong> Payment processors (Razorpay), shipping carriers, email services (SendGrid), cloud storage (Cloudinary)</li>
              <li><strong>Legal requirements:</strong> When required by law, court order, or government request</li>
              <li><strong>Business transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>With your consent:</strong> For any other purpose with your explicit permission</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">4. Data Security</h2>
            <p className="text-text-body mb-4">We implement appropriate technical and organizational measures to protect your personal information:</p>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Encryption of data in transit (TLS 1.2+) and at rest</li>
              <li>Regular security assessments and penetration testing</li>
              <li>Access controls and authentication mechanisms</li>
              <li>Employee training on data protection</li>
              <li>Incident response procedures</li>
            </ul>
            <p className="text-text-body mb-4">However, no method of transmission over the Internet or electronic storage is 100% secure.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">5. Your Rights</h2>
            <p className="text-text-body mb-4">Under applicable data protection laws, you have the right to:</p>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Access your personal data</li>
              <li>Rectify inaccurate data</li>
              <li>Erase your data (right to be forgotten)</li>
              <li>Restrict or object to processing</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>
            <p className="text-text-body">To exercise these rights, contact us at privacy@tinytales.in</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">6. Cookies and Tracking</h2>
            <p className="text-text-body mb-4">We use cookies and similar technologies to:</p>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Essential cookies: Required for site functionality (session, cart, authentication)</li>
              <li>Analytics cookies: Understand site usage (Google Analytics)</li>
              <li>Marketing cookies: Personalized advertising (with consent)</li>
            </ul>
            <p className="text-text-body">You can manage cookie preferences in your browser settings.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">7. Children's Privacy</h2>
            <p className="text-text-body mb-4">TinyTales sells products for children but is not directed to children under 13. We do not knowingly collect personal information from children under 13 without verifiable parental consent. If you believe we have collected such information, please contact us immediately.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">8. International Transfers</h2>
            <p className="text-text-body mb-4">Your information may be transferred to and processed in countries other than India. We ensure adequate safeguards are in place, including Standard Contractual Clauses approved by relevant authorities.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">9. Data Retention</h2>
            <p className="text-text-body mb-4">We retain your personal data only as long as necessary:</p>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Account data: While your account is active</li>
              <li>Order data: 7 years for legal/tax compliance</li>
              <li>Marketing data: Until you unsubscribe</li>
              <li>Analytics data: 26 months</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">10. Changes to This Policy</h2>
            <p className="text-text-body mb-4">We may update this Privacy Policy from time to time. We will notify you of material changes via email or a prominent notice on our website. Continued use of our services constitutes acceptance of the updated policy.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">11. Contact Us</h2>
            <p className="text-text-body mb-4">For questions about this Privacy Policy or your data:</p>
            <address className="not-italic text-text-body">
              <p>TinyTales</p>
              <p>Email: privacy@tinytales.in</p>
              <p>Phone: +91 22 0000 0000</p>
              <p>Address: Mumbai, Maharashtra, India</p>
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}