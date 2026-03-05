# SkillArena - Competition & Workshop Registration Platform

## Overview
SkillArena is a professional competition and workshop registration platform for students Grade 1–8. The platform has been converted from an interactive game-based system to a streamlined registration and dashboard system.

---

## System Architecture

### Key Components Removed
- ✗ Spell Bee game engine
- ✗ Interactive quiz interfaces
- ✗ Board game logic
- ✗ Scoring & progression systems
- ✗ Game UI components (timers, mascots, confetti)

### Core Systems Retained
- ✓ User authentication (localStorage-based)
- ✓ Registration context and management
- ✓ Storage utilities for user data
- ✓ Database structure (localStorage)
- ✓ Navigation and routing

---

## User Workflows

### 1. Student Registration Flow

```
Browse Competitions/Workshops
    ↓
Click "Register Now"
    ↓
Fill registration form (name, grade, school details)
    ↓
Submit registration
    ↓
Confirmation: Added to "My Dashboard"
```

**What Gets Stored:**
```javascript
{
  competitionId: "1",
  competitionSlug: "spell-bee-bangalore",
  userId: "user-1",
  studentName: "John Doe",
  grade: "5",
  school: "St. Xavier's",
  registeredAt: "2026-02-19T...",
  status: "Registered"
}
```

### 2. Dashboard Experience

Students access their dashboard at `/dashboard` to:
- View all registered competitions
- See upcoming event dates
- Get reminders for events within 48 hours
- Check registration status

**Dashboard Shows:**
- Profile information (name, email, grade)
- Registered competitions table with:
  - Competition name
  - Date
  - Status (Registered/Upcoming/Completed)
  - Days remaining with warning if < 3 days

### 3. Competition Details Page

Each competition (`/competitions/:slug`) displays:
- Banner and title
- Overview section with key info (eligibility, duration, venue, date)
- Rules tab
- Format & what students will learn tab
- Register button (if not registered)
- Clear registration deadline

---

## File Structure

### Key Files

**Pages:**
- `src/pages/Index.tsx` - Homepage with hero and featured programs
- `src/pages/Competitions.tsx` - Competitions listing
- `src/pages/CompetitionDetails.tsx` - Individual competition info + registration
- `src/pages/Workshops.tsx` - Workshops listing
- `src/pages/Register.tsx` - Registration form
- `src/pages/UserDashboard.tsx` - Student dashboard (NEW)
- `src/pages/EventCalendar.tsx` - Calendar view

**Components:**
- `src/components/Navbar.tsx` - Navigation with dashboard link
- `src/components/ui/button.tsx` - Playful button styles
- `src/components/ui/card.tsx` - Card components
- UI library components (form, input, select, etc.)

**Data:**
- `src/data/events.ts` - Competition and workshop definitions
- `src/types/database.ts` - TypeScript interfaces
- `src/lib/storage.ts` - LocalStorage utilities
- `src/contexts/RegistrationContext.tsx` - Registration state management

**Tests:**
- `src/test/storage.test.ts` - Storage and word management tests
- `src/test/registration.test.ts` - Registration flow tests
- `src/test/example.test.ts` - Basic example test

---

## Database (LocalStorage)

### Collections

#### Users
```javascript
{
  id: "user-1",
  name: "John Doe",
  email: "john@example.com",
  grade: "5",
  createdAt: "2026-02-19T..."
}
```

#### Registrations
```javascript
{
  id: "reg-123",
  competitionId: "1",
  competitionSlug: "spell-bee-bangalore",
  userId: "user-1",
  studentName: "John Doe",
  grade: "5",
  school: "St. Xavier's",
  parentName: "Parent Name",
  phone: "9876543210",
  email: "parent@email.com",
  city: "Bangalore",
  registeredAt: "2026-02-19T...",
  unlocked: true,
  paymentStatus: "completed"
}
```

