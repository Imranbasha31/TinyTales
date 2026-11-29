# TinyTales Production Deployment Guide

## Overview
This guide covers deploying TinyTales to production with Vercel, MongoDB Atlas, Cloudinary, Razorpay, and SendGrid.

## Prerequisites

### Required Accounts
- [ ] Vercel account
- [ ] MongoDB Atlas account
- [ ] Cloudinary account
- [ ] Razorpay account (business account for production)
- [ ] SendGrid account (or alternative email service)
- [ ] Domain registrar (for tinytales.in or shoptinytales.com)

### Required Information
- Business registration documents (for Razorpay KYC)
- GST number (for Indian e-commerce)
- Bank account details (for Razorpay settlements)
- Domain name purchased and DNS access

---

## Phase 1: MongoDB Atlas Setup

### 1. Create Cluster
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create new project: `tinytales-production`
3. Build cluster:
   - Provider: AWS / Google Cloud / Azure (choose closest to users)
   - Region: Mumbai (ap-south-1) for Indian users
   - Tier: M10 or higher for production
   - Enable auto-scaling

### 2. Database Access
1. Database Access → Add New Database User
2. Username: `tinytales-app`
2. Password: Generate secure password (save in password manager)
3. Role: `Atlas admin` or `Read and write to any database`

### 3. Network Access
1. Network Access → Add IP Address
2. Add `0.0.0.0/0` for Vercel (or restrict to Vercel IP ranges if known)
3. Add your development IP for local testing

### 4. Connection String
1. Clusters → Connect → Connect your application
2. Driver: Node.js, Version: 6.0+
3. Copy connection string:
   ```
   mongodb+srv://tinytales-app:<password>@tinytales-cluster.xxxxx.mongodb.net/tinytales?retryWrites=true&w=majority
   ```

---

## Phase 2: Cloudinary Setup

