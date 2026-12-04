# Gaber Tahoon — Portfolio

A minimal portfolio website built with Next.js (App Router, TypeScript, Tailwind CSS) and powered by Sanity CMS.

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS
- **Sliders:** Embla Carousel (`embla-carousel-react`)
- **CMS:** Sanity (`next-sanity`, `@sanity/image-url`) with a standalone Sanity Studio in [`studio/`](./studio)
- **Hosting:** Vercel (website) and Sanity (Studio)

## Project Structure

```text
src/
  app/                Next.js App Router pages and layout
  lib/sanity.ts       Read-only Sanity client and image URL helper
studio/               Standalone Sanity Studio and schemas
```

## Getting Started

### 1. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
```

### 2. Run the website

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Run Sanity Studio

```bash
cd studio
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production Next.js app
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

## Deployment

- **Website:** Deploy the root Next.js app to Vercel with the `NEXT_PUBLIC_SANITY_*` environment variables configured.
- **Sanity Studio:** Deploy separately from the `studio/` directory:

```bash
cd studio
npx sanity deploy
```
