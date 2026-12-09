# DRe Nathaniel, Photographer

Portfolio and booking site for DRe Nathaniel (@drephotos), Bauchi. Next.js 15 (App Router) and Tailwind CSS 4. No backend: bookings are sent as a prefilled WhatsApp message.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit

| What | File |
| --- | --- |
| Name, city, phones, WhatsApp number, Instagram | `lib/site.ts` |
| Services, descriptions and what each covers | `lib/services.ts` |
| Photos, categories, alt text, crop focus | `lib/photos.ts` |
| Booking FAQs | `app/services/page.tsx` |
| Colours and fonts | `app/globals.css` |

### Adding a photo

1. Put the JPG in `assets/photos/` (about 1800px on the long side is plenty).
2. Import it in `lib/photos.ts` and add an entry with a category and alt text.

It then shows on the Work page with its frame number, and Next.js serves resized AVIF/WebP copies automatically.

### Booking

`components/BookingForm.tsx` builds the message and opens `wa.me/<site.whatsapp>`. Nothing is stored. Links like `/book?service=portraits` preselect a service; `/work?filter=events` preselects a filter.

## Deploy

Push to GitHub and import the repo in Vercel. No environment variables are needed.
