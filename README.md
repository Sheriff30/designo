# Designo

A site for a design agency: seven pages of work, offices and people, and an inbox for the messages it brings. In English and Arabic.

**Live:** https://designo-gamma-seven.vercel.app

A demo project: the agency and its clients are made up.

## What it does

- **Work:** pages for web, app and graphic design, each leading to the others
- **Offices:** three countries, with maps, phones and mail
- **Contact:** a form that checks itself, stores the message, and never stores it twice
- **Team inbox:** messages to read, answer and mark. Visitors get a copy to try; the real one is for the team only
- **Moves like its shapes:** the design is made of circles, so panels and photos open as circles

## How it is built

- React 19, TypeScript, Vite+, Tailwind CSS 4, TanStack Query, React Hook Form
- Supabase: Postgres, Row Level Security, Auth. It loads only when someone sends a message or signs in
- Messages go through a Postgres function, with limits against flooding. Only the team can read them
- Works from right to left and left to right, with a keyboard, and with reduced motion

## Run it

```bash
pnpm install
cp .env.example .env   # your own Supabase URL and publishable key
pnpm dev
```

Apply `supabase/migrations` to a Supabase project and expose the `designo` schema in its API settings.

The design is a [Frontend Mentor](https://www.frontendmentor.io) challenge. The inbox, the motion and the code are mine.
