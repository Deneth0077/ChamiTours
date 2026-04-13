# 🌴 ChamiTours — Sri Lanka's Premier Tour Guide

> A full-stack, production-ready travel agency web application built with **Next.js 15**, **TypeScript**, **MongoDB**, and **Google Drive** image storage. Designed for Sri Lanka tourism with a stunning modern UI, admin dashboard, and multilingual support.

---

## 📸 Features Overview

| Category | Features |
|---|---|
| 🎨 **UI/UX** | Dark/Light theme, glassmorphism, Framer Motion animations, responsive design |
| 🌐 **i18n** | English & German language switcher with localStorage persistence |
| 🗂️ **Pages** | Home, About, Tours, Packages, Destinations, Gallery, Blogs, Contact |
| 🔑 **Admin** | Password-protected dashboard for managing all content |
| 📦 **Backend** | REST API built with Next.js Route Handlers |
| 🗄️ **Database** | MongoDB Atlas with Mongoose ORM |
| 📁 **Storage** | Google Drive API for gallery image uploads |
| 🚀 **Deployment** | Vercel-ready with environment variable support |

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Database** | MongoDB Atlas via Mongoose |
| **File Storage** | Google Drive API v3 (via Service Account) |
| **Fonts** | Geist Sans, Geist Mono, Montserrat (Google Fonts) |
| **Deployment** | Vercel |

---

## 📂 Project Structure

```
ChamiTours/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── page.tsx                  # Home page
│   │   ├── layout.tsx                # Root layout (Navbar, Preloader, Providers)
│   │   ├── globals.css               # Global styles & design tokens
│   │   ├── about/                    # About Us page
│   │   ├── tours/                    # Tours listing page
│   │   ├── packages/                 # Tour packages page
│   │   ├── destinations/             # Destinations page
│   │   ├── gallery/                  # Photo Gallery page
│   │   ├── blogs/                    # Blog listing & detail pages
│   │   ├── contact/                  # Contact form page
│   │   ├── admin/                    # Admin dashboard (password-protected)
│   │   └── api/                      # REST API endpoints
│   │       ├── tours/                # GET, POST /api/tours
│   │       │   └── [id]/             # GET, PUT, DELETE /api/tours/:id
│   │       ├── packages/             # GET, POST /api/packages
│   │       │   └── [id]/             # GET, PUT, DELETE /api/packages/:id
│   │       ├── gallery/              # GET, POST /api/gallery
│   │       │   └── [id]/             # DELETE /api/gallery/:id
│   │       ├── blogs/                # GET, POST /api/blogs
│   │       │   └── [id]/             # GET, PUT, DELETE /api/blogs/:id
│   │       └── bookings/             # GET, POST /api/bookings
│   ├── components/
│   │   └── common/
│   │       ├── Navbar.tsx            # Sticky glassmorphism navbar
│   │       ├── BookingModal.tsx      # Full booking form modal
│   │       ├── BookingForm.tsx       # Booking form component
│   │       ├── FloatingActions.tsx   # Floating WhatsApp + Call buttons
│   │       ├── Preloader.tsx         # Animated page preloader
│   │       ├── ThemeProvider.tsx     # Dark/Light theme context
│   │       ├── LanguageProvider.tsx  # EN/DE language context
│   │       └── VideoModal.tsx        # YouTube video lightbox modal
│   ├── lib/
│   │   ├── mongodb.ts                # Mongoose connection with global caching
│   │   └── googleDrive.ts            # Google Drive upload utility
│   └── models/
│       └── index.ts                  # All Mongoose models (Tour, Package, Gallery, Blog, Booking)
├── public/
│   └── images/                       # Static local images
│       ├── hero/
│       ├── destinations/
│       ├── activities/
│       ├── tours/
│       └── misc/
├── .env                              # Environment variables (not committed)
├── next.config.ts                    # Next.js configuration
├── tsconfig.json                     # TypeScript configuration
└── package.json
```

---

## 🗄️ Database Models (MongoDB)

### Tour
| Field | Type | Required |
|---|---|---|
| `title` | String | ✅ |
| `description` | String | ✅ |
| `image` | String (URL) | ✅ |
| `price` | String | ❌ |
| `location` | String | ❌ |
| `duration` | String | ❌ |
| `createdAt` | Date | Auto |

