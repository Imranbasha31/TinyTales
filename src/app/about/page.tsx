import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About TinyTales | Little Things, Big Smiles!',
  description: 'Learn about TinyTales - a premium kids and baby online store built with love for parents and children.',
};

export default function AboutPage() {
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
          <h1 className="text-heading font-bold text-4xl lg:text-5xl text-navy tracking-tight mb-4">About TinyTales</h1>
          <p className="text-text-body text-lg text-text-muted max-w-2xl">Little Things, Big Smiles!</p>
        </header>

        <div className="prose prose-navy max-w-none">
          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Our Story</h2>
            <p className="text-text-body mb-4">TinyTales was born from a simple belief: every child deserves the best. As parents ourselves, we know the joy of watching little ones explore, imagine, and grow. We also know the challenge of finding products that are safe, beautiful, and thoughtfully designed.</p>
            <p className="text-text-body mb-4">Founded in 2024, TinyTales began as a small curated collection of toys and books. Today, we&apos;re a trusted destination for parents across India seeking premium products for their little ones - from organic cotton clothing and educational toys to beautiful storybooks and everyday essentials.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Our Mission</h2>
            <p className="text-text-body mb-4">To bring a little world of happiness, imagination, and discovery to every home - one carefully selected product at a time.</p>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-soft-pink/50 rounded-xl border border-baby-pink/20">
                  <h3 className="text-heading font-bold text-navy mb-2">Safety First</h3>
                  <p className="text-text-body">Every product meets stringent safety standards. We only stock items we&apos;d feel comfortable giving to our own children.</p>
                </div>
                <div className="p-6 bg-sky-blue/50 rounded-xl border border-sky-blue/20">
                  <h3 className="text-heading font-bold text-navy mb-2">Thoughtful Curation</h3>
                  <p className="text-text-body">We handpick every item. No mass-market fillers - only products that spark joy and support development.</p>
                </div>
                <div className="p-6 bg-lavender/50 rounded-xl border border-lavender/20">
                  <h3 className="text-heading font-bold text-navy mb-2">Sustainable Choices</h3>
                  <p className="text-text-body">We prioritize organic materials, sustainable packaging, and brands that care about their environmental impact.</p>
                </div>
                <div className="p-6 bg-cream/50 rounded-xl border border-cream/20">
                  <h3 className="text-heading font-bold text-navy mb-2">Parent-First Service</h3>
                  <p className="text-text-body">We&apos;re parents too. Our support team understands your needs because we&apos;ve been there.</p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">What Makes Us Different</h2>
              <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
                <li><strong>Curated, not cluttered:</strong> We don&apos;t stock thousands of SKUs. Every product earns its place.</li>
                <li><strong>Quality over quantity:</strong> We&apos;d rather have 50 exceptional products than 5,000 mediocre ones.</li>
                <li><strong>Transparent pricing:</strong> No hidden fees, no misleading discounts. Fair prices, always.</li>
                <li><strong>Real reviews:</strong> Only verified purchasers can leave reviews. No fake ratings.</li>
                <li><strong>Indian brands celebrated:</strong> We proudly feature homegrown brands alongside international favorites.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">Our Commitment to You</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-baby-pink/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-baby-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-heading font-semibold text-navy mb-1">Quality Guaranteed</h3>
                  <p className="text-text-body text-sm">Every product inspected before shipping</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-sky-blue/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-sky-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-heading font-semibold text-navy mb-1">Easy Returns</h3>
                  <p className="text-text-body text-sm">15-day hassle-free return policy</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-lavender/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-lavender" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-heading font-semibold text-navy mb-1">Fast Shipping</h3>
                  <p className="text-text-body text-sm">Free delivery on orders above ₹999</p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">Meet the Team</h2>
              <p className="text-text-body mb-6">TinyTales is built by a small, passionate team of parents, designers, and engineers who believe that childhood is precious and every moment matters.</p>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">Join Our Journey</h2>
              <p className="text-text-body mb-6">We&apos;re always looking for passionate people to join our team. Whether you&apos;re a designer, developer, marketer, or operations expert - if you love what we do, we&apos;d love to hear from you.</p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white rounded-lg hover:bg-navy-hover transition-colors">
                View Open Positions
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">Press & Media</h2>
              <p className="text-text-body mb-4">For media inquiries, partnerships, or collaborations:</p>
              <address className="not-italic text-text-body">
                <p>Email: press@tinytales.in</p>
                <p>Phone: +91 22 0000 0000</p>
              </address>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">Contact Us</h2>
              <p className="text-text-body mb-4">We&apos;d love to hear from you!</p>
              <address className="not-italic text-text-body">
                <p>Email: hello@tinytales.in</p>
                <p>Phone: +91 22 0000 0000</p>
                <p>Address: Mumbai, Maharashtra, India</p>
                <p>Hours: Mon-Fri 9 AM - 6 PM IST</p>
              </address>
            </section>
          </div>
      </div>
    </div>
  );
}