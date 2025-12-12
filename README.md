```markdown
# Project App — Modern Next.js Dashboard Template

A sleek, minimalist, and fully dark-mode-aware dashboard starter built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Zustand**, and **TypeScript**.

Designed for developers who want a beautiful, production-ready foundation with zero configuration headaches.

## Features

- **Next.js 14** with App Router & Server Components
- **Tailwind CSS** + custom glassmorphism design system
- **Zustand** with `persist` middleware for seamless, flash-free dark mode
- **No `dark:` classes** — theme fully controlled via Zustand (`isDark`)
- **Zero FOUC** (Flash of Unstyled Content) — inline script pre-applies theme on load
- **Beautiful UI components**:
  - `Card`, `Button`, `Input`, `Header`, `ThemeToggle`
  - Glassmorphic cards with adaptive shadows & borders
  - Gradient avatars & premium hover effects
- **Responsive** — mobile, tablet, desktop ready
- **TypeScript** — full type safety
- **React Hook Form + Zod** validation (Contact page)
- **Mock API** via `useDashboardData` hook

## Tech Stack

| Technology      | Purpose                      |
| --------------- | ---------------------------- |
| Next.js 14      | Framework & App Router       |
| React 18        | UI Library                   |
| TypeScript      | Type Safety                  |
| Tailwind CSS    | Styling                      |
| Zustand         | Lightweight state management |
| Zod             | Form validation              |
| react-hook-form | Performant forms             |
| Lucide Icons    | Optional (easy to add)       |

## Project Structure
```

app/
├── layout.tsx → Root layout + ThemeProvider + FOUC fix
├── page.tsx → Home (Hero)
├── dashboard/page.tsx → Dashboard with team cards
├── contact/page.tsx → Contact form with success state
components/
├── ui/
│ ├── Card.tsx
│ ├── Button.tsx
│ ├── Input.tsx
│ └── ThemeToggle.tsx
├── Header.tsx
└── ThemeToggle.tsx
store/
└── store.ts → Zustand theme store with persistence

````

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/project-app.git
cd project-app
npm install
# or
yarn
# or
pnpm install
````

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
npm run start
```

## Theme System (How It Works)

- Theme state lives in `store/store.ts` using **Zustand + persist**
- `isDark: boolean` is the single source of truth
- `ThemeProvider` syncs `isDark` → `document.documentElement.classList`
- An **inline `<script>` in `layout.tsx`** reads `localStorage` on page load → prevents FOUC
- All components use `useThemeStore()` → no reliance on Tailwind’s `dark:` variant

Result: Instant, flicker-free theme switching with full persistence.

## Customization

Want to change colors, fonts, or add new components?

- Edit `store/store.ts` → default theme
- Update `Card.tsx`, `Button.tsx`, etc. → all use `isDark`
- Add new pages under `app/`
- Replace mock data in `hooks/useDashboardData.ts`

## Deploy

## Github Repo

link : https://github.com/MahdiPourkeshavarz/test-dashboard-nextjs

Deploy instantly with Vercel (recommended):

Website Url: https://test-dashboard-nextjs-murex.vercel.app/

Also works great on Netlify, Cloudflare Pages, etc.

## Contributing

Pull requests are welcome! Feel free to:

- Add new components
- Improve accessibility
- Add animations (Framer Motion ready)
- Integrate real backend (Supabase, Firebase, etc.)

## License

MIT © Mahdi Pourkeshavarz

---

**Sample Dashboard** — Because beautiful dashboards shouldn't be hard.
