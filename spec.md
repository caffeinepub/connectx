# Specification

## Summary
**Goal:** Build a frontend-only, modern, mobile-responsive “ConnectX” UI with landing, auth, dashboard, and feature pages using a reusable component architecture and dummy JSON data.

**Planned changes:**
- Apply the ConnectX visual theme (Primary #6366F1, Secondary #0EA5E9, light gradient/very light gray background) with glassmorphism/soft shadows, rounded corners, subtle animations, hover/focus states, skeleton loaders, and toast notifications.
- Create the requested `src/` folder structure (`components/`, `pages/`, `layouts/`, `utils/`, `assets/`) and implement reusable components: Navbar, Sidebar, Buttons, Modal Popup, skeleton loaders, toast system, plus feature components (User Card, Idea Card, Circle Card, Chat Window, Filter Panel).
- Implement client-side routing for: Landing, Login, Signup, Dashboard (home), Anonymous Chat, Startup Ideas Hub, Talent Search, Project Circles (list + inside-circle view), Club Collaboration, AI Suggestions, Profile.
- Build the Landing page sections (Hero with exact text “Connect. Build. Collaborate. Anonymously.” and CTAs “Get Started” / “Explore Platform”, plus Features, How it works, Testimonials placeholder, Footer).
- Build UI-only Login and Signup forms (Signup includes Email, Password, College Name, Branch, Skills multi-select) with inline validation, loading states, and toast feedback.
- Implement a Dashboard layout with a persistent sidebar and a home view showing Suggested Connections, Active Circles, Trending Startup Ideas, AI Recommendations (dummy data + skeleton states).
- Build feature pages using dummy data and UI-only interactions with toasts/modals where applicable:
  - Anonymous Chat (random match, chat UI, reveal identity, report user; simulated states)
  - Startup Ideas Hub (post idea form + idea cards grid with join)
  - Talent Search (filters: Skills, Tech Stack, Branch, Club; client-side filtering; connect action)
  - Project Circles (create circle modal, circle cards, inside-circle view with Chat/Members/Files/Tasks placeholders)
  - Club Collaboration (club cards, join club, club projects list)
  - AI Suggestions (suggested teammates, skills to learn, startup domains)
  - Profile (user info, skills, interests, clubs, edit profile UI updating local state)

**User-visible outcome:** Users can navigate a complete, responsive ConnectX UI (landing → auth → dashboard and all feature pages) with consistent styling, reusable components, dummy-driven content, and polished UI-only interactions (toasts, modals, skeleton loading) without any backend.