#### Competitions
```javascript
{
  id: "1",
  title: "Spell Bee Championship",
  slug: "spell-bee-bangalore",
  description: "...",
  ageGroups: [{ minGrade: 1, maxGrade: 7, label: "Grade 1-7" }],
  date: "2026-03-15",
  duration: "2 hours",
  venue: "St. Joseph's College",
  status: "active",
  ...
}
```

---

## Environment Setup

### Installation

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

### Available Scripts

- `npm run dev` - Start development server (Vite)
- `npm test` - Run Vitest test suite
- `npm run build` - Build for production
- `npm run preview` - Preview production build

---

## Testing

All tests pass (7 tests across 3 files):

```bash
npm test --silent
```

**Test Coverage:**
- ✓ Registration storage (save, fetch, duplicate prevention)
- ✓ User initialization
- ✓ Word storage and filtering
- ✓ Leaderboard sorting

---

## Tech Stack

- **Frontend:** React 18 + TypeScript
- **Styling:** Tailwind CSS + Custom CSS
- **State Management:** React Context API
- **Routing:** React Router v6
- **Animations:** Framer Motion
- **Testing:** Vitest + React Testing Library
- **Build Tool:** Vite
- **Database:** LocalStorage (JSON)

---

## Theming & UI

### Design System
- **Fonts:** Poppins (headings), Nunito (body)
- **Colors:** Sky Blue, Coral, Mint Green, Purple pastels
- **Radius:** Rounded 1.25rem for kid-friendly appearance
- **Animations:** Fade-in, hover effects, smooth transitions

### Components
- Playful buttons with gradient backgrounds
- Rounded cards with hover lift effect
- Responsive grid layouts
- Large touch-friendly buttons for mobile

---

## Configuration Files

- `tailwind.config.ts` - Tailwind theme and fonts
- `vite.config.ts` - Vite bundler configuration
- `vitest.config.ts` - Vitest test runner setup
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies and scripts

---

## Future Enhancements

### Recommended Additions
1. Backend API integration (replace localStorage)
2. Payment gateway for registration fees
3. Email notifications for reminders
4. Admin panel for creating/editing competitions
5. Certificate generation and download
6. Leaderboard per competition (if needed)
7. Photo upload for participant profile
8. SMS notifications for upcoming events

### Optional Features
1. Parent dashboard to manage multiple children
2. Event feedback form post-competition
3. Student achievement badges
4. Search and filter competitions
5. Export registration list (CSV)

---

## Quick Start Guide

### For Students

1. **Browse Competitions**
   - Navigate to `/competitions`
   - Click on any competition to see details

2. **Register**
   - Click "Register Now" button
   - Fill in student and parent details
   - Submit form
   - You'll be redirected and added to dashboard

3. **View Dashboard**
   - Go to `/dashboard` (or click "My Dashboard" in navbar)
   - See all your registered events
   - Get reminders for upcoming events

### For Parents/Guardians
- View all their child's registrations in the dashboard
- Get alerts for events within 48 hours
- Contact school via provided information

---

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Mobile 70+

---

## Support & Troubleshooting

### Common Issues

**Students can't see dashboard:**
- Ensure logged in (user state initialized)
- Check localStorage for user data
- Clear browser cache if needed

**Registrations not saving:**
- Verify localStorage is enabled
- Check browser console for errors
- Ensure registration form is valid

**Tests failing:**
- Run `npm install` to update dependencies
- Clear node_modules and reinstall if persistent
- Check Node.js version (v16+ recommended)

---

## Production Deployment

### Build
```bash
npm run build
```

### Output
- `dist/` folder contains production-ready files
- Optimized bundle with code splitting
- Ready for any static hosting (Vercel, Netlify, GitHub Pages, etc.)

### Environment Variables
Currently using localStorage. For production, set up:
- Database connection (MongoDB, PostgreSQL, etc.)
- API base URL
- Authentication tokens
- Email service (for notifications)

---

## Contact & Credits

**Platform:** SkillArena - Academic Competition Platform
**Version:** 1.0.0
**Last Updated:** February 19, 2026

---

*This is a professional registration platform designed to streamline student enrollment in competitions and workshops.*
