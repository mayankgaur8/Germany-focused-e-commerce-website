# Grüne Markt — Production E-Commerce Platform

Sustainable e-commerce platform for Germany and the EU.
Built with Next.js 15, TypeScript, Tailwind CSS, Prisma, PostgreSQL.

---

## ⚠️ Legal Compliance Notice

This codebase is a **technical foundation**. Before going live in Germany, you **must**:

1. **Impressum** — Complete with real business details (§5 DDG). Consult a German lawyer.
2. **AGB (Terms & Conditions)** — Have a German lawyer draft compliant terms.
3. **Datenschutzerklärung (Privacy Policy)** — Complete GDPR-compliant privacy policy.
4. **Widerrufsbelehrung (Withdrawal Notice)** — Must match statutory model (EGBGB Art. 246a).
5. **LUCID registration** — Register at [verpackungsregister.org](https://www.verpackungsregister.org) before shipping packaged goods.
6. **Dual system participation** — Participate in a licensed dual system for packaging recycling.
7. **OSS registration** — Register at [BZSt](https://www.bzst.de) if selling B2C cross-border in the EU.
8. **VAT rates** — Verify all product VAT rate assignments with a Steuerberater (§12 UStG).
9. **Food labeling** — All food products must meet EU Reg. 1169/2011 pre-purchase info requirements.
10. **Bio/eco labels** — Only use certified eco-labels (EU organic logo, Blauer Engel, etc.) for eligible products.
11. **Email marketing** — Double opt-in is mandatory (§7 UWG + GDPR).

---

## Architecture

```
src/
├── app/                    # Next.js App Router pages + API routes
│   ├── (public pages)      # shop, cart, checkout, account, blog, legal...
│   ├── admin/              # Admin dashboard (ADMIN role required)
│   └── api/                # REST API routes
├── components/
│   ├── home/               # Homepage sections
│   ├── shop/               # Product cards, filters, food info
│   ├── checkout/           # Address form, payment selector, Stripe
│   ├── layout/             # Navbar, Footer, CartProvider
│   ├── admin/              # Admin sidebar
│   └── ui/                 # Shared UI (Toaster)
├── lib/                    # db, auth, stripe, tax, storage, email
├── store/                  # Zustand cart store
└── types/                  # Shared TypeScript types
prisma/
├── schema.prisma           # Full DB schema
└── seed.ts                 # Seed data
```

---

## Quick Start

### 1. Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Git

### 2. Clone and install

```bash
git clone <your-repo-url> gruene-markt
cd gruene-markt
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and fill in:
- `DATABASE_URL` — your PostgreSQL connection string
- `AUTH_SECRET` — run `openssl rand -base64 32` to generate
- `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — from Stripe dashboard
- `NEXT_PUBLIC_PAYPAL_CLIENT_ID` — from PayPal developer console

### 4. Database setup

```bash
npm run db:generate    # Generate Prisma client
npm run db:push        # Push schema to database
npm run db:seed        # Seed with sample data
```

### 5. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Admin dashboard:** [http://localhost:3000/admin](http://localhost:3000/admin)
Login: `admin@gruenemarkt.de` / `Admin1234!` *(change immediately)*

---

## Payment Setup

### Stripe
1. Create account at [stripe.com](https://stripe.com)
2. Add keys to `.env`
3. Set up webhook: `stripe listen --forward-to localhost:3000/api/payments/webhook`
4. Add `STRIPE_WEBHOOK_SECRET` from the CLI output

### PayPal
1. Create app at [developer.paypal.com](https://developer.paypal.com)
2. Add `PAYPAL_CLIENT_ID` to `.env`
3. PayPal checkout is scaffolded — full SDK integration in `/api/orders`

### Klarna
- Placeholder in `PaymentSelector.tsx` — uncomment after Klarna onboarding

---

## Email Setup

Replace the stub in `src/lib/email.ts` with your provider:

- **Resend** (recommended): `npm install resend`
- **Postmark**: `npm install postmark`
- **SMTP**: Use nodemailer — `npm install nodemailer`

---

## Production Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Set all environment variables in the Vercel dashboard.

### Self-hosted (Docker)

```bash
# Build
docker build -t gruene-markt .

# Run with environment variables
docker run -p 3000:3000 --env-file .env gruene-markt
```

### Dockerfile

```dockerfile
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM base AS builder
RUN npm ci
COPY . .
RUN npm run db:generate
RUN npm run build

FROM base AS runner
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Key URLs

| URL | Description |
|-----|-------------|
| `/` | Homepage |
| `/shop` | Product catalog |
| `/shop/product/[slug]` | Product detail |
| `/cart` | Shopping cart |
| `/checkout` | Checkout (2-step) |
| `/account` | Customer account |
| `/admin` | Admin dashboard |
| `/blog` | Blog |
| `/producers` | Producer stories |
| `/legal/impressum` | Impressum (§5 DDG) |
| `/legal/withdrawal` | Widerrufsbelehrung |
| `/api/products` | Products API |
| `/api/orders` | Orders API |
| `/api/payments/webhook` | Stripe webhook |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS, custom design system |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth v5 (credentials + JWT) |
| Payments | Stripe Elements + PayPal (scaffold) |
| State | Zustand (cart persistence) |
| Forms | React Hook Form + Zod |
| Storage | Local filesystem / S3-compatible |
| Email | Abstracted (plug in Resend/Postmark) |

---

## Support

For questions about German e-commerce compliance:
- **Tax/VAT**: Steuerberater (German tax advisor)
- **Legal pages**: German lawyer (Rechtsanwalt)
- **LUCID packaging**: [verpackungsregister.org](https://www.verpackungsregister.org)
- **OSS**: [bzst.de](https://www.bzst.de)
- **Food labeling**: [bvl.bund.de](https://www.bvl.bund.de)
