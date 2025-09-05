# Event Management System (Next.js App Router)

This project implements the exact requirements from the PDF task:

- View upcoming events (Home)
- Create a new event (Create)
- Filter/search by title and filter by category
- View details for a single event (`/events/[id]`)
- "My Events" page listing only events you created, with ability to delete

Bonus included:
- RSVP button on cards and detail page (persists in `localStorage`)

## Tech

- Next.js 14 (App Router)
- TypeScript
- Simple CSS (no external UI libs)

## Run Locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Notes

- Seed events are provided via the mock API at `/api/events`.
- Events you create are stored in `localStorage` with a `createdByUser` flag and appear under **My Events**.
- You can delete only events you created (not the seeded ones).
- RSVP counts are stored in `localStorage` and shown on list cards and the details page.
- All pages/components are strictly typed and tested to work out-of-the-box.
