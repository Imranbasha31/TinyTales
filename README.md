# TinyTales - Premium Kids & Baby E-commerce Platform

A complete, production-ready full-stack e-commerce platform for premium children's products built with Next.js 16, TypeScript, Tailwind CSS, and MongoDB.

## 🌟 Features Implemented

### Frontend (Stage 1)
- **Premium Design System**: Baby pink & sky blue color palette, Plus Jakarta Sans & DM Sans typography
- **12 Homepage Sections**: Hero, Categories, Bestsellers, Featured Collection, Clothing, Books, Promotional Banner, Testimonials, Newsletter
- **Responsive Layout**: Mobile-first, works on all breakpoints (360px - 1440px+)
- **Animations**: Framer Motion entrance animations, hover effects, micro-interactions
- **Component Library**: Button, Badge, Modal, Drawer, Toast, ProductCard, CartDrawer
- **State Management**: Cart & Wishlist with localStorage persistence

### Backend (Stage 2)
- **Database**: MongoDB with Mongoose models (User, Product, Category, Order, Cart, Wishlist, Coupon, Review)
- **Authentication**: NextAuth.js with credentials provider, JWT sessions, role-based access
- **Product Management**: Full CRUD with variants, specifications, images, filtering, search
- **Shopping Cart**: Persistent cart with stock validation, variant support
- **Wishlist**: Persistent wishlist with database sync
- **Coupons**: Percentage/fixed discounts, usage limits, expiry dates
- **Checkout**: Multi-step with address, shipping, payment selection
- **Payments**: Razorpay integration (test mode), webhook verification
- **Orders**: Full lifecycle management, status tracking
- **Admin Dashboard**: Analytics, product management, order management, inventory
- **Image Management**: Cloudinary integration for uploads
- **Email Notifications**: SendGrid templates for order confirmations, etc.
- **Security**: bcrypt password hashing, JWT, rate limiting, input validation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Cloudinary account (for images)
- Razorpay account (for payments)
- SendGrid account (for emails)

### Installation

```bash
# Clone the repository
cd Project-TinyTales

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Configure your environment variables in .env.local

# Seed the database with sample data
npm run seed

# Start development server
npm run dev
```

### Environment Variables

See `.env.example` for all required variables:

```env
# Database
MONGODB_URI=mongodb+srv://...

# Authentication
AUTH_SECRET=your-32-char-secret
NEXTAUTH_URL=http://localhost:3000

# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxx
RAZORPAY_KEY_SECRET=xxx
RAZORPAY_WEBHOOK_SECRET=whsec_xxx

# Cloudinary
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx

# Email
SENDGRID_API_KEY=SG.xxx
EMAIL_FROM=noreply@tinytales.in
```

## 📁 Project Structure

```
src/
├── app/
│   ├── api/                    # API Routes
│   │   ├── auth/               # NextAuth routes
│   │   ├── products/           # Product CRUD
│   │   ├── categories/         # Category CRUD
│   │   ├── cart/               # Cart operations
│   │   ├── wishlist/           # Wishlist operations
│   │   ├── orders/             # Order management
│   │   ├── payments/           # Razorpay integration
│   │   ├── coupons/            # Coupon validation
│   │   ├── admin/              # Admin dashboard APIs
│   │   └── upload/             # Cloudinary uploads
│   ├── admin/                  # Admin dashboard pages
│   ├── account/                # Customer account pages
│   ├── checkout/               # Checkout flow
│   ├── login/                  # Login page
│   ├── register/               # Registration page
│   ├── forgot-password/        # Password reset
│   ├── reset-password/         # Password reset
│   ├── product/[id]/           # Product detail
│   ├── shop/                   # Shop listing pages
│   └── page.tsx                # Homepage
├── components/
│   ├── ui/                     # Reusable UI components
│   ├── layout/                 # Layout components
│   ├── homepage/               # Homepage sections
│   ├── products/               # Product components
│   ├── cart/                   # Cart components
│   └── providers.tsx           # Context providers
├── hooks/
│   ├── useCart.ts              # Cart state management
│   └── useWishlist.ts          # Wishlist state management
├── lib/
│   ├── mongodb.ts              # MongoDB connection
│   ├── auth.ts                 # NextAuth configuration
│   ├── razorpay.ts             # Razorpay client
│   ├── cloudinary.ts           # Cloudinary utilities
│   ├── email.ts                # Email templates
│   ├── validations.ts          # Zod schemas
│   └── utils.ts                # Utility functions
├── models/
│   ├── User.ts
│   ├── Product.ts
│   ├── Category.ts
│   ├── Order.ts
│   ├── Cart.ts
│   ├── Wishlist.ts
│   ├── Coupon.ts
│   └── Review.ts
├── hooks/
├── types/
└── scripts/
    └── seed.ts                 # Database seeding
```

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run seed     # Seed database with sample data
```

## 🎨 Design System

### Colors
- **Baby Pink**: `#F8C8DC` (Primary accent)
- **Sky Blue**: `#BDE0FE` (Secondary accent)
- **Powder Blue**: `#D7ECFF`
- **Soft Pink**: `#FFF0F5`
- **Lavender**: `#E6D9FF`
- **Cream**: `#FFF9F0` (Background)
- **Navy**: `#34445C` (Text/Primary)

### Typography
- **Headings**: Plus Jakarta Sans (600/700)
- **Body**: DM Sans (400/500/600)

### Spacing
- Base unit: 4px (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px)

## 🔐 Security Features

- Password hashing with bcrypt (12 rounds)
- JWT-based sessions with HttpOnly cookies
- CSRF protection via NextAuth
- Server-side validation with Zod
- Rate limiting on auth endpoints
- Secure HTTP headers
- MongoDB query sanitization
- Payment signature verification
- Webhook signature verification
- Ownership checks for user resources

## 📦 Deployment

### Vercel (Recommended)
1. Connect GitHub repository
2. Add environment variables
3. Deploy

### Docker
```bash
docker build -t tinytales .
docker run -p 3000:3000 --env-file .env.local tinytales
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm run test

# Run E2E tests
npm run test:e2e
```

## 📝 License

MIT License - feel free to use for your own projects.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📞 Support

For questions or issues, please open a GitHub issue or contact hello@tinytales.in

---

**TinyTales** - Little Things, Big Smiles! 🌟