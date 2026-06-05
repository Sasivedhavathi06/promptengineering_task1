This plan creates a complete, multi-page website for Glow & Grace Salon with a soft luxury aesthetic using a Blush & Lavender palette, Cormorant + Karla typography, and a split-screen hero layout. All pages will be fully responsive with SEO-friendly metadata.

## Phase 1: Design System Foundation
- **Update `src/styles.css`**: Replace default tokens with the salon's Blush & Lavender palette and custom typography. Primary will be a rich plum/lavender, background a warm blush cream, and text a deep charcoal. Register Cormorant (display/headings) and Karla (body) font families.
- **Install Google Fonts**: Add Cormorant Garamond and Karla via a `<link>` tag in `__root.tsx`.
- **Update `src/routes/__root.tsx`**: Replace the generic root metadata with salon branding. Add a shared Header and Footer component. Keep error and not-found boundaries.

## Phase 2: Shared Components
- **`src/components/Header.tsx`**: Responsive top navigation with logo "Glow & Grace", hamburger menu on mobile, and links to Home, Services, About, and Contact.
- **`src/components/Footer.tsx`**: Footer with salon address (Bangalore), phone, email, social media links (Instagram, Facebook, WhatsApp), and a mini sitemap.
- **`src/components/SectionHeading.tsx`**: Reusable component for section titles using Cormorant with elegant underline accent.
- **`src/components/BookingCTA.tsx`**: Reusable call-to-action button with the Book Appointment styling.

## Phase 3: Page Routes (Create all route files)
- **`src/routes/index.tsx` (Homepage)**:
  - **Split-screen Hero**: Left side — headline "Beautiful Hair. Radiant Skin. Complete Confidence." with subheadline and "Book Appointment" button. Right side — a high-quality salon hero image.
  - **About Us Section**: Brief intro about Glow & Grace Salon in Bangalore, its mission, and team expertise.
  - **Why Choose Us**: 6 benefits in a 3x2 grid — Expert Stylists, Premium Products, Relaxing Ambience, Personalized Care, Hygiene Standards, Affordable Luxury.
  - **Testimonials**: 3 customer quotes with names and service types.
  - **Contact Preview**: Quick contact snippet with a link to the full contact page.
- **`src/routes/services.tsx` (Services Page)**:
  - Hero banner with title.
  - 4 service cards: Hair Styling & Haircuts, Skin & Facial Treatments, Bridal Makeovers, Nail & Grooming Services.
  - Each card includes a description, 3-4 bullet-point benefits, and a "Book This Service" CTA.
- **`src/routes/about.tsx` (About Page)**:
  - Full About story, team photo placeholder, values, and a photo gallery of the salon interior.
- **`src/routes/contact.tsx` (Contact Page)**:
  - Contact form (Name, Email, Phone, Service Interested In, Message) with client-side Zod validation.
  - Salon contact details and hours.
  - Google Maps placeholder iframe for Bangalore.
  - Social media icon links.

## Phase 4: SEO & Metadata
- Update per-route `head()` with unique titles, descriptions, og tags, and canonical links for every page.
- Update root `__root.tsx` meta with sitewide defaults and JSON-LD Organization schema.

## Phase 5: Assets & Polish
- Generate 4 professional salon images (hero, services, about, interior) using `imagegen` and save to `src/assets/`.
- Ensure responsive design across mobile, tablet, and desktop.
- Add smooth scroll behavior and subtle hover transitions on cards and buttons.
- Verify all navigation links are type-safe via TanStack Router.

## Technical Details
- Uses TanStack Start file-based routing (`src/routes/*.tsx`).
- Tailwind CSS v4 utility classes with custom CSS variables.
- Lucide icons for UI elements (no icon library install needed).
- Zod + react-hook-form for contact form validation.
- No backend/database required — contact form will be a static UI with a mock submission success state.