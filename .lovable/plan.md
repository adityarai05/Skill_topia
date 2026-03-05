

# SkillArena — Competitions & Workshops Platform (MVP)

## Overview
A clean, professional, trust-building website for organizing academic competitions and workshops for Grade 1–8 students across multiple cities. Parents can browse events, register their children, and pay online via Stripe.

---

## Pages & Features

### 1. Home Page
- **Hero section** with headline "Where Skills Meet Opportunity" and CTA buttons (View Competitions, Explore Workshops)
- **Highlights strip** — conducted in colleges, 20-student batches, skill-based evaluation, certificates
- **Featured programs** preview cards (Spell Bee, Math Quiz, Board Games, Handwriting Workshop)
- **How It Works** — 4-step visual flow (Register → Choose → Participate → Get Certified)
- **Testimonials** section (hardcoded sample testimonials for now)
- **Safety & Trust** section — supervised rounds, transparent evaluation, parent observation
- **FAQ accordion**
- **Footer** with contact info, social links, WhatsApp inquiry button

### 2. Competitions Page
- Grid of competition cards with **city and grade filters**
- Each card shows: title, grades, duration, venue/city, seats available, "Register" button
- **Individual competition detail pages** for:
  - Spell Bee (round structure, rules, requirements)
  - Math Quiz Challenge (format, requirements, scoring)
  - Board Games Championship (overview, structure)

### 3. Workshops Page
- Featured: **Handwriting Improvement** workshop/competition
- Details: batch size (20 max), step-by-step execution, evaluation criteria, what students receive (scorecard, certificate, feedback)
- Register button

### 4. Registration & Payment Flow
- **Public registration form** (no login required): student name, grade, school, parent name, contact, email, city, select event
- **Seat counter** showing remaining spots per batch (stored in data)
- **Stripe checkout** for payment after form submission
- **Confirmation page** with registration summary

### 5. Event Calendar Page
- Visual calendar or list view of upcoming competitions and workshops across all cities

---

## Design & Style
- **Color palette**: White, deep blue, and academic gold accents
- **Typography**: Clean, professional sans-serif fonts
- **Layout**: Card-based, grid structure, generous whitespace
- **Animations**: Subtle, smooth transitions
- **Mobile-first** responsive design
- No cartoonish or childish elements

---

## Backend (Lovable Cloud + Stripe)
- **Database tables**: competitions, workshops, registrations, cities/venues
- **Stripe integration** for secure payment processing
- **Seat tracking** — decrement available seats on successful registration
- No user auth for now — registration is public form-based

---

## What's Deferred (Future Iterations)
- Admin dashboard (add/edit events, manage registrations, export CSV)
- User authentication & login system
- Email confirmations & downloadable admit cards
- Certificate preview & gallery
- Newsletter subscription
- Student performance tracking
- Online competitions support

