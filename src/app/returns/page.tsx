import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Returns & Refunds | TinyTales',
  description: 'Return and refund policy for TinyTales orders.',
};

export default function ReturnsPolicy() {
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
          <h1 className="text-heading font-bold text-4xl lg:text-5xl text-navy tracking-tight mb-4">Returns & Refunds</h1>
          <p className="text-text-body text-lg text-text-muted max-w-2xl">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </header>

        <div className="prose prose-navy max-w-none">
          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Return Eligibility</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Returns accepted within <strong>15 days</strong> of delivery</li>
              <li>Items must be unused, undamaged, and in original packaging with all tags attached</li>
              <li>Original invoice or order confirmation must be included</li>
              <li>Items must not have been washed, worn, or altered</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Non-Returnable Items</h2>
            <p className="text-text-body mb-4">The following items cannot be returned for hygiene and safety reasons:</p>
            <ul className="list-disc list-inside space-y-2 text-text-body mb-6">
              <li>Intimate apparel and swimwear</li>
              <li>Personalized or customized items</li>
              <li>Perishable goods</li>
              <li>Gift cards</li>
              <li>Sale items marked as "Final Sale"</li>
              <li>Opened baby care products (diapers, wipes, creams)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">How to Initiate a Return</h2>
            <ol className="list-decimal list-inside space-y-3 text-text-body mb-6">
              <li>Log in to your account and go to "My Orders"</li>
              <li>Select the order containing the item you want to return</li>
              <li>Click "Return Item" and select the reason for return</li>
              <li>Choose between refund to original payment method or store credit</li>
              <li>Submit the return request</li>
              <li>You will receive a return authorization email with instructions</li>
              <li>Pack the item securely in its original packaging</li>
              <li>Hand over the package to our courier partner when they arrive for pickup</li>
            </ol>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Return Shipping</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li><strong>Defective/Incorrect items:</strong> Free return shipping (we cover the cost)</li>
              <li><strong>Change of mind/Size issues:</strong> Customer bears return shipping cost (₹50 deducted from refund)</li>
              <li>Use the prepaid return label provided in the authorization email</li>
              <li>Drop off at any authorized courier location or schedule a pickup</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Refund Processing</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Refunds are processed within <strong>7-10 business days</strong> after we receive the returned item</li>
              <li>Refunds are issued to the <strong>original payment method</strong></li>
              <li>Store credit refunds are instant and can be used immediately</li>
              <li>Original shipping charges are non-refundable unless the return is due to our error</li>
              <li>You will receive an email confirmation when the refund is processed</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Exchange Policy</h2>
            <p className="text-text-body mb-4">We currently do not offer direct exchanges. Please return the item for a refund and place a new order for the desired item.</p>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">Damaged or Defective Items</h2>
              <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
                <li>Report within <strong>24 hours</strong> of delivery with clear photos</li>
                <li>We will arrange a free replacement or full refund</li>
                <li>No return shipping required for defective items</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-heading font-bold text-2xl text-navy mb-4">Contact Us</h2>
              <p className="text-text-body mb-4">For return-related questions:</p>
              <address className="not-italic text-text-body">
                <p>Email: returns@tinytales.in</p>
                <p>Phone: +91 22 0000 0000</p>
                <p>Hours: Mon-Fri 9 AM - 6 PM IST</p>
              </address>
            </section>
          </div>
      </div>
    </div>
  );
}