# Local Website Lead Tracker

A clean MVP for finding and managing local businesses within 25 miles of Chelmsford, MA where the official Google Places API returns no website field. The app labels those records as **No Website Listed** and treats that as a review signal.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase
- Google Places API
- Vercel-ready deployment

## Pages

- `/`
- `/search`
- `/weekly`
- `/leads`
- `/leads/[id]`
- `/settings`

## API routes

- `POST /api/search`
- `POST /api/weekly/run`
- `GET /api/leads`
- `POST /api/leads`
- `GET /api/leads/[id]`
- `PATCH /api/leads/[id]`
- `POST /api/leads/[id]/contacts`

## Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `GOOGLE_PLACES_API_KEY`.
5. Install and run:

```bash
npm install
npm run dev
```

## Google Places

This app uses the official Places API Text Search endpoint with a 25-mile location bias around Chelmsford, MA. It filters results to places where the API response does not include `websiteUri`, then displays **No Website Listed**.

## Weekly workflow

The MVP starts with a manual weekly search button on `/weekly`. There is no cron job yet.
