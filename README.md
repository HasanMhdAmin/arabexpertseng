# Al Khobara Al Arab Engineering Consultants (AREX)

A modern, high-quality, fully responsive replica of [arabexpertseng.com](https://arabexpertseng.com) built using React 18, Vite, TypeScript, and Tailwind CSS.

---

## 🌟 Overview & Key Features

- **Faithful Aesthetic & Brand Identity**:
  - Recreates the clean architectural look of the original Hestia theme, with deep navy hero photography, signature crimson red (`#b3292e`) brand accents, and elevated overlapping white cards.
  - Bilingual typography supporting both English and Arabic with dedicated fonts (`Roboto`, `Roboto Slab`, and `Noto Sans Arabic`).
- **Complete Page Coverage & Routing**:
  - **Home (`/`)**: Hero banner, bilingual service capabilities, 36+ years track record, signature projects teaser, founder profile card, direct office details, and interactive contact form.
  - **Projects (`/projects`)**: Dual interactive photo galleries with thumbnail filmstrips and full-screen lightbox viewing:
    - *Villa Architecture & Elevations* (9 high-resolution floor plans and 3D renderings)
    - *Master Planning & Developments* (47 master planning slides and high-rise developments)
    - Categorized, searchable portfolio of all major completed projects.
  - **Team (`/team`)**: Leadership showcase, founder profile, and engineering discipline breakdown.
  - **Contact Us (`/contact-us`)**: Interactive contact form with client-side validation, direct contact cards, and responsive Google Maps embed.
  - **Dr. Nebras Skouti (`/nebras-skouti`)**: Full executive CV, Ph.D. credentials, career service history, language proficiencies, and complete engineering portfolio.
- **Enhanced UX & Performance**:
  - **Zero hotlinking**: All 62 original images and assets are bundled locally in the repository.
  - **Interactive Lightbox Modal**: Accessible modal supporting keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`).
  - **Search & Category Filtering**: Quick filtering of projects by sector (Towers, Residential, Industrial, Government).
  - **Fully Responsive**: Smooth layout transitions across mobile (375px), tablet (768px), and wide desktop displays.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (or `pnpm` / `yarn`)

### Installation

1. Clone or open the repository:
   ```bash
   cd arab_experts_eng
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build & Preview

To build for production and test the optimized bundle:

```bash
# Compile TypeScript and bundle assets
npm run build

# Preview the production build locally
npm run preview
```

---

## 📂 Project Architecture

```
arab_experts_eng/
├── public/
│   └── assets/
│       └── images/               # All 62 downloaded site images, slides, and logos
├── src/
│   ├── assets/
│   │   └── images/               # Local image imports
│   ├── components/
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx   # Interactive validated contact form
│   │   │   ├── MapEmbed.tsx      # Responsive Google Map
│   │   │   └── OfficeDetails.tsx # Direct phone, email, and address info
│   │   ├── layout/
│   │   │   ├── Footer.tsx        # Dark brand footer with quick links
│   │   │   ├── Layout.tsx        # Root wrapper with scroll-to-top handler
│   │   │   └── Navbar.tsx        # Header with scroll transitions & mobile menu
│   │   ├── projects/
│   │   │   ├── ProjectGallery.tsx # Slider + thumbnail filmstrip + lightbox
│   │   │   └── ProjectList.tsx   # Searchable & filterable major projects
│   │   ├── team/
│   │   │   └── TeamCard.tsx      # Founder profile & credentials card
│   │   └── ui/
│   │       ├── HeroBanner.tsx    # Configurable hero header with bilingual titles
│   │       ├── Lightbox.tsx      # Accessible fullscreen image inspection modal
│   │       └── SectionCard.tsx   # Overlapping elevated card container
│   ├── data/
│   │   ├── projectsData.ts       # Structured gallery items & project lists
│   │   └── siteData.ts           # Company information, services, & CV details
│   ├── pages/
│   │   ├── ContactPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NebrasSkoutiPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   └── TeamPage.tsx
│   ├── App.tsx                   # Client-side routing configuration
│   ├── index.css                 # Tailwind directives and custom scrollbars
│   └── main.tsx                  # Application entry point
├── index.html                    # HTML shell with Google Fonts & meta tags
├── tailwind.config.js            # Brand color palette and typography extensions
├── tsconfig.json                 # Strict TypeScript configuration
└── vite.config.ts                # Vite build configuration
```

---

## 🎨 Color Palette & Design Tokens

- **Brand Crimson Red**: `#b3292e` (Primary buttons, accents, active indicators)
- **Brand Red Hover**: `#961e23`
- **Dark Slate**: `#323437` (Footer, dark micro bars)
- **Card Background**: `#ffffff` (Elevated cards with subtle box-shadows)
- **Body Background**: `#fbfbfb`
- **Typography**:
  - Latin Sans: `Roboto`
  - Latin Serif: `Roboto Slab`
  - Arabic: `Noto Sans Arabic`
