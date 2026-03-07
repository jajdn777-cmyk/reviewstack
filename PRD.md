# Product Requirements Document (PRD): Repute Platform

## 1. Project Vision
Repute is a "Reputation Firewall" designed for local businesses. Its primary goal is to **systematically inflate Google Maps ratings** by applying conditional logic to customer feedback: happy customers are funneled to public review pages, while unhappy ones are intercepted and handled privately.

## 1.2 Target Audience
*   **Local Service Providers:** Hotels, restaurants, dental clinics, salons, and auto shops.
*   **Franchise Managers:** Multi-location businesses requiring a centralized reputation dashboard.

---

## 1.3 Core Functional Features

### A. Marketing & Conversion (The Landing Page)
*   **Animated Visual Identity:** Use of glassmorphism, radial blurred background orbs (Midnight Deep palette), and high-fidelity scroll reveals.
*   **Live Proof:** Integration of animated stat counters (Businesses served, Reviews generated) to establish immediate trust.
*   **Simulated Experience:** A "Phone Demo" component that cycles through the customer's choice-path (outreach message → star selection → conditional result).

### B. The Reputation Firewall (Conditional Routing)
*   **Logic Threshold:**
    *   **Ratings >= 4 Stars:** Trigger a CTA to "Share on Google" with an immediate redirect to the business's Google Maps URL.
    *   **Ratings < 4 Stars:** Suppress the Google link. Instead, show a private feedback form.
*   **Intercepted Inbox:** A dedicated view for business owners to read, resolve, and reply to negative feedback before it goes public.

### C. Campaign Management (The Wizard)
*   **4-Step Deployment:**
    1.  **Business Profile:** Configures the "Source of Truth" (Name, Category, and Google Maps URL).
    2.  **Data Import:** Multi-channel ingestion support (CSV drag-and-drop, public Google Sheets link, bulk text paste, and manual entry).
    3.  **Dynamic Templating:** Handlebar-style placeholders (e.g., {{name}}, {{business}}) with industry-specific presets (Hotel, Salon, etc.).
    4.  **Final Validation:** A pre-launch summary showing estimated message counts and routing activation.

### D. Analytics & CRM
*   **Performance Funnel:** A 4-stage funnel visualizing drop-offs (Sent → Opened → Responded → Reviews Left).
*   **Channel Efficiency:** A breakdown of conversion rates by channel (Email vs. SMS vs. WhatsApp).
*   **Rating Boost Tracking:** A calculated metric showing the "Aggregate Rating Increase" since using the platform.

---

## 1.4 Technical & Design Requirements

### Tech Stack
*   **Framework:** React 19 + TypeScript.
*   **Build Tool:** Vite (optimized for fast HMR).
*   **Styling:** Tailwind CSS 4.0+ with custom CSS variables for `soft-bone` (light) and `midnight-deep` (dark) themes.
*   **Animations:** Framer Motion for complex page transitions and background orb physics.
*   **Data Parsing:** PapaParse for client-side CSV processing.

### UI/UX Guidelines
*   **Design Language:** Glassmorphism (semi-transparent backgrounds, subtle borders, backdrop-blur).
*   **Color Palette:** Base `#0E0F14` (Dark), Accents `sky-400` (Primary/Positive) and `red-400` (Negative/Alert).
*   **Typography:** High-contrast sans-serif with heavy weights for headings to convey authority.

---

### Every Metric to Replicate:
| Metric | Definition | Purpose |
| :--- | :--- | :--- |
| **Routing Rate** | % of users funneled to Google vs. Private Inbox | Measures the "Health" of the business. |
| **Intercept Rate** | % of potential negative reviews stopped | Proves ROI to the business owner. |
| **Satisfactory Score** | Calculated avg of all stars (1-5) submitted | Internal performance tracking. |
| **Funnel Conversion** | Responded Count / Sent Count | Measures effectiveness of outreach templates. |
| **Avg Rating Boost** | (New Total Rating - Old Rating) | The ultimate success metric. |
