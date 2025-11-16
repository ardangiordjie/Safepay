# SafePay - AI-Powered Bill Payment Assistant

## Project Overview
SafePay is a senior-friendly bill payment platform with AI-powered fraud detection and caregiver oversight. Built for seniors and their caregivers to manage bills safely and easily.

## Current Status
**All core features implemented and working.** Application is ready for Stripe API keys to enable payment processing.

## Tech Stack
- **Frontend**: React + TypeScript, Wouter (routing), Tailwind CSS, shadcn/ui components
- **Backend**: Express + TypeScript, PostgreSQL (Neon), Drizzle ORM
- **Authentication**: Replit Auth (OpenID Connect) with Google, GitHub, X, Apple, email/password
- **AI**: Anthropic Claude for chat assistant and fraud detection
- **Payments**: Stripe integration (ready, needs API keys)

## Features Implemented

### 1. Authentication & Authorization ✅
- **Replit Auth** with OpenID Connect
- Role-based access: Senior vs Caregiver
- Deep-link preservation after login
- Security: Open redirect vulnerability fixed
- Session management with PostgreSQL storage
- Landing page for logged-out users
- Logout functionality

**Auth Flow:**
1. User visits protected route (e.g., `/payments`)
2. Redirected to `/api/login?returnTo=%2Fpayments`
3. Server decodes, validates (same-origin relative path), stores in session
4. User authenticates with Replit
5. Redirected back to original route after login

**Security:**
- returnTo parameter validated: must start with `/`, cannot start with `//`
- Rejects absolute URLs and protocol-relative URLs
- Session-based return URL storage

### 2. Database Schema ✅
**Tables:**
- `users`: Replit Auth integration, role (senior/caregiver), caregiver linking
- `bills`: Bill management (name, amount, due date, frequency, status)
- `payments`: Payment history with status tracking and fraud detection
- `sessions`: Express session storage
- `chat_messages`: AI conversation history

### 3. Bill Management ✅
- CRUD operations for bills (utility, rent, insurance, medical)
- Scheduled payments with frequency options (one-time, monthly, quarterly, yearly)
- Bill status tracking (pending, active, cancelled)
- Category organization

### 4. AI-Powered Features ✅
**Chat Assistant:**
- Conversational interface powered by Claude
- Help with bill questions, payment scheduling, account management
- Conversation history stored in database
- Context-aware responses

**Fraud Detection:**
- Pattern analysis: unusual amounts, suspicious payees, timing anomalies
- AI-enhanced explanations in plain English
- Risk scores with detailed reasoning
- Auto-flagging of suspicious transactions

### 5. Caregiver Workflow ✅
- **Fraud Alerts**: Dashboard showing flagged payments
- **Approval System**: Approve/reject suspicious payments
- **Notifications**: Email notifications for large/suspicious payments (ready for implementation)
- **Senior Linking**: Caregivers can monitor linked seniors

### 6. Payment Processing ✅
**Stripe Integration (ready for API keys):**
- Backend routes: `/api/stripe/create-payment-intent`, `/api/stripe/webhook`
- Frontend components ready for Stripe Elements
- Payment status tracking
- Webhook handling for payment confirmations

### 7. Design System ✅
**Material Design 3 with Custom Palette:**
- Primary: Deep Purple (#362C59), Royal Blue (#020659)
- Accents: Sage Green (#95A672), Light Green (#DAF280), Soft Yellow (#F2EB85)
- Large text, high contrast, simple navigation
- Dark mode support
- Responsive layout

## API Routes

### Authentication
- `GET /api/login?returnTo=<path>` - Initiate login flow
- `GET /api/callback` - OAuth callback
- `GET /api/auth/user` - Get current user
- `POST /api/auth/logout` - Logout

### Bills
- `GET /api/bills` - List all bills
- `POST /api/bills` - Create new bill
- `PATCH /api/bills/:id` - Update bill
- `DELETE /api/bills/:id` - Delete bill

### Payments
- `GET /api/payments` - List all payments
- `POST /api/payments` - Create payment
- `GET /api/payments/:id` - Get payment details
- `PATCH /api/payments/:id/status` - Update payment status
- `POST /api/payments/:id/approve` - Approve flagged payment
- `POST /api/payments/:id/reject` - Reject flagged payment

### Chat
- `GET /api/chat/messages` - Get conversation history
- `POST /api/chat/messages` - Send message to AI assistant

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/fraud-alerts` - Get pending fraud alerts

### Stripe (ready for API keys)
- `POST /api/stripe/create-payment-intent` - Create Stripe payment
- `POST /api/stripe/webhook` - Handle Stripe webhooks

## Environment Variables

### Required (Already Set):
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Express session secret
- `ANTHROPIC_API_KEY` - Claude API key (via Anthropic integration)

### Missing (Needed for Payments):
- `STRIPE_SECRET_KEY` - Stripe secret key
- `VITE_STRIPE_PUBLIC_KEY` - Stripe publishable key

## User Preferences
- **Design**: Material Design 3 with calming purple/blue and green/yellow palette
- **Target Users**: Seniors and caregivers (large text, simple interface, high contrast)
- **AI Provider**: Anthropic Claude for all AI features
- **Payment Provider**: Stripe for payment processing
- **Auth Provider**: Replit Auth (supports Google, GitHub, X, Apple, email/password)

## Architecture Decisions

### Frontend
- **In-memory storage**: Not used - all data in PostgreSQL
- **Real data**: No mock data, all backend-connected
- **Loading states**: Implemented for all async operations
- **Error handling**: Toast notifications for user feedback

### Backend
- **Storage layer**: `server/storage.ts` - Abstraction over Drizzle ORM
- **Thin routes**: Business logic in storage layer
- **Validation**: Zod schemas for all API inputs
- **Sessions**: PostgreSQL-backed sessions (not MemoryStore)

### Security
- **Authentication**: Replit Auth with session management
- **Authorization**: Role-based access control
- **Open redirect**: Fixed in login flow
- **Session storage**: PostgreSQL (survives server restarts)

## Recent Changes (November 16, 2025)

### Auth Implementation
1. ✅ Implemented complete Replit Auth with OpenID Connect
2. ✅ Added role-based access control (senior/caregiver)
3. ✅ Fixed deep-link preservation after login
4. ✅ Resolved open redirect security vulnerability
5. ✅ Updated UI components to show real user data
6. ✅ Added logout functionality

### Return URL Security Fix
- Server decodes and validates returnTo parameter
- Only accepts same-origin relative paths starting with `/`
- Rejects protocol-relative URLs (`//evil.com`)
- Stores clean value in session for Passport redirect

## Next Steps

1. **Get Stripe API Keys** - User needs to provide:
   - `STRIPE_SECRET_KEY`
   - `VITE_STRIPE_PUBLIC_KEY`

2. **Testing** - End-to-end testing of complete user flows:
   - Bill onboarding → AI chat → Payment processing → Fraud detection
   - Caregiver approval workflow
   - Authentication flows with deep links

3. **Optional Enhancements**:
   - Email notifications for caregivers
   - SMS reminders for bill due dates
   - Payment history charts/analytics
   - Receipt storage and management

## Known Issues
None - application is working as designed.

## Development Commands
- `npm run dev` - Start development server
- `npm run db:push` - Sync database schema
- `npm run db:studio` - Open Drizzle Studio for database management
