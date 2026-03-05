# Kid Fest Hub - Interactive Competitions Implementation Plan

## Phase 1: Database & Data Layer Setup

### 1.1 Update Competition Interface (src/data/events.ts)
- [ ] Add new competition types: "drawing", "storytelling", "coding", "talent", "puzzle", "video"
- [ ] Add fields: rules (string), tasks (JSON), ageCategories, startDate, endDate, status
- [ ] Add sample tasks for each competition type

### 1.2 Create Database Types (src/types/database.ts)
- [ ] Create CompetitionType enum
- [ ] Create Registration interface
- [ ] Create Progress interface
- [ ] Create User interface

### 1.3 Create Data Storage Layer (src/lib/storage.ts)
- [ ] Implement localStorage-based storage for demo
- [ ] Methods: getRegistrations, saveRegistration, getProgress, saveProgress
- [ ] Initialize with sample data

## Phase 2: Dynamic Routing & Competition Pages

### 2.1 Update App.tsx Routes
- [ ] Change hardcoded routes to `/competitions/:slug`
- [ ] Add route for `/competitions/:slug/dashboard`
- [ ] Add route for `/competitions/:slug/register`

### 2.2 Create CompetitionDetails Page (src/pages/CompetitionDetails.tsx)
- [ ] Fetch competition by slug
- [ ] Display overview, rules, task preview
- [ ] Show registration status
- [ ] Add "Register Now" / "Go to Dashboard" buttons

### 2.3 Update Competitions.tsx Links
- [ ] Change links from `/competitions/spell-bee` to dynamic `/competitions/${c.slug}`

## Phase 3: Registration System

### 3.1 Create Registration Context (src/contexts/RegistrationContext.tsx)
- [ ] Manage user registration state
- [ ] Check if user is registered for a competition
- [ ] Methods: register, isRegistered, getUserRegistrations

### 3.2 Update Register.tsx
- [ ] Connect to registration context
- [ ] Save registration to storage on submit
- [ ] Redirect to dashboard after registration

## Phase 4: Competition Dashboard

### 4.1 Create Dashboard Layout (src/pages/competitions/Dashboard.tsx)
- [ ] Check if user is registered (access control)
- [ ] Check if competition is open (access control)
- [ ] Check age eligibility (access control)
- [ ] Display overview, rules, tasks, submission, scores

### 4.2 Create Dashboard Components
- [ ] CompetitionOverview (src/components/competitions/Overview.tsx)
- [ ] CompetitionRules (src/components/competitions/Rules.tsx)
- [ ] TaskSection (src/components/competitions/TaskSection.tsx)
- [ ] SubmissionForm (src/components/competitions/SubmissionForm.tsx)
- [ ] ScoreDisplay (src/components/competitions/ScoreDisplay.tsx)
- [ ] ProgressTracker (src/components/competitions/ProgressTracker.tsx)

## Phase 5: Competition Engine

### 5.1 Create Competition Engine (src/lib/competitionEngine.ts)
- [ ] Detect competition type
- [ ] Load appropriate UI components
- [ ] Handle task navigation
- [ ] Calculate scores
- [ ] Save/load progress

### 5.2 Create Competition Type Components
- [ ] QuizCompetition (src/components/competitions/types/QuizCompetition.tsx)
- [ ] DrawingCompetition (src/components/competitions/types/DrawingCompetition.tsx)
- [ ] StorytellingCompetition (src/components/competitions/types/StorytellingCompetition.tsx)
- [ ] CodingCompetition (src/components/competitions/types/CodingCompetition.tsx)
- [ ] TalentCompetition (src/components/competitions/types/TalentCompetition.tsx)
- [ ] PuzzleCompetition (src/components/competitions/types/PuzzleCompetition.tsx)
- [ ] VideoCompetition (src/components/competitions/types/VideoCompetition.tsx)

## Phase 6: Integration & Testing

### 6.1 Update Navigation
- [ ] Add My Registrations to Navbar
- [ ] Update links throughout the app

### 6.2 Add Sample Competition Data
- [ ] Add at least one of each competition type with tasks

### 6.3 Test Flow
- [ ] Browse competitions
- [ ] View competition details
- [ ] Register for competition
- [ ] Access dashboard
- [ ] Complete tasks
- [ ] Submit and view scores

## Implementation Order:
1. Database types and storage layer
2. Update competition data with new types and tasks
3. Update App.tsx with dynamic routes
4. Create CompetitionDetails page
5. Create Registration context
6. Update Register.tsx to save registrations
7. Create CompetitionDashboard page with access control
8. Create competition engine and type-specific components
9. Create dashboard components
10. Test the complete flow