### Package
| Field | Type | Required |
|---|---|---|
| `title` | String | ✅ |
| `description` | String | ✅ |
| `image` | String (URL) | ✅ |
| `price` | String | ❌ |
| `includes` | String[] | ❌ |
| `createdAt` | Date | Auto |

### Gallery
| Field | Type | Required |
|---|---|---|
| `title` | String | ❌ |
| `image` | String (Drive URL) | ✅ |
| `category` | String | ❌ |
| `driveId` | String (Drive file ID) | ❌ |
| `createdAt` | Date | Auto |

### Blog
| Field | Type | Required |
|---|---|---|
| `title` | String | ✅ |
| `content` | String | ✅ |
| `image` | String (URL) | ✅ |
| `excerpt` | String | ❌ |
| `author` | String | Default: "ChamiTours" |
| `createdAt` | Date | Auto |

### Booking
| Field | Type | Required |
|---|---|---|
| `name` | String | ✅ |
| `email` | String | ✅ |
| `phone` | String | ✅ |
| `tour` | String | ✅ |
| `date` | String | ✅ |
| `message` | String | ❌ |
| `status` | String | Default: "Pending" |
| `createdAt` | Date | Auto |

---

## 🔌 REST API Endpoints

### Tours
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tours` | Get all tours |
| `POST` | `/api/tours` | Create a new tour |
| `GET` | `/api/tours/:id` | Get a single tour |
| `PUT` | `/api/tours/:id` | Update a tour |
| `DELETE` | `/api/tours/:id` | Delete a tour |

### Packages
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/packages` | Get all packages |
| `POST` | `/api/packages` | Create a new package |
| `GET` | `/api/packages/:id` | Get a single package |
| `PUT` | `/api/packages/:id` | Update a package |
| `DELETE` | `/api/packages/:id` | Delete a package |

### Gallery
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/gallery` | Get all gallery items |
| `POST` | `/api/gallery` | Upload image to Google Drive & save to DB |
| `DELETE` | `/api/gallery/:id` | Delete a gallery item |

> **Note:** POST to `/api/gallery` accepts `multipart/form-data` with fields: `file`, `title`, `category`. The image is uploaded to a specific Google Drive folder and the thumbnail URL is saved to MongoDB.

### Blogs
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/blogs` | Get all blogs |
| `POST` | `/api/blogs` | Create a new blog post |
| `GET` | `/api/blogs/:id` | Get a single blog post |
| `PUT` | `/api/blogs/:id` | Update a blog post |
| `DELETE` | `/api/blogs/:id` | Delete a blog post |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/bookings` | Get all bookings |
| `POST` | `/api/bookings` | Create a new booking |

---

## 🔑 Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?appName=ChamiTours

# Google Drive API — Service Account
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

> ⚠️ **Never commit the `.env` file to Git.** It is already included in `.gitignore`.

---

## 🚀 Getting Started (Local Development)

### 1. Prerequisites
- Node.js 18+
- npm or yarn
- A MongoDB Atlas account
- A Google Cloud Service Account with Drive API enabled

### 2. Clone & Install

```bash
git clone https://github.com/Deneth0077/ChamiTours.git
cd ChamiTours
npm install
```

### 3. Configure Environment

```bash
# Copy the example and fill in your credentials
cp .env.example .env
```

Edit `.env` with your actual MongoDB URI and Google Service Account credentials.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deploying to Vercel

### Step 1 — Push to GitHub

```bash
git add .
git commit -m "feat: initial production build"
git push origin main
```

### Step 2 — Import to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your `ChamiTours` GitHub repository
3. Expand **Environment Variables** and add:

| Variable | Value |
|---|---|
| `MONGODB_URI` | Your MongoDB Atlas URI |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Service account email |
| `GOOGLE_SERVICE_ACCOUNT_KEY` | Full private key string |

4. Click **Deploy** ✅

---

## 🎨 Design System

### Color Palette

| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `--primary` | `#00c8e0` | `#00e5ff` | Brand actions, links, borders |
| `--secondary` | `#ff8f00` | `#ff8f00` | CTAs, highlights, ratings |
| `--background` | `#f5f6fa` | `#0a0a0f` | Page background |
| `--surface` | `#ffffff` | `#12121a` | Cards, sections |
| `--foreground` | `#111827` | `#f3f4f6` | Body text |

