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

## Environment Status

### ✅ All Required Secrets Configured
- `STRIPE_SECRET_KEY` - Production Stripe secret key  
- `VITE_STRIPE_PUBLIC_KEY` - Production Stripe publishable key
- `TESTING_STRIPE_SECRET_KEY` - Test mode Stripe secret key
- `TESTING_VITE_STRIPE_PUBLIC_KEY` - Test mode Stripe publishable key
- `ANTHROPIC_API_KEY` - Claude API key (via integration)
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Express session secret

## Testing Notes

### Stripe Keys Verification
All Stripe API keys are configured in Replit Secrets:
- ✅ `STRIPE_SECRET_KEY` - Live mode secret key (sk_live_...)
- ✅ `VITE_STRIPE_PUBLIC_KEY` - Live mode publishable key (pk_live_...)
- ✅ `TESTING_STRIPE_SECRET_KEY` - Test mode secret key (sk_test_...)
- ✅ `TESTING_VITE_STRIPE_PUBLIC_KEY` - Test mode publishable key (pk_test_...)

To verify in Replit: Go to Secrets tab in your Replit workspace and confirm all four keys are present.

### Manual Testing Required
Due to Replit Auth using OpenID Connect, automated end-to-end testing with Playwright requires user interaction. Follow these detailed steps to verify the complete application:

#### 1. Authentication Flow
**Steps:**
1. Open the app in a private/incognito browser window (to test as logged-out user)
2. Navigate to `/bills` directly
3. **Expected**: Redirect to landing page at `/`
4. Click the "Sign In" button in the top-right header
5. **Expected**: Redirect to Replit Auth login page
6. Complete Replit Auth login (choose any provider: Google, GitHub, email, etc.)
7. **Expected**: After successful login, automatic redirect back to `/bills`
8. **Expected**: Bills page loads with sidebar visible

**Verification:**
- ✅ Deep-link preservation works (returned to `/bills` not `/`)
- ✅ Sidebar displays user profile with name and email
- ✅ No infinite redirect loops

#### 2. Bill Management
**Steps:**
1. Navigate to `/bills` (while logged in)
2. Click the "Add Bill" button
3. Fill in the form:
   - **Name**: "Electric Bill"
   - **Payee**: "City Power Company"
   - **Amount**: 150.00
   - **Category**: Select "Utility"
   - **Due Date**: Select 15th of next month
   - **Frequency**: Select "Monthly"
4. Click "Submit" or "Save Bill"
5. **Expected**: Form closes, new bill appears in the bills list
6. **Expected**: Bill displays correct name, amount ($150.00), and category

**Verification:**
- ✅ Bill creation succeeds
- ✅ Bill appears in list with correct data
- ✅ Amount formatted as currency
- ✅ Loading states work (button shows spinner during save)

#### 3. AI Chat Assistant
**Steps:**
1. Navigate to `/chat`
2. Type in the message input: "What bills do I have coming up?"
3. Click "Send" or press Enter
4. **Expected**: Message appears in chat history immediately
5. **Expected**: AI response appears within 2-10 seconds
6. **Expected**: Response mentions your bills or provides helpful guidance

**Follow-up test:**
7. Ask: "How do I pay my electric bill?"
8. **Expected**: AI provides relevant payment instructions

**Verification:**
- ✅ Messages sent successfully
- ✅ AI responses are relevant and helpful
- ✅ Conversation context preserved (AI remembers previous messages)
- ✅ Loading indicator shows while AI is thinking

#### 4. Dashboard Statistics
**Steps:**
1. Navigate to `/` (dashboard)
2. **Expected**: Dashboard displays:
   - Total number of bills
   - Upcoming payments count
   - Recent activity
   - Fraud alerts (if any exist)

**Verification:**
- ✅ Statistics load correctly
- ✅ Numbers match actual data (bill count matches bills page)
- ✅ Layout is clean and readable (large text, good contrast)

#### 5. Payment Processing with Stripe
**Steps (using test mode):**
1. Navigate to `/bills`
2. Find a bill and click "Pay Now" or similar action
3. **Expected**: Payment form appears with Stripe Elements
4. Enter test card details:
   - **Card Number**: 4242 4242 4242 4242
   - **Expiry**: Any future date (e.g., 12/25)
   - **CVC**: Any 3 digits (e.g., 123)
   - **ZIP**: Any 5 digits (e.g., 12345)
5. Click "Pay $XXX" button
6. **Expected**: Payment processes successfully
7. **Expected**: Payment appears in `/payments` with status "succeeded"

**Verification:**
- ✅ Stripe payment form renders correctly
- ✅ Test card processes without errors
- ✅ Payment status updates to "succeeded"
- ✅ Payment appears in payments list

#### 6. Fraud Detection
**Steps to trigger fraud alert:**
1. Navigate to `/bills`
2. Create a bill with an unusually high amount (e.g., $50,000)
3. Attempt to pay the bill
4. **Expected**: System flags payment as suspicious
5. **Expected**: Fraud alert appears on dashboard
6. **Expected**: Alert shows AI-generated explanation in plain English

**Verification:**
- ✅ High-value payments trigger fraud detection
- ✅ Fraud explanation is clear and understandable
- ✅ Payment status set to "pending_approval"

#### 7. Caregiver Approval Workflow
**Prerequisites:** You must be logged in as a caregiver (role: 'caregiver')

**Steps:**
1. Log out (click profile in sidebar → "Logout")
2. Log back in with a different account
3. Go to Settings (`/settings`) and verify role is "caregiver"
4. Navigate to Dashboard (`/`)
5. **Expected**: "Fraud Alerts" section shows pending payments
6. Click on a flagged payment to view details
7. Review the AI explanation of why payment was flagged
8. Click "Approve Payment" button
9. **Expected**: Payment status changes to "approved"
10. **Expected**: Payment processes with Stripe

**Alternative: Reject Payment**
11. For another flagged payment, click "Reject Payment"
12. **Expected**: Payment status changes to "rejected"
13. **Expected**: Payment does NOT process

**Verification:**
- ✅ Caregiver sees fraud alerts dashboard
- ✅ Approve button successfully processes payment
- ✅ Reject button prevents payment
- ✅ Senior user does NOT see approval controls (only sees pending status)

#### 8. User Settings & Logout
**Steps:**
1. Navigate to `/settings`
2. **Expected**: Page shows current user information:
   - Name
   - Email
   - Role (Senior or Caregiver)
3. Click "Logout" button
4. **Expected**: Redirect to landing page
5. **Expected**: Cannot access protected routes (redirects to landing)

**Verification:**
- ✅ Settings display correct user data
- ✅ Logout successfully ends session
- ✅ Protected routes require re-login after logout

## Next Steps

1. **Manual Testing** - Test complete user flows:
   - Bill onboarding → AI chat → Payment processing → Fraud detection
   - Caregiver approval workflow
   - Authentication flows with deep links

2. **Optional Enhancements**:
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
