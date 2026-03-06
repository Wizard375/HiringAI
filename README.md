This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



## 📁 Project Folder Structure

This project uses **Next.js App Router** with a `src/` directory for better organization.

```text
src/
 ├─ app/
 │   ├─ layout.tsx
 │   ├─ page.tsx
 │   ├─ globals.css
 │   └─ api/
 ├─ components/
 ├─ lib/
 └─ styles/
```

---

## `src/`

The `src/` directory contains all application source code.
Keeping code inside `src/` helps separate it from configuration files at the project root.

---

## `app/` — Routing & Core App Logic

The `app/` directory uses **Next.js App Router**, where **folders define routes**.

### `layout.tsx`

* Root layout for the entire app
* Defines `<html>`, `<body>`, metadata, and shared UI
* Wraps all pages

### `page.tsx`

* Home page of the application
* Accessible at `/`

### `globals.css`

* Global styles applied across the app
* Imported once in `layout.tsx`

### `api/`

* Backend API routes
* Each folder maps to an endpoint

Example:

```text
app/api/users/route.ts → /api/users
```
If you have:

app/api/users/route.ts

Then the URL is:

/api/users

So on localhost:

http://localhost:3000/api/users


---

## `components/` — Reusable UI Components

Contains shared React components such as:

* buttons
* forms
* modals
* layout elements

These components are reused across pages and layouts.

---

## `lib/` — Utilities & Business Logic

Holds non-UI logic, such as:

* API helpers
* database clients
* authentication utilities
* constants
* validation logic

Keeps logic separate from presentation.

---

## `styles/` — Additional Styling

Optional folder for:

* CSS modules
* theme files
* component-specific styles

Useful when global styles are not enough.

---

## 🧠 Key Concepts

* **File-based routing**: folder structure defines URLs
* **Server Components by default**
* **API routes built into the app**
* **Clear separation of concerns**

---

example structure -- 


```text

.
├─ app/                          # REQUIRED (Next.js routing)
│   ├─ layout.tsx                # Root layout (html, body, providers)
│   ├─ page.tsx                  # Home page (/)
│   ├─ globals.css               # Global styles
│   ├─ favicon.ico               # App icon
│   │
│   ├─ (auth)/                   # Route group (no URL segment)
│   │   ├─ login/
│   │   │   └─ page.tsx          # /login
│   │   └─ register/
│   │       └─ page.tsx          # /register
│   │
│   ├─ dashboard/
│   │   ├─ layout.tsx            # Dashboard layout
│   │   ├─ page.tsx              # /dashboard
│   │   ├─ loading.tsx           # Loading UI
│   │   ├─ error.tsx             # Error boundary
│   │   ├─ users/
│   │   │   ├─ page.tsx          # /dashboard/users
│   │   │   └─ [id]/
│   │   │       └─ page.tsx      # /dashboard/users/:id
│   │   └─ settings/
│   │       └─ page.tsx          # /dashboard/settings
│   │
│   ├─ api/                      # Backend routes
│   │   ├─ auth/
│   │   │   └─ route.ts          # /api/auth
│   │   ├─ users/
│   │   │   ├─ route.ts          # /api/users
│   │   │   └─ [id]/
│   │   │       └─ route.ts      # /api/users/:id
│   │   └─ health/
│   │       └─ route.ts          # /api/health
│   │
│   └─ not-found.tsx             # Global 404 page
│
├─ components/                   # Reusable UI components (optional)
│   ├─ Navbar.tsx
│   ├─ Sidebar.tsx
│   └─ Button.tsx
│
├─ services/                     # Backend business logic (optional)
│   ├─ user.service.ts
│   └─ auth.service.ts
│
├─ lib/                          # Shared utilities & infra (optional)
│   ├─ db.ts                     # DB client
│   ├─ auth.ts                   # Auth helpers
│   └─ constants.ts
│
├─ types/                        # Shared TypeScript types (optional)
│   └─ index.ts
│
└─ middleware.ts                 # Middleware (auth, redirects, etc.)
```
=======================================
//Suyash Frontend Structure
=======================================

src/
│
├── app/
│   ├── (marketing)/                 # Public website
│   │   ├── layout.tsx               # Marketing layout (Navbar + Footer)
│   │   ├── page.tsx                 
│   │   ├── pricing/page.tsx
│   │   ├── about/page.tsx
│   │   └── _sections/               # Landing-only components
│   │       ├── Hero.tsx
│   │       ├── Stats.tsx
│   │       ├── Features.tsx
│   │       ├── Testimonials.tsx
│   │       └── CTA.tsx
│   │
│   ├── (auth)/                      # Authentication
│   │   ├── layout.tsx               # Minimal auth layout
│   │   ├── signin/page.tsx
│   │   ├── signup/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── verify-otp/page.tsx
│   │
│   ├── (dashboard)/                 # Protected app area
│   │   ├── layout.tsx               # Sidebar layout
│   │   ├── dashboard/page.tsx
│   │   ├── admin/page.tsx
│   │   └── settings/page.tsx
│   │
│   ├── api/                         # API routes
│   │
│   ├── layout.tsx                   # Root layout
│   ├── globals.css
│   └── not-found.tsx
│
├── components/                      # GLOBAL reusable components only
│   ├── ui/                          # Design system components
│   │   ├── Button.tsx
│   │   ├── Container.tsx
│   │   ├── Badge.tsx
│   │   └── Card.tsx
│   │
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Sidebar.tsx
│
├── lib/                             # Config, helpers
│   ├── axios.ts
│   ├── auth.ts
│   └── utils.ts
│
├── services/                        # API calls
├── hooks/
├── store/
├── types/
├── constants/
