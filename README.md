# FieldCore | Construction Field Management Platform

FieldCore is a boutique, production-grade React application designed for elite construction management firms. It features a refined industrial aesthetic ("Refined Field Operations") with a focus on responsiveness, data density, and smooth operational workflows.

## 🚀 Experience
- **Access Credentials:** 
  - **Email:** `test@test.com`
  - **Password:** `123456`

## ✨ Features Implemented
- **Animated Landing Page:** High-performance hero section with Framer Motion stagger animations and boutique typography.
- **Authentication Portal:** Secure (mock) login with client-side validation and persistent sessions (LocalStorage).
- **Project Repository:** 
    - Real-time **status filtering** (All, Active, On Hold, Completed).
    - Global **search engine** for project names/locations.
    - Data-dense table view with responsive adaptive grids.
- **Daily Progress Report (DPR):**
    - Multi-step validation logic.
    - **Live Submission Checklist** tracking form progress.
    - Weather integration and worker count metrics.
    - **Photo Documentation:** Multi-image selection with preview thumbnails.
    - Success feedback via custom Hot-Toast design.
- **Responsiveness:** Fully optimized for Mobile (375px), Tablet (768px), and Desktop (1280px+).
- **Page Transitions:** Silky smooth "Refined" transitions using Framer Motion.

## 🛠 Tech Stack
- **Framework:** React 18 (Functional Components, Hooks)
- **Styling:** Tailwind CSS v4 (Pure CSS Configuration)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **Routing:** React Router v6
- **Build Tool:** Vite

## 📥 Getting Started

### 1. Clone the repository
`git clone <repo-url>`
`cd UI`

### 2. Install Dependencies
`npm install`

### 3. Run Development Server
`npm run dev`

The application will be available at `http://localhost:5173` (or the next available port).

## 📂 Project Structure
- `src/components/layout`: Global layout wrappers (PageWrapper, Navbar).
- `src/pages`: Core views (Landing, Login, ProjectList, DPRForm).
- `src/context`: Auth state management.
- `src/utils`: Business logic and validation.
- `src/index.css`: Tailwind v4 theme definitions and global styles.

## ⚠️ Known Limitations
- Photo uploads are simulated (previews are local blobs).
- Data is currently static but structured for easy API integration.

---
*Created as part of the Frontend Developer Intern Selection Task.*