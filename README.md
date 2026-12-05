# Developer Portfolio Website

A modern, responsive personal portfolio website built for a Computer Science student and aspiring Software Developer using **React**, **Vite**, **Tailwind CSS**, and **Lucide React**.

## Features

- **Home**: Hero introduction, profile photograph area, headline, and quick actions to view projects or download a PDF resume.
- **About Me**: Personal introduction, career objective, technical interests, and core engineering strengths.
- **Education**: College details, degree and course, academic/graduation years, relevant coursework, and editable achievement placeholders.
- **Technical Skills**: Filterable categories covering Programming Languages, Web Frontend (HTML, CSS, JavaScript, React.js), Backend (Python, Java, Node.js), Databases, and Development Tools.
- **Projects**: Filterable project cards with descriptions, technology stacks, GitHub links, and interactive Live Demo preview modals.
- **Resume**: On-page formatted CV preview paired with a client-side PDF generator (`jspdf`) for instant resume downloads.
- **Contact & Footer**: Direct email (with one-click copy), GitHub and LinkedIn profile links, and a validated contact form.

## Getting Started

### Prerequisites

- Node.js 18+ and `npm`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open `http://localhost:3000` (or the local URL shown in your terminal) to preview the site.

### Production Build

```bash
# Type-check and build for production
npm run lint
npm run build
```

The production bundle is generated in the `dist/` directory.

## Customizing Your Information

All personal information, education details, skills, projects, resume summary, and social/contact links live in a single file:

- `src/data/portfolioData.ts`

Replace the clearly marked placeholders (`[Your Full Name]`, `[Your College / University Name]`, `your.email@example.com`, project links, and profile photo path) with your real details. Both the webpage and the downloaded PDF resume update automatically from this file.

To use your own profile photo, place your image in `src/assets/images/` (or `public/`) and update `personal.profileImage` in `src/data/portfolioData.ts`.

## Deploying to GitHub & Vercel

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
2. **Deploy on Vercel**:
   - Sign in at [vercel.com](https://vercel.com) and click **Add New Project**.
   - Import your GitHub repository.
   - Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
   - Click **Deploy**.
