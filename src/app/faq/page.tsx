import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'FAQs | TinyTales',
  description: 'Frequently asked questions about TinyTales orders, shipping, returns, and more.',
};

const faqs = [
  {
    category: 'Orders & Payments',
    questions: [
      {
        q: 'How do I place an order?',
        a: 'Browse our products, add items to your cart, proceed to checkout, enter your shipping address, choose a payment method, and confirm your order. You\'ll receive an order confirmation email immediately.'
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept Razorpay (UPI, Credit/Debit Cards, Net Banking, Wallets) and Cash on Delivery (COD).'
      },
      {
        q: 'Can I modify my order after placing it?',
        a: 'Once an order is placed, it cannot be modified. You can cancel the order before it ships and place a new one with the correct details.'
      },
      {
        q: 'Why was my order cancelled?',
        a: 'Orders may be cancelled due to stock unavailability, payment failure, or if we cannot deliver to your address. You will be notified via email with the reason.'
      },
    ],
  },
    {
      category: 'Shipping & Delivery',
      questions: [
        {
          q: 'How long does delivery take?',
          a: 'Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days. Delivery times may vary based on your location.'
        },
        {
          q: 'Do you offer free shipping?',
          a: 'Yes! Standard shipping is free on orders above ₹999. For orders below ₹999, standard shipping is ₹50.'
        },
        {
          q: 'Can I change my delivery address after placing an order?',
          a: 'You can update the address before the order ships. Once shipped, we cannot change the delivery address.'
        },
        {
          q: 'What if I\'m not home during delivery?',
          a: 'Our courier will make two delivery attempts. If both fail, the package will be held at the local courier office for pickup. You can also reschedule delivery by contacting the courier directly.'
        },
      ],
    },
    {
      category: 'Returns & Refunds',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'Returns accepted within 15 days of delivery. Items must be unused, in original packaging with tags attached. See our Returns Policy page for full details.'
        },
        {
          q: 'How do I return an item?',
          a: 'Go to "My Orders" in your account, select the order, click "Return Item," choose a reason, and follow the instructions. We\'ll send a return authorization email with a prepaid label.'
        },
        {
          q: 'How long do refunds take?',
          a: 'Refunds are processed within 7-10 business days after we receive the returned item. Refunds go back to the original payment method.'
        },
        {
          q: 'Do I pay for return shipping?',
          a: 'Free for defective/incorrect items. For change of mind or size issues, a ₹50 return shipping fee is deducted from your refund.'
        },
      ],
    },
    {
      category: 'Account & Payments',
      questions: [
        {
          q: 'How do I create an account?',
          a: 'Click "Sign Up" in the top navigation, enter your details, and verify your email. You can also sign up during checkout.'
        },
        {
          q: 'I forgot my password. What should I do?',
          a: 'Click "Forgot Password" on the login page, enter your email, and we\'ll send you a reset link valid for 1 hour.'
        },
        {
          q: 'Is my payment information secure?',
          a: 'Yes! All payments are processed through Razorpay, which is PCI DSS Level 1 certified. We never store your card details on our servers.'
        },
        {
          q: 'How do I save an address?',
          a: 'Go to "My Account > Addresses" and click "Add Address." You can set a default address for faster checkout.'
        },
      ],
    },
    {
      category: 'Products',
      questions: [
        {
          q: 'Are your products safe for children?',
          a: 'Yes! All our products meet Indian safety standards (BIS/ISI where applicable). Age recommendations are clearly marked on each product page.'
        },
        {
          q: 'Do you offer gift wrapping?',
          a: 'Gift wrapping is currently not available. However, our packaging is designed to be gift-ready.'
        },
        {
          q: 'How do I know if a product is in stock?',
          a: 'Stock availability is shown on the product page. "In Stock" means available. "Low Stock" means limited quantity. "Out of Stock" means currently unavailable.'
        },
      ],
    },
  ];

export default function FAQPage() {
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
          <h1 className="text-heading font-bold text-4xl lg:text-5xl text-navy tracking-tight mb-4">Frequently Asked Questions</h1>
          <p className="text-text-body text-lg text-text-muted max-w-2xl">Can&apos;t find what you&apos;re looking for? <Link href="/contact" className="text-baby-pink hover:underline">Contact us</Link></p>
        </header>

        <div className="space-y-8">
          {faqs.map((section) => (
            <section key={section.category} className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm">
              <h2 className="text-heading font-bold text-xl text-navy mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-baby-pink"></span>
                {section.category}
              </h2>
              <div className="space-y-4">
                {section.questions.map((faq, index) => (
                  <details key={index} className="group border border-navy/10 rounded-lg overflow-hidden">
                    <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                      <span className="font-medium text-navy">{faq.q}</span>
                      <svg className="w-5 h-5 text-text-muted transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="px-4 pb-4 text-text-body">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-text-body mb-4">Still have questions?</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white rounded-lg hover:bg-navy-hover transition-colors">
            Contact Support
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}