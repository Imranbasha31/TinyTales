import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shipping Policy | TinyTales',
  description: 'Shipping and delivery information for TinyTales orders.',
};

export default function ShippingPolicy() {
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
          <h1 className="text-heading font-bold text-4xl lg:text-5xl text-navy tracking-tight mb-4">Shipping Policy</h1>
          <p className="text-text-body text-lg text-text-muted max-w-2xl">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </header>

        <div className="prose prose-navy max-w-none">
          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Shipping Locations</h2>
            <p className="text-text-body mb-4">We currently ship to all serviceable pin codes within India. We do not offer international shipping at this time.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Shipping Methods & Charges</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-navy/10">
                    <th className="text-left py-3 px-4 font-heading font-semibold text-navy">Shipping Method</th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-navy">Delivery Time</th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-navy">Charge</th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-navy">Free Shipping Threshold</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-navy/5">
                    <td className="py-4 px-4 font-medium text-navy">Standard Shipping</td>
                    <td className="py-4 px-4 text-text-body">5-7 business days</td>
                    <td className="py-4 px-4 text-text-body">₹50</td>
                    <td className="py-4 px-4 text-text-body">Free on orders above ₹999</td>
                  </tr>
                  <tr className="border-b border-navy/5">
                    <td className="py-4 px-4 font-medium text-navy">Express Shipping</td>
                    <td className="py-4 px-4 text-text-body">2-3 business days</td>
                    <td className="py-4 px-4 text-text-body">₹99</td>
                    <td className="py-4 px-4 text-text-body">Not applicable</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-text-muted text-sm mt-4">Delivery times are estimates and may vary based on location, weather, and carrier delays.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Order Processing</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Orders are processed within 1-2 business days</li>
              <li>Orders placed before 2 PM IST are processed the same day</li>
              <li>Orders placed after 2 PM IST or on weekends/holidays are processed the next business day</li>
              <li>You will receive a confirmation email when your order ships with tracking information</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Delivery Information</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>Delivery is attempted during business hours (9 AM - 7 PM)</li>
              <li>If no one is available, a second attempt is made the next business day</li>
              <li>After 2 failed attempts, the package may be held at the local courier office for pickup</li>
              <li>Please ensure someone is available to receive the package</li>
              <li>We are not responsible for delivery delays due to incorrect addresses</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Tracking Your Order</h2>
            <p className="text-text-body mb-4">Once your order ships, you will receive an email and SMS with tracking details. You can also track your order in your account under "My Orders."</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Shipping Issues</h2>
            <ul className="list-disc list-inside space-y-3 text-text-body mb-6">
              <li>If your package is damaged during transit, please contact us within 24 hours of delivery with photos</li>
              <li>If your package is lost in transit, we will initiate an investigation with the carrier</li>
              <li>Refunds or replacements for shipping issues are processed within 5-7 business days</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Address Changes</h2>
            <p className="text-text-body mb-4">You can update your shipping address before your order ships. Once an order is shipped, we cannot change the delivery address. Please ensure your address is correct at checkout.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-heading font-bold text-2xl text-navy mb-4">Contact Us</h2>
            <p className="text-text-body mb-4">For shipping-related questions:</p>
            <address className="not-italic text-text-body">
              <p>Email: shipping@tinytales.in</p>
              <p>Phone: +91 22 0000 0000</p>
              <p>Hours: Mon-Fri 9 AM - 6 PM IST</p>
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}