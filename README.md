# Digital Business Card Builder

A Digital Business Card Builder feature built inside a FilPass-style admin dashboard. This project is a technical assessment demonstrating Vibe Coding techniques with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js (Pages Router) + TypeScript
- **Styling:** Tailwind CSS + FilPass Design System
- **Typography:** DM Sans (headings) + Inter (body)
- **Icons:** Lucide React
- **Data:** localStorage (mock API, no backend)

## Features

- **List Page** — Table view of all business cards with search, status badges, and actions
- **Create Card** — Form with validation for name, title, company, contact details, social links, image upload, and theme options
- **Edit Card** — Pre-filled form to update existing cards
- **Preview Modal** — Mobile-card style preview with 3 layout themes (Modern, Compact, Minimal)
- **Mock CRUD** — Full create, read, update, delete operations persisted in localStorage
- **Status Toggle** — Switch cards between Draft and Active
- **Theme Customization** — 8 accent colors + 3 layout styles

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone <repo-url>
cd digital-business-card
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── components/
│   ├── ui/                        # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── TextArea.tsx
│   │   ├── Select.tsx
│   │   └── Modal.tsx
│   ├── layout/
│   │   └── AdminLayout.tsx        # Sidebar + top bar
│   ├── digital-business-card-form.tsx
│   └── digital-business-card-preview.tsx
├── pages/
│   ├── digital-business-cards/
│   │   ├── index.tsx              # List page
│   │   ├── create.tsx             # Create page
│   │   └── [id].tsx               # Edit page
│   └── index.tsx                  # Dashboard
├── services/
│   └── mock-digital-business-card.service.ts
├── types/
│   └── business-card.ts
└── styles/
    ├── globals.css
    └── theme.ts                   # FilPass color tokens
```

## FilPass Design System

This project follows the FilPass design system:

- **Primary Color:** #2D3282 (Navy Indigo)
- **Sidebar:** Full-width navy active state, section headers (COMPANY, ISSUANCE, etc.)
- **Inputs:** Red asterisk for required, red border on error
- **Buttons:** rounded-md, navy primary, white+border secondary
- **Typography:** DM Sans for headings, Inter for body text

## Author

Krixhia — BS Information Technology, Mapua-Malayan Digital College  
Internship at Edufied Pte Ltd (FilPass)
