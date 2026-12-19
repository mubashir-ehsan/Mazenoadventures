# Mazano Adventures

React + Vite + TypeScript project for Mazano Adventures.

## Tech Stack

- Vite
- React (TypeScript)
- Tailwind CSS
- shadcn/ui

## Getting Started

1. Install Node.js (we recommend using nvm)
2. Install dependencies:

```sh
npm install
```

3. Run the development server:

```sh
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Project Structure

- `src/components/` UI components
- `src/pages/` route pages
- `src/assets/` images and static assets

## SEO

Technical SEO (per-page metadata, structured data, sitemap, social preview, analytics) is implemented. See `SEO-IMPLEMENTATION.md` for what is live and the required deployment steps (domain, Search Console, GA4, Vercel indexability).

## Enquiries

All booking enquiries are collected through a single Google Form so responses are managed in one place (Google Sheets):

`https://docs.google.com/forms/d/e/1FAIpQLSeBr9JxcSTjo_aB9XFitxIKj5Ssi38amK-QOdNdc0bvymZ8rQ/viewform`

The URL is centralised in `src/lib/enquiry.ts`. The contact page embeds the form, and booking buttons on expedition/trek/destination pages link to it directly. WhatsApp and email remain available as alternatives.

> Verified: the form accepts public responses without requiring a Google sign-in. If sign-in is ever re-enabled, fix it in **Form settings → Responses → Collect email addresses** (use a non-verified option).

## License

Copyright © Mazano Adventures. All rights reserved.
