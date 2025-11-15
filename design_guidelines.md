# Design Guidelines: SafePay - AI-Powered Bill Payment Assistant for Seniors

## Design Approach

**Selected Approach**: Design System (Material Design 3)

**Rationale**: SafePay is a utility-focused application prioritizing accessibility, trust, and ease of use for seniors and caregivers. Material Design 3 provides robust accessibility guidelines, clear component patterns, and established interaction models perfect for financial applications requiring clarity and reliability.

## Color Palette

SafePay uses a clean, professional color scheme with strategic purple and green accents:

**Version 2: Clean & Professional**

**Background:**
- Neutral whites and light grays for maximum clarity and readability
- Deep purple (#362C59) sidebar for elegant navigation
- Dark blue (#020659) depths in dark mode

**Primary Actions:**
- Sage Green (#95A672) - Primary buttons and key actions
- Creates a calm, trustworthy feeling for financial operations

**Accent Colors:**
- Light Yellow-Green (#DAF280) - Success states, highlights, and sidebar accents
- Pale Yellow (#F2EB85) - Warning states and attention elements
- Deep Purple (#362C59) - Dark mode cards and structural elements

This refined version keeps a neutral base for clarity while using the purple/green palette strategically for navigation and actions—perfect for seniors who need clear visual hierarchy.

**Key Principles**:
- Accessibility-first for senior users (large touch targets, clear hierarchy, high contrast)
- Trust through clarity and consistency
- Reduced cognitive load with simple, predictable patterns

---

## Typography System

### Font Family
- **Primary**: Roboto (Google Fonts) - excellent readability, accessibility-tested
- **Monospace**: Roboto Mono for payment amounts and transaction IDs

### Hierarchy
- **Hero/Page Titles**: text-4xl to text-5xl, font-semibold (seniors need larger headings)
- **Section Headers**: text-2xl to text-3xl, font-semibold
- **Card Titles**: text-xl, font-medium
- **Body Text**: text-lg (larger than standard for senior readability), font-normal
- **Labels**: text-base, font-medium, uppercase tracking-wide
- **Captions/Meta**: text-sm, font-normal
- **Payment Amounts**: text-2xl to text-3xl, font-bold (critical information deserves prominence)

---

## Layout System

### Spacing Scale
Use Tailwind units: **4, 6, 8, 12, 16** as primary rhythm (p-4, m-6, gap-8, py-12, px-16)
- Generous spacing throughout (seniors need breathing room)
- Consistent padding: Cards use p-6 to p-8, sections use py-12 to py-16

### Grid Structure
- **Main Dashboard**: Two-column layout (lg:grid-cols-[300px_1fr]) - sidebar navigation + main content area
- **Bill Cards Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with gap-6
- **Chat Interface**: Single column max-w-4xl centered for conversation focus
- **Caregiver Dashboard**: Multi-column metrics at top (grid-cols-2 lg:grid-cols-4) then content below

### Container Widths
- Dashboard content: max-w-7xl
- Chat messages: max-w-3xl
- Forms: max-w-2xl
- Full-width tables for payment history

---

## Component Library

### Navigation
**Sidebar Navigation** (Persistent):
- Fixed left sidebar (300px wide on desktop)
- Large navigation items (h-14 with text-lg) for easy clicking
- Active state clearly distinguished with background treatment
- Includes: Dashboard, Bills, Payments, Chat, Settings sections
- Caregiver toggle at bottom if applicable
- Collapses to hamburger menu on mobile

### Dashboard Components

**Upcoming Bills Card**:
- Elevated card (shadow-lg for prominence)
- Bill items as list with clear separation (divide-y)
- Each bill shows: Payee name (text-lg font-semibold), amount (text-2xl font-bold), due date (text-base), status badge
- Large "Pay Now" or "Scheduled" buttons (h-12 text-lg)

**Payment Status Indicators**:
- Badge components with rounded-full px-4 py-2 text-sm font-semibold
- States: Scheduled, Processing, Completed, Failed, Flagged, Requires Approval

**Metric Cards** (for caregivers):
- Grid of summary cards showing total bills, upcoming payments, flagged transactions
- Large numbers (text-4xl font-bold) with descriptive labels below
- Icon indicators for each metric type

### Chat Interface

**Conversational Layout**:
- Messages alternate left (Claude) and right (User)
- Claude messages: max-w-xl with avatar icon, light background treatment
- User messages: max-w-xl with different background treatment
- Timestamps in text-xs below each message
- Input area fixed at bottom with large text area (min-h-24) and prominent send button

**AI Response Formatting**:
- Payment summaries in structured card format within chat
- Fraud alerts highlighted with warning treatment and icon
- Explanations in plain text with generous line-height (leading-relaxed)

### Forms & Input

**Bill Onboarding Form**:
- Progressive disclosure (step-by-step wizard pattern)
- Steps: 1) Bill Type Selection, 2) Payee Details, 3) Payment Info, 4) Schedule Setup, 5) Confirmation
- Large input fields (h-14) with text-lg
- Labels positioned above inputs with adequate spacing (mb-2)
- Helper text below inputs (text-sm)
- Clear error states with icons and red accent

**Input Components**:
- All touch targets minimum h-12 (preferably h-14 for seniors)
- Generous padding inside inputs (px-4 py-3)
- Dropdown selects with large chevrons
- Date pickers with calendar view (large clickable dates)

### Tables & Lists

**Payment History Table**:
- Responsive table with sticky header
- Columns: Date (w-32), Payee (flex-1), Amount (w-28 text-right), Status (w-32), Actions (w-24)
- Row height h-16 for readability
- Hover state for interactivity
- Pagination with large page numbers

**Bill List Cards** (mobile-friendly alternative to table):
- Stacked cards with all information visible
- Touch-friendly action buttons at bottom of each card

### Alerts & Notifications

**Fraud Alert Banner**:
- Full-width banner at top of dashboard when active
- Contains: Warning icon, plain English explanation, "Review" and "Dismiss" buttons
- Highly visible with adequate padding (p-6)

**Notification Toast**:
- Fixed position bottom-right
- Auto-dismiss after 5 seconds with progress bar
- Large enough to be noticed (min-w-80 p-4)

### Buttons & Actions

**Primary Actions**:
- Large touch targets (h-12 to h-14) with px-8
- Text size text-lg font-semibold
- Rounded-lg for modern, friendly appearance
- States: default, hover (subtle transform), active, disabled (opacity-50)

**Secondary Actions**:
- Outlined style with same size specifications
- Lower visual weight but equal accessibility

**Danger Actions** (Cancel Payment, etc.):
- Reserved styling for destructive actions
- Confirmation modal before execution

### Modals & Overlays

**Confirmation Dialogs**:
- Centered modal max-w-lg
- Clear heading (text-2xl), explanation paragraph, action buttons
- Large dismiss X button in corner (w-10 h-10)

**Payment Approval Modal** (for caregivers):
- Shows full payment details
- Reason for flagging in plain language
- Approve/Reject buttons prominently displayed

---

## Accessibility Requirements

- All interactive elements minimum 44x44px touch targets
- Form inputs associated with labels (for screen readers)
- Keyboard navigation fully supported
- Focus indicators clearly visible (ring-2 ring-offset-2)
- Alt text for all icons and images
- ARIA labels for complex components
- Color not the only indicator of state (use icons + text)

---

## Images

**Hero Section**: No traditional hero image. Dashboard opens directly to functional content - seniors want immediate access to their bills, not marketing imagery.

**Supporting Images**:
- **Empty States**: Friendly illustrations when no bills/payments exist yet (e.g., illustration of a person relaxing with checkmark, caption "All caught up!")
- **Onboarding Tutorial**: Step-by-step visual guide images showing how to add first bill
- **Avatar Placeholders**: Default user avatars for seniors and caregivers (initials in circle)
- **AI Assistant Icon**: Friendly robot or assistant icon for Claude messages in chat

---

## Animation Guidelines

**Use sparingly**: Seniors benefit from predictable, stable interfaces.

**Permitted animations**:
- Loading spinners for payment processing
- Smooth transitions on navigation (300ms ease)
- Success checkmark animation on payment completion
- Gentle fade-in for notifications

**Avoid**: Excessive motion, parallax, decorative animations