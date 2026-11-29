import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cancellation Policy | TinyTales',
  description: 'Order cancellation policy for TinyTales.',
};

export default function CancellationPolicy() {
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
          <h1 className="text-heading font-bold text-4xl lg:text-5xl text-navy tracking-tight mb-4">Cancellation Policy</h1>
          <p className="text-text-body text-lg text-text-muted max-w-2xl">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </header>

        <div className="prose prose-navy max-w-none">
          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">When Can You Cancel</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Orders can be cancelled before they are shipped</li>
              <li>Once an order is marked as "Shipped," cancellation is no longer possible</li>
              <li>You can check your order status in "My Orders" to see if cancellation is available</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">How to Cancel</h2>
            <ol className="list-decimal list-inside space-y-3 text-text-body mb-6">
              <li>Log in to your account and go to "My Orders"</li>
              <li>Select the order you wish to cancel</li>
              <li>Click "Cancel Order" and select the reason</li>
              <li>Confirm the cancellation</li>
              <li>You will receive a confirmation email</li>
            </ol>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Refund for Cancelled Orders</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Refunds are processed to the original payment method within 5-7 business days</li>
              <li>For Cash on Delivery orders, refunds are issued as store credit</li>
              <li>No cancellation fees are charged</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">When Cancellation Is Not Possible</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Order status is "Shipped," "Out for Delivery," or "Delivered"</li>
              <li>Customized or personalized items</li>
              <li>Perishable goods</li>
              <li>Digital products or gift cards</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Partial Cancellations</h2>
            <p className="text-text-body mb-4">If your order contains multiple items, you can cancel individual items as long as they haven't shipped. The refund will be proportional to the cancelled items.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Contact Us</h2>
            <p className="text-text-body mb-4">For cancellation-related questions:</p>
            <address className="not-italic text-text-body">
              <p>Email: cancellations@tinytales.in</p>
              <p>Phone: +91 22 0000 0000</p>
              <p>Hours: Mon-Fri 9 AM - 6 PM IST</p>
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}