1. Go to [Cloudinary Console](https://console.cloudinary.com)
2. Create account / Sign in
3. Dashboard → Note down:
   - Cloud Name
   - API Key
   - API Secret
4. Settings → Upload → Upload presets
   - Create unsigned preset: `tinytales_products`
   - Folder: `tinytales/products`
   - Transformation: Auto quality, auto format, max 1200x1200

---

## Phase 3: Razorpay Setup

### Test Mode (Development)
1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Settings → API Keys → Generate Test Keys
3. Note: `rzp_test_xxx` and secret

### Production Mode (Requires Approval)
1. Complete KYC:
   - Business registration certificate
   - GST certificate
   - Bank account verification
   - Authorized signatory documents
2. Wait for approval (1-3 business days)
3. Generate Live Keys:
   - `rzp_live_xxx` and secret
4. Configure Webhooks:
   - URL: `https://tinytales.in/api/payments/webhook`
   - Events: `payment.captured`, `payment.failed`, `order.paid`, `refund.processed`
   - Note Webhook Secret

---

## Phase 4: SendGrid Setup

1. Go to [SendGrid](https://sendgrid.com)
2. Create account → Verify email
3. Settings → API Keys → Create API Key
   - Name: `TinyTales Production`
   - Permissions: Mail Send (Full Access)
3. Verify sender identity:
   - Settings → Sender Authentication → Verify Single Sender
   - Email: `noreply@tinytales.in` (or your domain)
4. Create Dynamic Templates (optional) or use API templates

---

## Phase 5: Domain & DNS

### Domain Purchase
- Recommended: `tinytales.in` or `shoptinytales.com`
- Purchase from: GoDaddy, Namecheap, Google Domains, etc.

### DNS Configuration (Vercel)
1. Vercel Dashboard → Domains → Add Domain
2. Add `tinytales.in` and `www.tinytales.in`
3. Vercel provides DNS records:
   - A record: `76.76.21.21` (for apex domain)
   - CNAME: `cname.vercel-dns.com` (for www)
5. Add records in your DNS provider
6. Wait for propagation (up to 48 hours)
5. Enable "Enforce HTTPS" in Vercel

---

## Phase 6: Environment Variables

### Production Environment Variables
```bash
# Database
MONGODB_URI=mongodb+srv://tinytales-app:xxx@tinytales-cluster.xxxxx.mongodb.net/tinytales?retryWrites=true&w=majority

# Authentication
AUTH_SECRET=your-super-secure-32-char-minimum-secret-key
NEXTAUTH_URL=https://tinytales.in

# Razorpay (Production)
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxx
RAZORPAY_WEBHOOK_SECRET=whsec_xxxxxxxxxxxx

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email (SendGrid)
SENDGRID_API_KEY=SG.xxxxxxxxxxxx
EMAIL_FROM=noreply@tinytales.in

# App
NEXT_PUBLIC_APP_URL=https://tinytales.in
```

### Vercel Environment Variables
1. Vercel Dashboard → Project → Settings → Environment Variables
2. Add all variables for Production, Preview, and Development environments
5. Mark secrets as "Sensitive"

---

## Phase 7: Pre-Deployment Checklist

### Code Quality
- [ ] `npm run lint` passes
- [ ] `npm run build` succeeds
- [ ] TypeScript compiles without errors
- [ ] All tests pass

### Security
- [ ] No secrets in codebase
- [ ] All secrets in Vercel environment variables
- [ ] HTTPS enforced
- [ ] CSP headers configured
- [ ] Rate limiting enabled
- [ ] CSRF protection enabled
- [ ] Webhook signatures verified

### Database
- [ ] MongoDB Atlas cluster created
- [ ] Indexes created
- [ ] Backups configured (daily)
- [ ] Connection pooling configured

### Payments
- [ ] Razorpay test mode working
- [ ] Webhook URL configured
- [ ] Webhook secret stored securely
- [ ] Test payment successful

### Email
- [ ] SendGrid API key configured
- [ ] Sender verified
- [ ] Test emails sent

### Frontend
- [ ] All pages load without errors
- [ ] Responsive on all breakpoints
- [ ] Images optimized
- [ ] SEO meta tags present
- [ ] Sitemap.xml generated
- [ ] robots.txt present

### Legal
- [ ] Privacy Policy published
- [ ] Terms of Service published
- [ ] Shipping Policy published
- [ ] Return Policy published
- [ ] Contact page functional

---

## Phase 8: Deployment Steps

### 1. Push to GitHub
```bash
git add .
git commit -m "Production ready: Stage 3 complete"
git push origin main
```

### 2. Vercel Deployment
1. Vercel Dashboard → Import Project from GitHub
2. Select repository
3. Configure:
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Add Environment Variables
5. Deploy

### 3. Post-Deployment Verification
1. Visit `https://tinytales.in`
2. Test critical flows:
   - [ ] Homepage loads
   - [ ] Product browsing works
   - [ ] Search works
   - [ ] Cart add/remove works
   - [ ] User registration/login
   - [ ] Checkout flow (test mode)
   - [ ] Payment flow (Razorpay test)
   - [ ] Order confirmation email
   - [ ] Admin dashboard access
   - [ ] Mobile responsiveness

### 4. DNS Switch
1. Verify all tests pass on Vercel URL
2. Update DNS to point to Vercel
3. Wait for propagation
4. Verify `https://tinytales.in` works
5. Enable "Enforce HTTPS" in Vercel

### 5. Go Live with Payments
1. Switch Razorpay to Live mode
2. Update Vercel env vars with Live keys
3. Update webhook URL to production
4. Test live payment (small amount)
5. Verify webhook receives events

---

## Phase 8: Post-Launch Monitoring

### First 24 Hours
- [ ] Monitor error rates (Sentry)
- [ ] Check order completion rate
- [ ] Verify payment webhooks
- [ ] Check email delivery
- [ ] Monitor database performance

### First Week
- [ ] Daily error review
- [ ] Order fulfillment tracking
- [ ] Customer support tickets
- [ ] Performance metrics (Core Web Vitals)
- [ ] Database backup verification

### Ongoing
- [ ] Weekly security scans
- [ ] Monthly dependency updates
- [ ] Quarterly penetration testing
- [ ] Annual disaster recovery test

---

## Rollback Plan

If critical issues arise:
1. Vercel: Instant rollback to previous deployment
2. Database: Restore from MongoDB Atlas backup
3. Payments: Revert to test mode if critical payment issues
4. DNS: Revert DNS to previous provider if needed

---

## Emergency Contacts

| Role | Name | Contact |
|------|------|---------|
| Technical Lead | | |
| DevOps | | |
| Payment Gateway | Razorpay Support | support@razorpay.com |
| Database | MongoDB Atlas Support | |
| Email | SendGrid Support | |
| Domain | Registrar Support | |

---

## Appendix: Useful Commands

```bash
# Local development
npm run dev

# Build for production
npm run build

# Run tests
npm run test
npm run test:integration
npm run test:e2e

# Seed database
npm run seed

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

---

## Support

For deployment issues:
- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com
- Razorpay Docs: https://razorpay.com/docs/
- Cloudinary Docs: https://cloudinary.com/documentation
- SendGrid Docs: https://docs.sendgrid.com

---

*Document Version: 1.0*
*Last Updated: 2024*
*Prepared for TinyTales Production Launch*