### Themes
- **Light Theme** — Clean, minimal white with soft shadows
- **Dark Theme** — Deep black with glowing accents
- Theme is persisted in `localStorage` via `ThemeProvider`

### Typography
- **Body** — Geist Sans
- **Display / Headings** — Montserrat
- **Monospace** — Geist Mono

---

## 🧩 Key Components

### `Navbar`
- Sticky with glassmorphism effect on scroll
- Responsive with animated mobile menu
- Active link underline indicator
- Language switcher (EN/DE)
- Dark/Light theme toggle
- "Book Now" CTA that opens `BookingModal`
- Hidden on `/admin/*` routes

### `BookingModal` & `BookingForm`
- Full-screen animated modal
- Collects: Name, Email, Phone, Tour, Date, Message
- POST to `/api/bookings`
- Success/Error feedback

### `FloatingActions`
- Fixed bottom-right floating button
- Expands to reveal WhatsApp and Call quick-contact buttons
- Hidden on `/admin/*` routes

### `Preloader`
- Animated brand preloader shown on initial page load

### `VideoModal`
- YouTube embed lightbox triggered from hero section

### `LanguageProvider`
- Context-based i18n for English and German
- Translation keys for all UI text
- Persisted in `localStorage`

### `ThemeProvider`
- Context-based dark/light theme management
- `data-theme` attribute applied to `<html>`
- Persisted in `localStorage`

---

## 🔒 Admin Dashboard

**URL:** `/admin`

**Password:** `admin123` *(for demo — should be changed in production)*

### Admin Features
| Section | Capabilities |
|---|---|
| 📊 **Overview** | Stats: Total Bookings, Active Tours, Pending Requests |
| 🗺️ **Tours** | View, Add, Delete tours with image and pricing |
| 📦 **Packages** | Manage tour packages |
| 🖼️ **Gallery** | Upload images to Google Drive, view & delete gallery items |
| 📰 **Blogs** | Manage blog posts |
| 📅 **Bookings** | View all customer booking requests with status |

---

## 📄 Pages

| Route | Description |
|---|---|
| `/` | Home — Hero, Activities, Gallery, Testimonials, Services |
| `/about` | About ChamiTours — Story, Team, Values |
| `/tours` | All available tours listing |
| `/packages` | Tour packages with pricing |
| `/destinations` | Popular Sri Lanka destinations |
| `/gallery` | Masonry photo gallery with lightbox & category filter |
| `/blogs` | Blog posts listing and detail pages |
| `/contact` | Contact form with map |
| `/admin` | Admin dashboard (password-protected) |

---

## 🖼️ Google Drive Integration

Gallery images are uploaded directly to a specified Google Drive folder via the Google Drive API v3 using a Service Account.

**Upload Flow:**
1. Admin selects an image in the `/admin` dashboard
2. `POST /api/gallery` receives the `multipart/form-data` request
3. The file is uploaded to Google Drive using `src/lib/googleDrive.ts`
4. The file is made **publicly accessible** (read permissions for "anyone")
5. A thumbnail URL (`drive.google.com/thumbnail?id=...`) is saved to MongoDB
6. The gallery page fetches and displays this URL

**Allowed Image Domains in `next.config.ts`:**
- `images.unsplash.com`
- `drive.google.com`
- `lh3.googleusercontent.com`

---

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server with HMR
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 📦 Dependencies

### Production
| Package | Version | Purpose |
|---|---|---|
| `next` | 16.x | Full-stack React framework |
| `react` | 19.x | UI library |
| `mongoose` | 9.x | MongoDB ODM |
| `googleapis` | 171.x | Google Drive API |
| `framer-motion` | 12.x | Animations |
| `lucide-react` | 0.575.x | Icon library |

### Development
| Package | Purpose |
|---|---|
| `typescript` | Type safety |
| `tailwindcss` | Utility-first CSS |
| `eslint` | Code linting |
| `@types/node` | Node.js type definitions |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feat/amazing-feature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push to the branch: `git push origin feat/amazing-feature`
5. Open a Pull Request

---

## 📜 License

This project is proprietary software owned by **ChamiTours**. All rights reserved.

---

<div align="center">

Made with ❤️ for Sri Lanka 🇱🇰

**[chamitours.com](https://chamitours.com)** · Built with Next.js & Vercel

</div>
